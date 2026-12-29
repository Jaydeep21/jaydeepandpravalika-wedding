// Wedding invitation — vanilla JS, no build step.
// Editable details live in config.js; UI text/translations live below.
(function () {
  const C = window.WEDDING_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* Front-stage garlands: symmetrical swagged arcs across the top plus
     thin mogra/jasmine threads in the gaps, lengths mirrored left/right.
     Each thread is a pendulum driven by
     requestAnimationFrame (transform-only): a gentle independent breeze
     (own phase/amplitude/frequency) plus cursor/touch pushes that excite
     only nearby strands and decay smoothly. Desktop threads hang longer;
     phone threads stay shorter so faces and names stay clear.
     Reduced-motion: static garlands, no rAF loop. */
  (function buildGarlands() {
    const host = $(".garlands");
    if (!host) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let threads = [];   // {el, x, len, angle, vel, phase, amp, freq}
    let raf = 0, lastT = 0;
    const pointer = { x: -9999, y: -9999, vx: 0, active: false };

    const place = () => {
      host.innerHTML = "";
      threads = [];
      const W = host.clientWidth || innerWidth;
      const H = host.clientHeight || 200;          // swag band height
      const VH = innerHeight || 800;
      const phone = W <= 560, tablet = W > 560 && W <= 1024;

      /* Symmetrical layout: swags mirrored around the centre (one in the
         middle, pairs at equal distances left/right, identical size and
         top alignment). Swag crop is 155x198 (w/h = 0.783). */
      const swagH = Math.round(H * (phone ? 0.72 : 0.84));
      const swagW = Math.round(swagH * 155 / 198);
      const minGap = phone ? 30 : tablet ? 34 : 38;
      const step = swagW + minGap;
      const pairs = Math.max(1, Math.floor((W / 2 - swagW / 2) / step));
      const centres = [];
      for (let k = -pairs; k <= pairs; k++) centres.push(W / 2 + k * step);
      centres.forEach((cx, i) => {
        const dist = Math.abs(i - pairs);        // 0 centre, mirrored pairs equal
        const swag = document.createElement("img");
        swag.src = "assets/garland-swag.webp"; swag.alt = ""; swag.className = "swag";
        swag.draggable = false;
        // mirrored pairs share sway timing so the row moves symmetrically
        swag.style.cssText = `left:${Math.round(cx - swagW / 2)}px;top:-6px;height:${swagH}px;width:${swagW}px;animation-duration:${4.6 + dist * 0.55}s;animation-delay:-${(dist * 0.8).toFixed(2)}s`;
        host.appendChild(swag);
      });

      /* Thin mogra/jasmine threads in every gap between swags: narrow
         chains of small white flowers (CSS-built, ~16px wide). Lengths
         are symmetrical — mirrored gaps get identical lengths, tops
         aligned; longest toward the edges, shortest near the centre. */
      const maxTip = VH * (phone ? 0.30 : tablet ? 0.34 : 0.40);
      const threadW = phone ? 14 : 18;
      for (let i = 0; i < centres.length - 1; i++) {
        const x = (centres[i] + centres[i + 1]) / 2;   // gap centre
        const mirror = Math.min(i, centres.length - 2 - i); // 0 = outermost gap
        const gaps = centres.length - 1;
        const centreDist = gaps > 1 ? mirror / ((gaps - 1) / 2 || 1) : 0; // 0 edge → 1 centre
        const len = Math.round(Math.min(maxTip, H * 1.55) * (1 - 0.34 * Math.min(1, centreDist)));
        const t = document.createElement("div");
        t.className = "strand jasmine-thread";
        t.style.cssText = `left:${Math.round(x - threadW / 2)}px;top:-6px;height:${len}px;width:${threadW}px`;
        host.appendChild(t);
        threads.push({
          el: t, x, len,
          angle: 0, vel: 0,
          // mirrored threads share phase/amp/freq (symmetrical breeze)
          phase: mirror * 1.37,
          amp: 0.022 + (mirror % 4) * 0.007,
          freq: 0.55 + (mirror % 5) * 0.09,
        });
      }
    };

    // pendulum step: gravity restoring toward the moving breeze angle,
    // light damping so pushes swing and decay naturally
    const stepPhysics = (t, dt) => {
      for (const th of threads) {
        const breeze = th.amp * Math.sin(t * th.freq + th.phase)
                     + th.amp * 0.45 * Math.sin(t * th.freq * 2.3 + th.phase * 1.7);
        const lenM = Math.max(0.35, th.len / 380);  // effective pendulum length (m)
        const acc = -(9.8 / lenM) * Math.sin(th.angle - breeze) - 0.55 * th.vel;
        th.vel += acc * dt;
        th.angle += th.vel * dt;
        th.el.style.transform = `rotate(${th.angle.toFixed(4)}rad)`;
      }
    };

    const loop = (now) => {
      const front = $("#front");
      if (!front || front.style.display === "none") { raf = 0; return; }
      const dt = Math.min(0.033, Math.max(0.001, (now - lastT) / 1000 || 0.016));
      lastT = now;
      stepPhysics(now / 1000, dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!reducedMotion && !raf) { lastT = performance.now(); raf = requestAnimationFrame(loop); } };

    // cursor / touch drag pushes nearby threads: impulse ∝ pointer speed
    // and proximity to the thread's hanging line, directed away from it
    const onPointer = (e) => {
      const front = $("#front");
      if (!front || front.style.display === "none" || reducedMotion) return;
      const nx = e.clientX, ny = e.clientY;
      const vx = pointer.active ? nx - pointer.x : 0;
      pointer.x = nx; pointer.y = ny; pointer.active = true;
      if (!vx) return;
      for (const th of threads) {
        if (ny > th.len + 40) continue;                       // below the tip
        const tipX = th.x + Math.sin(th.angle) * th.len;
        const along = Math.min(1, Math.max(0, ny / th.len));  // 0 anchor → 1 tip
        const lineX = th.x + (tipX - th.x) * along;
        const dist = Math.abs(nx - lineX);
        if (dist < 72) {
          const falloff = 1 - dist / 72;
          th.vel += (vx * 0.0045 * falloff * (0.35 + 0.65 * along));
        }
      }
    };
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("pointerdown", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }, { passive: true });
    addEventListener("pointerup", () => { pointer.active = false; }, { passive: true });

    place(); start();
    let rT; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { place(); start(); }, 200); });
  })();

  const I18N = {
    en: {
      saveTheDate: "Save the Date", changeSide: "Change side", addToCalendar: "Add to Calendar", viewMap: "View on Maps",
      ceremony: "The Ceremony",
      ceremonyIntro: "A simple guide for guests new to a South Indian wedding, 9:00 AM–2:00 PM with breakfast and lunch included. The exact order will be confirmed with the priest.",
      rsvp: "RSVP", joyfullyAccept: "Joyfully Accept", regretfullyDecline: "Regretfully Decline",
      adults: "Adults attending", children: "Children attending (under 12 years)",
      sendWhatsApp: "Send via WhatsApp", cantWait: "We can’t wait to celebrate with you",
      welcome: (f) => `The ${f} family warmly welcomes you`,
      sonOf: "S/o", daughterOf: "D/o", team: (n) => `Team ${n}`,
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      fallback: (num) => `Button not opening WhatsApp? <a href="https://wa.me/${num.replace(/\D/g, "")}">Tap here to message us on WhatsApp</a> or <a href="tel:${num.replace(/[^\d+]/g, "")}">call us</a>.`,
      meals: "Breakfast and lunch included · Indian vegetarian food",
      muhuratLabel: "Muhurat: 10:09 AM", timeRangeLabel: "9:00 AM – 2:00 PM", scroll: "SCROLL",
      tapHint: "Tap a person to open the invitation",
      docTitle: "Wedding Invitation", weddingWord: "Wedding",
      icsDesc: "Breakfast and lunch included. Indian vegetarian food.",
      ganeshaAlt: "Lord Ganesha", coupleAlt: "Jaydeep and Pravalika illustration",
      feetAlt: "Painting of the bride and groom's feet",
      chooseSide: "Choose your side", language: "Language", toggleMusic: "Toggle music",
      sideOf: (n) => `${n}'s side`,
      fewerAdults: "Fewer adults", moreAdults: "More adults",
      fewerChildren: "Fewer children", moreChildren: "More children",
      timeline: [
        "Welcome, breakfast & Ganesh puja",
        "Garland exchange",
        "Kanyadanam & mangalya dharanam",
        "Saptapadi — seven steps",
        "Blessings & lunch",
      ],
    },
    gu: {
      saveTheDate: "તારીખ યાદ રાખો", changeSide: "બાજુ બદલો", addToCalendar: "કેલેન્ડરમાં ઉમેરો", viewMap: "નકશામાં જુઓ",
      ceremony: "લગ્ન વિધિ",
      ceremonyIntro: "દક્ષિણ ભારતીય લગ્નથી અપરિચિત મહેમાનો માટે સરળ માર્ગદર્શિકા, સવારે ૯:૦૦–બપોરે ૨:૦૦, નાસ્તો અને બપોરનું ભોજન સહિત. ચોક્કસ ક્રમ પુરોહિત સાથે નક્કી થશે.",
      rsvp: "જવાબ આપો", joyfullyAccept: "આનંદથી સ્વીકારું છું", regretfullyDecline: "દિલગીરી સાથે અસ્વીકાર",
      adults: "હાજર રહેનાર પુખ્ત વયના", children: "હાજર રહેનાર બાળકો (૧૨ વર્ષથી નાના)",
      sendWhatsApp: "WhatsApp પર મોકલો", cantWait: "તમારી સાથે ઉજવણી કરવા અમે આતુર છીએ",
      welcome: (f) => `${f} પરિવાર તમારું હાર્દિક સ્વાગત કરે છે`,
      sonOf: "પુત્ર", daughterOf: "પુત્રી", team: (n) => `ટીમ ${n}`,
      days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
      fallback: (num) => `બટનથી WhatsApp ખુલતું નથી? <a href="https://wa.me/${num.replace(/\D/g, "")}">અમને WhatsApp પર સંદેશ મોકલવા અહીં ટૅપ કરો</a> અથવા <a href="tel:${num.replace(/[^\d+]/g, "")}">અમને કૉલ કરો</a>.`,
      meals: "નાસ્તો અને બપોરનું ભોજન સહિત · ભારતીય શાકાહારી ભોજન",
      muhuratLabel: "મુહૂર્ત: સવારે ૧૦:૦૯", timeRangeLabel: "સવારે ૯:૦૦ – બપોરે ૨:૦૦", scroll: "સ્ક્રોલ કરો",
      tapHint: "આમંત્રણ ખોલવા માટે વ્યક્તિ પર ટૅપ કરો",
      docTitle: "લગ્ન આમંત્રણ", weddingWord: "લગ્ન",
      icsDesc: "નાસ્તો અને બપોરનું ભોજન સહિત. ભારતીય શાકાહારી ભોજન.",
      ganeshaAlt: "ભગવાન ગણેશ", coupleAlt: "જયદીપ અને પ્રવાલિકા નું ચિત્ર",
      feetAlt: "કન્યા અને વરના પગનું ચિત્ર",
      chooseSide: "તમારી બાજુ પસંદ કરો", language: "ભાષા", toggleMusic: "સંગીત ચાલુ/બંધ કરો",
      sideOf: (n) => `${n} ની બાજુ`,
      fewerAdults: "ઓછા પુખ્ત વયના", moreAdults: "વધુ પુખ્ત વયના",
      fewerChildren: "ઓછા બાળકો", moreChildren: "વધુ બાળકો",
      timeline: [
        "સ્વાગત, નાસ્તો અને ગણેશ પૂજા",
        "વરમાળા",
        "કન્યાદાન અને માંગલ્ય ધારણ",
        "સપ્તપદી — સાત પગલાં",
        "આશીર્વાદ અને બપોરનું ભોજન",
      ],
    },
    te: {
      saveTheDate: "తేదీ గుర్తుంచుకోండి", changeSide: "వైపు మార్చండి", addToCalendar: "క్యాలెండర్‌లో చేర్చండి", viewMap: "మ్యాప్‌లో చూడండి",
      ceremony: "వివాహ వేడుక",
      ceremonyIntro: "దక్షిణ భారత వివాహం గురించి తెలియని అతిథుల కోసం సరళమైన మార్గదర్శిని, ఉదయం 9:00–మధ్యాహ్నం 2:00, అల్పాహారం మరియు భోజనంతో సహా. ఖచ్చితమైన క్రమం పురోహితుడితో నిర్ధారించబడుతుంది.",
      rsvp: "స్పందించండి", joyfullyAccept: "సంతోషంగా అంగీకరిస్తున్నాను", regretfullyDecline: "క్షమించండి, రాలేను",
      adults: "హాజరయ్యే పెద్దలు", children: "హాజరయ్యే పిల్లలు (12 ఏళ్ల లోపు)",
      sendWhatsApp: "WhatsApp ద్వారా పంపండి", cantWait: "మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము",
      welcome: (f) => `${f} కుటుంబం మిమ్మల్ని సాదరంగా ఆహ్వానిస్తోంది`,
      sonOf: "కుమారుడు", daughterOf: "కుమార్తె", team: (n) => `టీమ్ ${n}`,
      days: "రోజులు", hours: "గంటలు", mins: "నిమిషాలు", secs: "సెకన్లు",
      fallback: (num) => `బటన్ WhatsApp తెరవడం లేదా? <a href="https://wa.me/${num.replace(/\D/g, "")}">మాకు WhatsApp లో సందేశం పంపడానికి ఇక్కడ నొక్కండి</a> లేదా <a href="tel:${num.replace(/[^\d+]/g, "")}">మాకు కాల్ చేయండి</a>.`,
      meals: "అల్పాహారం మరియు భోజనంతో సహా · భారతీయ శాఖాహార భోజనం",
      muhuratLabel: "ముహూర్తం: ఉదయం 10:09", timeRangeLabel: "ఉదయం 9:00 – మధ్యాహ్నం 2:00", scroll: "స్క్రోల్ చేయండి",
      tapHint: "ఆహ్వానం తెరవడానికి వ్యక్తిని నొక్కండి",
      docTitle: "వివాహ ఆహ్వానం", weddingWord: "వివాహం",
      icsDesc: "అల్పాహారం మరియు భోజనంతో సహా. భారతీయ శాఖాహార భోజనం.",
      ganeshaAlt: "గణేశుడు", coupleAlt: "జయదీప్ మరియు ప్రవాళిక చిత్రం",
      feetAlt: "వధూవరుల పాదాల చిత్రం",
      chooseSide: "మీ వైపు ఎంచుకోండి", language: "భాష", toggleMusic: "సంగీతం ఆన్/ఆఫ్ చేయండి",
      sideOf: (n) => `${n} వైపు`,
      fewerAdults: "తక్కువ పెద్దలు", moreAdults: "ఎక్కువ పెద్దలు",
      fewerChildren: "తక్కువ పిల్లలు", moreChildren: "ఎక్కువ పిల్లలు",
      timeline: [
        "స్వాగతం, అల్పాహారం మరియు గణేశ పూజ",
        "పూలదండల మార్పిడి",
        "కన్యాదానం మరియు మాంగల్య ధారణం",
        "సప్తపది — ఏడు అడుగులు",
        "ఆశీర్వాదాలు మరియు భోజనం",
      ],
    },
  };

  let side = sessionStorage.getItem("side") || null;   // 'bride' | 'groom'
  let lang = sessionStorage.getItem("lang") || "en";
  const counts = { adults: 2, children: 0 };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const first = () => (side === "bride" ? C.bride : C.groom);
  const second = () => (side === "bride" ? C.groom : C.bride);
  const t = () => I18N[lang];
  // Proper names render in the selected UI language everywhere on site;
  // only the WhatsApp message text keeps the English names.
  const nm = (person, field) => (person.names && person.names[lang] && person.names[lang][field]) || person[field];

  /* Language consistency: every guest-facing string follows the UI language;
     proper names are translated too (see nm()). Gujarati uses Gujarati digits. */
  const LOCALES = { en: "en-US", gu: "gu-IN", te: "te-IN" };
  const GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";
  const num = (v) => lang === "gu" ? String(v).replace(/\d/g, (d) => GU_DIGITS[d]) : String(v);
  function dateParts() {
    const parts = new Intl.DateTimeFormat(LOCALES[lang], {
      timeZone: "America/New_York", weekday: "long", day: "numeric", month: "long", year: "numeric",
    }).formatToParts(new Date(C.event.startISO));
    return Object.fromEntries(parts.map((p) => [p.type, p.value]));
  }
  const dateLabel = () => { const p = dateParts(); return `${p.weekday}, ${num(p.day)} ${p.month} ${num(p.year)}`; };

  $("#front-bride-name").textContent = nm(C.bride, "firstName");
  $("#front-groom-name").textContent = nm(C.groom, "firstName");
  $("#front-bride-img").alt = nm(C.bride, "firstName");
  $("#front-groom-img").alt = nm(C.groom, "firstName");
  // front stage follows a previously chosen language too
  $(".tap-hint").textContent = t().tapHint;
  $(".ganesha").alt = t().ganeshaAlt;
  $("#front").setAttribute("aria-label", t().chooseSide);
  $(".bride-person").setAttribute("aria-label", t().sideOf(nm(C.bride, "firstName")));
  $(".groom-person").setAttribute("aria-label", t().sideOf(nm(C.groom, "firstName")));

  /* ---------- petals ---------- */
  if (!reduced) {
    const box = $("#petals");
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 9 + Math.random() * 9 + "s";
      p.style.animationDelay = -Math.random() * 14 + "s";
      p.style.width = p.style.height = 8 + Math.random() * 8 + "px";
      box.appendChild(p);
    }
  }

  /* ---------- music (starts at 0:21, loops back to 0:21) ---------- */
  const audio = $("#music"), muteBtn = $("#mute");
  audio.src = C.music.src;
  function startMusic() {
    const begin = () => { try { audio.currentTime = C.music.startAtSeconds; } catch (e) {} audio.play().catch(() => {}); };
    if (audio.readyState >= 1) begin();
    else audio.addEventListener("loadedmetadata", begin, { once: true });
    muteBtn.hidden = false;
  }
  audio.addEventListener("ended", () => { audio.currentTime = C.music.startAtSeconds; audio.play().catch(() => {}); });
  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.classList.toggle("muted", audio.muted);
  });

  /* ---------- render inside ---------- */
  function waLink(person, text) {
    return `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(text)}`;
  }
  function render() {
    const a = first(), b = second(), L = t();
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { if (L[el.dataset.i18n]) el.textContent = L[el.dataset.i18n]; });
    $$("#lang-switch button").forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));

    $("#team-badge").textContent = L.team(nm(a, "firstName"));

    const inv = $("#invocations");
    // Each invocation is its own nowrap span so wrapping happens only
    // at the "|" separators (balanced, centred), never mid-invocation.
    inv.textContent = "";
    a.invocations[lang].split("|").forEach((part, i, parts) => {
      const span = document.createElement("span");
      span.className = "inv-part";
      span.textContent = part.trim() + (i < parts.length - 1 ? " |" : "");
      inv.appendChild(span);
    });
    inv.className = (side === "groom" ? "small" : "large") + " lang-" + lang;
    inv.lang = lang;

    // alt text / aria labels / front-stage hint follow the UI language too
    document.title = `${nm(C.groom, "firstName")} & ${nm(C.bride, "firstName")} — ${L.docTitle}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = `${nm(C.groom, "firstName")} & ${nm(C.bride, "firstName")} — ${L.docTitle}`;
    $("#front-bride-name").textContent = nm(C.bride, "firstName");
    $("#front-groom-name").textContent = nm(C.groom, "firstName");
    $("#front-bride-img").alt = nm(C.bride, "firstName");
    $("#front-groom-img").alt = nm(C.groom, "firstName");
    $(".ganesha").alt = L.ganeshaAlt;
    $(".hero-photo img").alt = L.coupleAlt;
    $(".feet").alt = L.feetAlt;
    $("#front").setAttribute("aria-label", L.chooseSide);
    $(".tap-hint").textContent = L.tapHint;
    $(".bride-person").setAttribute("aria-label", L.sideOf(nm(C.bride, "firstName")));
    $(".groom-person").setAttribute("aria-label", L.sideOf(nm(C.groom, "firstName")));
    $("#lang-switch").setAttribute("aria-label", L.language);
    muteBtn.setAttribute("aria-label", L.toggleMusic);
    $$("[data-step]").forEach((btn) => {
      const k = btn.dataset.step.replace(":", "_");
      btn.setAttribute("aria-label", L[{ "adults_-1": "fewerAdults", "adults_1": "moreAdults",
        "children_-1": "fewerChildren", "children_1": "moreChildren" }[k]]);
    });

    $("#welcome").textContent = L.welcome(nm(a, "family"));
    const rel = (p) => (p === C.bride ? L.daughterOf : L.sonOf);
    $("#names-stack").innerHTML =
      `<div class="stack-name">${nm(a, "firstName")}</div>` +
      `<p class="stack-parents">${rel(a)} ${nm(a, "parents")}</p>` +
      `<div class="stack-amp">&amp;</div>` +
      `<div class="stack-name">${nm(b, "firstName")}</div>` +
      `<p class="stack-parents">${rel(b)} ${nm(b, "parents")}</p>`;
    $("#hero-date").textContent = dateLabel();
    $("#hero-muhurat").textContent = L.muhuratLabel;
    $("#event-meta").textContent = L.meals;
    $("#rsvp-meta").textContent = `${dateLabel()} · ${L.timeRangeLabel}`;
    $("#closing-names").textContent = `${nm(a, "firstName")} & ${nm(b, "firstName")}`;
    $("#closing-meta").textContent = `${dateLabel()} · ${L.timeRangeLabel}`;

    $("#timeline").innerHTML = L.timeline.map((h, i) =>
      `<li><span class="num">${num(i + 1)}</span><h3>${h}</h3></li>`).join("");

    // WhatsApp RSVP (message stays in English, greeting + name order follow side)
    const acceptText =
      `${a.greeting}, I joyfully accept the wedding invitation of ${a.firstName} & ${b.firstName}. ` +
      `Adults attending: ${counts.adults}, Children (under 12) attending: ${counts.children}. ` +
      `Looking forward to celebrating with you!`;
    $("#send-whatsapp").href = waLink(a, acceptText);
    $("#decline-btn").href = waLink(a,
      `${a.greeting}, I regretfully decline the wedding invitation of ${a.firstName} & ${b.firstName}. ` +
      `Wishing you both a beautiful celebration!`);
    $("#adults-count").textContent = num(counts.adults);
    $("#children-count").textContent = num(counts.children);
    $("#rsvp-fallback").innerHTML = L.fallback(a.whatsappDisplay);
  }

  /* ---------- calendar + countdown ---------- */
  function buildCalendar() {
    const start = new Date(C.event.startISO);
    const y = start.getFullYear(), m = start.getMonth(), day = start.getDate();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const p = dateParts();
    const monthName = `${p.month} ${num(p.year)}`;
    const dow = new Intl.DateTimeFormat(LOCALES[lang], { weekday: "narrow" });
    let cells = [0,1,2,3,4,5,6].map((i) => `<th>${dow.format(new Date(2027, 3, 4 + i))}</th>`).join("");
    let rows = `<tr>${cells}</tr><tr>` + "<td></td>".repeat(firstDow);
    const heart = `<svg viewBox="0 0 32 32"><path d="M16 28C6 20 3 14.5 3 10.2 3 6.4 5.9 4 9.2 4c2.8 0 5.3 1.6 6.8 4 1.5-2.4 4-4 6.8-4C26.1 4 29 6.4 29 10.2c0 4.3-3 9.8-13 17.8z" fill="#b23a48"/></svg>`;
    for (let d = 1; d <= daysInMonth; d++) {
      if ((firstDow + d - 1) % 7 === 0 && d > 1) rows += "</tr><tr>";
      rows += d === day ? `<td class="day1">${heart}<span>${num(d)}</span></td>` : `<td>${num(d)}</td>`;
    }
    $("#calendar").innerHTML =
      `<div class="cal-title">${monthName}</div><table>${rows}</tr></table>`;
  }
  function tickCountdown() {
    const diff = Math.max(0, new Date(C.event.startISO) - Date.now());
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
          mi = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    const L = t();
    $("#countdown").innerHTML =
      [[d, L.days], [h, L.hours], [mi, L.mins], [s, L.secs]]
        .map(([v, label]) => `<div><strong>${num(v)}</strong><span>${label}</span></div>`).join("");
  }
  $("#add-cal").addEventListener("click", () => {
    const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN", "BEGIN:VEVENT",
      `UID:${Date.now()}@wedding`, `DTSTAMP:${fmt(new Date().toISOString())}`,
      `DTSTART:${fmt(C.event.startISO)}`, `DTEND:${fmt(C.event.endISO)}`,
      `SUMMARY:${nm(first(), "firstName")} & ${nm(second(), "firstName")} ${t().weddingWord}`,
      `DESCRIPTION:${t().icsDesc}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "wedding.ics"; a.click();
    URL.revokeObjectURL(a.href);
  });

  /* ---------- enter / switch side ---------- */
  let entering = false;
  function enter(chosen, animate) {
    if (entering) return; entering = true;
    side = chosen;
    sessionStorage.setItem("side", side);
    render(); buildCalendar(); tickCountdown();
    const front = $("#front"), inside = $("#inside");
    let shown = false;
    const show = () => {
      if (shown) return; shown = true;
      inside.hidden = false;
      front.classList.add("leaving");
      setTimeout(() => { front.style.display = "none"; }, 750);
      observeReveals();
    };
    if (animate && !reduced) {
      setTimeout(show, 2600); // safety: never trap guests on front stage
      // groom pose sequence: holding -> windup -> release/follow, flower flies to bride
      const groomImg = $("#front-groom-img"), brideImgEl = $("#front-bride-img"), genda = $("#genda");
      // holding/windup artwork already has the flower baked into the hand,
      // so hide the overlay flower immediately to avoid a double flower
      genda.style.visibility = "hidden";
      groomImg.src = "assets/groom-holding.webp";
      setTimeout(() => { groomImg.src = "assets/groom-windup.webp"; }, 260);
      setTimeout(() => {
        groomImg.src = "assets/groom-release.webp";
        const brideImg = brideImgEl.getBoundingClientRect();
        const from = groomImg.getBoundingClientRect();
        genda.style.visibility = "visible"; genda.style.animation = "none";
        genda.style.left = "auto"; genda.style.top = "auto";
        genda.style.position = "fixed"; genda.style.zIndex = "46";
        // release artwork's baked flower centre is at 92% / 14.5% of the
        // image, just past the extended palm; start the flying flower
        // centred exactly there (left/top are its top-left corner)
        const gw = genda.offsetWidth, gh = genda.offsetHeight;
        const sx = from.left + from.width * 0.92 - gw / 2, sy = from.top + from.height * 0.145 - gh / 2;
        genda.style.left = sx + "px"; genda.style.top = sy + "px";
        const tx = brideImg.left + brideImg.width * 0.72 - gw / 2, ty = brideImg.top + brideImg.height * 0.3 - gh / 2;
        const anim = genda.animate([
          { transform: "translate(0,0) rotate(0deg)" },
          { transform: `translate(${(tx - sx) / 2}px,${ty - sy - 130}px) rotate(300deg)`, offset: 0.55 },
          { transform: `translate(${tx - sx}px,${ty - sy}px) rotate(560deg)` },
        ], { duration: 800, easing: "cubic-bezier(.3,.6,.4,1)", fill: "forwards" });
        setTimeout(() => { groomImg.src = "assets/groom-follow.webp"; }, 220);
        anim.onfinish = () => {
          brideImgEl.src = "assets/bride-reaction.webp";
          burst(tx + gw / 2, ty + gh / 2); setTimeout(show, 420);
        };
      }, 560);
    } else show();
    if (animate) startMusic();
  }
  function burst(x, y) {
    for (let i = 0; i < 26; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.cssText = `left:${x}px;top:${y}px;position:fixed;animation:none;z-index:45`;
      document.body.appendChild(p);
      const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 130;
      p.animate([
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist + 70}px) rotate(420deg)`, opacity: 0 },
      ], { duration: 950, easing: "ease-out" }).onfinish = () => p.remove();
    }
  }
  // delegated: full figure + name hit area, immune to child img/span targets
  $(".front-couple").addEventListener("click", (e) => {
    const btn = e.target.closest(".person");
    if (btn) enter(btn.dataset.side, true);
  });
  // scroll cue: smooth-scroll to Save the Date (window or inner scroller)
  const scrollCue = $(".scroll-cue");
  if (scrollCue) scrollCue.addEventListener("click", () => {
    const target = $("#save-date");
    if (!target) return;
    const behavior = reduced ? "auto" : "smooth";
    const toolbarH = $("#toolbar")?.offsetHeight || 0;
    // find a scrollable ancestor (inner-container webviews), else window
    let scroller = target.parentElement;
    while (scroller && scroller !== document.body &&
           !(scroller.scrollHeight > scroller.clientHeight + 4 &&
             /(auto|scroll)/.test(getComputedStyle(scroller).overflowY))) {
      scroller = scroller.parentElement;
    }
    if (scroller && scroller !== document.body) {
      const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top
                + scroller.scrollTop - toolbarH - 8;
      scroller.scrollTo({ top, behavior });
    } else if (target.scrollIntoView) {
      target.scrollIntoView({ behavior, block: "start" });
      // nudge for the sticky toolbar after the glide
      if (toolbarH) setTimeout(() => window.scrollBy({ top: -toolbarH - 8, behavior: "auto" }), reduced ? 0 : 650);
    } else {
      window.scrollTo({ top: target.offsetTop - toolbarH - 8, behavior });
    }
  });
  // maps button href from config (venue name lives in the href only)
  const mapsBtn = $("#view-map");
  if (mapsBtn && C.event.mapsUrl) mapsBtn.href = C.event.mapsUrl;

  $("#change-side").addEventListener("click", () => { side = side === "bride" ? "groom" : "bride"; sessionStorage.setItem("side", side); render(); });
  $$("#lang-switch button").forEach((btn) =>
    btn.addEventListener("click", () => { lang = btn.dataset.lang; sessionStorage.setItem("lang", lang); render(); buildCalendar(); tickCountdown(); }));

  /* ---------- RSVP counts ---------- */
  $("#accept-btn").addEventListener("click", () => {
    $("#counts").hidden = false;
    $("#accept-btn").hidden = true;
    $("#counts").scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "center" });
  });
  $$("[data-step]").forEach((btn) => btn.addEventListener("click", () => {
    const [key, delta] = btn.dataset.step.split(":");
    const min = key === "adults" ? 1 : 0;
    counts[key] = Math.min(10, Math.max(min, counts[key] + Number(delta)));
    render();
  }));

  /* ---------- scroll effects ---------- */
  function observeReveals() {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    }), { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  setInterval(tickCountdown, 1000);

  // returning in-session: skip front stage
  if (side) { $("#front").style.display = "none"; enter(side, false); }
})();
