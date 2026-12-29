// Wedding invitation — vanilla JS, no build step.
// Editable details live in config.js; UI text/translations live below.
(function () {
  const C = window.WEDDING_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* Front-stage garlands: swagged arcs across the top plus long hanging
     flower threads of varied lengths. Each thread is a pendulum driven by
     requestAnimationFrame (transform-only): a gentle independent breeze
     (own phase/amplitude/frequency) plus cursor/touch pushes that excite
     only nearby strands and decay smoothly. Desktop threads hang longer;
     phone threads stay shorter so faces and names stay clear.
     Reduced-motion: static garlands, no rAF loop. */
  (function buildGarlands() {
    const host = $(".garlands");
    if (!host) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // strand crops with their aspect ratios (width/height) for centring
    const crops = [
      { src: "garland-strand-marigold.webp", ar: 37 / 242 },
      { src: "garland-strand-rose.webp", ar: 51 / 241 },
      { src: "garland-strand-short.webp", ar: 36 / 190 },
      { src: "garland-strand-mixed.webp", ar: 122 / 241 },
    ];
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

      /* Sparse, non-overlapping layout: counts derive from viewport width
         with a guaranteed minimum gap between neighbouring pieces.
         Swag crop is 155x198 (w/h = 0.783). */
      const swagH = Math.round(H * (phone ? 0.72 : 0.84));
      const swagW = Math.round(swagH * 155 / 198);
      const minGap = phone ? 26 : tablet ? 44 : 64;
      const swagCount = Math.max(2, Math.floor((W + minGap) / (swagW + minGap)));
      const swagStep = W / swagCount;              // centres evenly spread
      for (let i = 0; i < swagCount; i++) {
        const cx = swagStep * (i + 0.5);
        const swag = document.createElement("img");
        swag.src = "assets/garland-swag.webp"; swag.alt = ""; swag.className = "swag";
        swag.draggable = false;
        swag.style.cssText = `left:${Math.round(cx - swagW / 2)}px;height:${swagH}px;width:${swagW}px;animation-duration:${4.6 + (i % 3) * 0.7}s;animation-delay:-${(i * 0.9).toFixed(2)}s`;
        host.appendChild(swag);
      }

      /* Long threads only in the gaps between swags (never on top of a
         swag centre), at most one per gap, skipping alternate gaps on
         narrow screens. Lengths varied, longest near edges. */
      const maxTip = VH * (phone ? 0.27 : tablet ? 0.32 : 0.38);
      const pattern = [1.0, 0.7, 0.88, 0.64, 0.94, 0.76];
      let j = 0;
      for (let i = 0; i < swagCount - 1; i++) {
        if (phone && i % 2 === 1) continue;        // phone: every other gap
        const x = swagStep * (i + 1);              // gap centre
        const crop = crops[j % 3 === 2 && j % 6 !== 2 ? 3 : j % 3];
        const edge = Math.abs(x / W - 0.5) * 2;
        const len = Math.round(Math.min(maxTip, H * 1.45) * pattern[j % pattern.length] * (0.74 + 0.34 * edge));
        const w = Math.max(10, Math.round(len * crop.ar));
        const s = document.createElement("img");
        s.src = "assets/" + crop.src; s.alt = ""; s.className = "strand";
        s.draggable = false;
        s.style.cssText = `left:${Math.round(x - w / 2)}px;height:${len}px;width:${w}px`;
        host.appendChild(s);
        threads.push({
          el: s, x, len,
          angle: 0, vel: 0,
          phase: j * 1.37,
          amp: 0.022 + (j % 4) * 0.007,
          freq: 0.55 + (j % 5) * 0.09,
        });
        j++;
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
      saveTheDate: "Save the Date", changeSide: "Change side", addToCalendar: "Add to Calendar",
      ceremony: "The Ceremony",
      ceremonyIntro: "A simple guide for guests new to a South Indian wedding, 9:00 AM–2:00 PM with breakfast and lunch included. The exact order will be confirmed with the priest.",
      rsvp: "RSVP", joyfullyAccept: "Joyfully Accept", regretfullyDecline: "Regretfully Decline",
      adults: "Adults attending", children: "Children attending (under 12 years)",
      sendWhatsApp: "Send via WhatsApp", cantWait: "We can’t wait to celebrate with you",
      welcome: (f) => `The ${f} family warmly welcomes you`,
      sonOf: "S/o", daughterOf: "D/o", team: (n) => `Team ${n}`,
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      fallback: (num) => `Button not opening WhatsApp? Message <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> on WhatsApp or <a href="tel:${num.replace(/[^\d+]/g, "")}">call the same number</a>.`,
      meals: "Breakfast and lunch included · Indian vegetarian food",
      muhuratLabel: "Muhurat: 10:09 AM", scroll: "SCROLL",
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
        ["Welcome, breakfast & Ganesh puja", "Guests arrive to a warm welcome and breakfast, and the ceremony begins with prayers to Lord Ganesha."],
        ["Garland exchange", "The bride and groom exchange flower garlands — a joyful moment, often with family cheering them on."],
        ["Kanyadanam & mangalya dharanam", "The bride's parents entrust her to the groom, and he ties the sacred mangalsutra thread — the heart of the ceremony."],
        ["Saptapadi — seven steps", "Holding hands, the couple takes seven steps together around the sacred fire, each step a promise for their life ahead."],
        ["Blessings & lunch", "Elders bless the couple, photos with family, then an Indian vegetarian lunch for everyone before we close."],
      ],
    },
    gu: {
      saveTheDate: "તારીખ યાદ રાખો", changeSide: "બાજુ બદલો", addToCalendar: "કેલેન્ડરમાં ઉમેરો",
      ceremony: "લગ્ન વિધિ",
      ceremonyIntro: "દક્ષિણ ભારતીય લગ્નથી અપરિચિત મહેમાનો માટે સરળ માર્ગદર્શિકા, સવારે ૯:૦૦–બપોરે ૨:૦૦, નાસ્તો અને બપોરનું ભોજન સહિત. ચોક્કસ ક્રમ પુરોહિત સાથે નક્કી થશે.",
      rsvp: "જવાબ આપો", joyfullyAccept: "આનંદથી સ્વીકારું છું", regretfullyDecline: "દિલગીરી સાથે અસ્વીકાર",
      adults: "હાજર રહેનાર પુખ્ત વયના", children: "હાજર રહેનાર બાળકો (૧૨ વર્ષથી નાના)",
      sendWhatsApp: "WhatsApp પર મોકલો", cantWait: "તમારી સાથે ઉજવણી કરવા અમે આતુર છીએ",
      welcome: (f) => `${f} પરિવાર તમારું હાર્દિક સ્વાગત કરે છે`,
      sonOf: "પુત્ર", daughterOf: "પુત્રી", team: (n) => `ટીમ ${n}`,
      days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
      fallback: (num) => `બટનથી WhatsApp ખુલતું નથી? <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> પર WhatsApp કરો અથવા <a href="tel:${num.replace(/[^\d+]/g, "")}">એ જ નંબર પર કૉલ કરો</a>.`,
      meals: "નાસ્તો અને બપોરનું ભોજન સહિત · ભારતીય શાકાહારી ભોજન",
      muhuratLabel: "મુહૂર્ત: સવારે ૧૦:૦૯", scroll: "સ્ક્રોલ કરો",
      tapHint: "આમંત્રણ ખોલવા માટે વ્યક્તિ પર ટૅપ કરો",
      docTitle: "લગ્ન આમંત્રણ", weddingWord: "લગ્ન",
      icsDesc: "નાસ્તો અને બપોરનું ભોજન સહિત. ભારતીય શાકાહારી ભોજન.",
      ganeshaAlt: "ભગવાન ગણેશ", coupleAlt: "Jaydeep અને Pravalika નું ચિત્ર",
      feetAlt: "કન્યા અને વરના પગનું ચિત્ર",
      chooseSide: "તમારી બાજુ પસંદ કરો", language: "ભાષા", toggleMusic: "સંગીત ચાલુ/બંધ કરો",
      sideOf: (n) => `${n} ની બાજુ`,
      fewerAdults: "ઓછા પુખ્ત વયના", moreAdults: "વધુ પુખ્ત વયના",
      fewerChildren: "ઓછા બાળકો", moreChildren: "વધુ બાળકો",
      timeline: [
        ["સ્વાગત, નાસ્તો અને ગણેશ પૂજા", "મહેમાનોનું હાર્દિક સ્વાગત અને નાસ્તો, અને વિધિની શરૂઆત ભગવાન ગણેશની પ્રાર્થનાથી થાય છે."],
        ["વરમાળા", "કન્યા અને વર એકબીજાને ફૂલોની માળા પહેરાવે છે — પરિવારના ઉત્સાહ સાથેની આનંદમય ક્ષણ."],
        ["કન્યાદાન અને માંગલ્ય ધારણ", "કન્યાના માતા-પિતા તેને વરને સોંપે છે, અને વર પવિત્ર મંગળસૂત્ર બાંધે છે — વિધિનું હૃદય."],
        ["સપ્તપદી — સાત પગલાં", "હાથ પકડીને દંપતી પવિત્ર અગ્નિની આસપાસ સાથે સાત પગલાં ભરે છે; દરેક પગલું આગળના જીવનનું વચન છે."],
        ["આશીર્વાદ અને બપોરનું ભોજન", "વડીલો દંપતીને આશીર્વાદ આપે છે, પરિવાર સાથે ફોટા, પછી સૌ માટે ભારતીય શાકાહારી ભોજન."],
      ],
    },
    te: {
      saveTheDate: "తేదీ గుర్తుంచుకోండి", changeSide: "వైపు మార్చండి", addToCalendar: "క్యాలెండర్‌లో చేర్చండి",
      ceremony: "వివాహ వేడుక",
      ceremonyIntro: "దక్షిణ భారత వివాహం గురించి తెలియని అతిథుల కోసం సరళమైన మార్గదర్శిని, ఉదయం 9:00–మధ్యాహ్నం 2:00, అల్పాహారం మరియు భోజనంతో సహా. ఖచ్చితమైన క్రమం పురోహితుడితో నిర్ధారించబడుతుంది.",
      rsvp: "స్పందించండి", joyfullyAccept: "సంతోషంగా అంగీకరిస్తున్నాను", regretfullyDecline: "క్షమించండి, రాలేను",
      adults: "హాజరయ్యే పెద్దలు", children: "హాజరయ్యే పిల్లలు (12 ఏళ్ల లోపు)",
      sendWhatsApp: "WhatsApp ద్వారా పంపండి", cantWait: "మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము",
      welcome: (f) => `${f} కుటుంబం మిమ్మల్ని సాదరంగా ఆహ్వానిస్తోంది`,
      sonOf: "కుమారుడు", daughterOf: "కుమార్తె", team: (n) => `టీమ్ ${n}`,
      days: "రోజులు", hours: "గంటలు", mins: "నిమిషాలు", secs: "సెకన్లు",
      fallback: (num) => `బటన్ WhatsApp తెరవడం లేదా? <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> కు WhatsApp చేయండి లేదా <a href="tel:${num.replace(/[^\d+]/g, "")}">అదే నంబర్‌కు కాల్ చేయండి</a>.`,
      meals: "అల్పాహారం మరియు భోజనంతో సహా · భారతీయ శాఖాహార భోజనం",
      muhuratLabel: "ముహూర్తం: ఉదయం 10:09", scroll: "స్క్రోల్ చేయండి",
      tapHint: "ఆహ్వానం తెరవడానికి వ్యక్తిని నొక్కండి",
      docTitle: "వివాహ ఆహ్వానం", weddingWord: "వివాహం",
      icsDesc: "అల్పాహారం మరియు భోజనంతో సహా. భారతీయ శాఖాహార భోజనం.",
      ganeshaAlt: "గణేశుడు", coupleAlt: "Jaydeep మరియు Pravalika చిత్రం",
      feetAlt: "వధూవరుల పాదాల చిత్రం",
      chooseSide: "మీ వైపు ఎంచుకోండి", language: "భాష", toggleMusic: "సంగీతం ఆన్/ఆఫ్ చేయండి",
      sideOf: (n) => `${n} వైపు`,
      fewerAdults: "తక్కువ పెద్దలు", moreAdults: "ఎక్కువ పెద్దలు",
      fewerChildren: "తక్కువ పిల్లలు", moreChildren: "ఎక్కువ పిల్లలు",
      timeline: [
        ["స్వాగతం, అల్పాహారం మరియు గణేశ పూజ", "అతిథులకు సాదర స్వాగతం మరియు అల్పాహారం, వేడుక గణేశుని ప్రార్థనలతో ప్రారంభమవుతుంది."],
        ["పూలదండల మార్పిడి", "వధూవరులు పూల దండలు మార్చుకుంటారు — కుటుంబం ఉత్సాహంతో కూడిన ఆనంద క్షణం."],
        ["కన్యాదానం మరియు మాంగల్య ధారణం", "వధువు తల్లిదండ్రులు ఆమెను వరుడికి అప్పగిస్తారు, వరుడు పవిత్ర మంగళసూత్రం కడతాడు — వేడుకకు గుండెకాయ."],
        ["సప్తపది — ఏడు అడుగులు", "చేతులు పట్టుకుని దంపతులు పవిత్ర అగ్ని చుట్టూ కలిసి ఏడు అడుగులు వేస్తారు; ప్రతి అడుగు ముందున్న జీవితానికి ఒక వాగ్దానం."],
        ["ఆశీర్వాదాలు మరియు భోజనం", "పెద్దలు దంపతులను ఆశీర్వదిస్తారు, కుటుంబంతో ఫోటోలు, తర్వాత అందరికీ భారతీయ శాఖాహార భోజనం."],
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

  /* Language consistency: every guest-facing string follows the UI language;
     only proper names stay as-is. Gujarati uses Gujarati digits. */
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

  $("#front-bride-name").textContent = C.bride.firstName;
  $("#front-groom-name").textContent = C.groom.firstName;
  // front stage follows a previously chosen language too
  $(".tap-hint").textContent = t().tapHint;
  $(".ganesha").alt = t().ganeshaAlt;
  $("#front").setAttribute("aria-label", t().chooseSide);
  $(".bride-person").setAttribute("aria-label", t().sideOf(C.bride.firstName));
  $(".groom-person").setAttribute("aria-label", t().sideOf(C.groom.firstName));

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

    $("#team-badge").textContent = L.team(a.firstName);

    const inv = $("#invocations");
    inv.textContent = a.invocations[lang];
    inv.className = (side === "groom" ? "small" : "large") + " lang-" + lang;
    inv.lang = lang;

    // alt text / aria labels / front-stage hint follow the UI language too
    document.title = `${C.groom.firstName} & ${C.bride.firstName} — ${L.docTitle}`;
    $(".ganesha").alt = L.ganeshaAlt;
    $(".hero-photo img").alt = L.coupleAlt;
    $(".feet").alt = L.feetAlt;
    $("#front").setAttribute("aria-label", L.chooseSide);
    $(".tap-hint").textContent = L.tapHint;
    $(".bride-person").setAttribute("aria-label", L.sideOf(C.bride.firstName));
    $(".groom-person").setAttribute("aria-label", L.sideOf(C.groom.firstName));
    $("#lang-switch").setAttribute("aria-label", L.language);
    muteBtn.setAttribute("aria-label", L.toggleMusic);
    $$("[data-step]").forEach((btn) => {
      const k = btn.dataset.step.replace(":", "_");
      btn.setAttribute("aria-label", L[{ "adults_-1": "fewerAdults", "adults_1": "moreAdults",
        "children_-1": "fewerChildren", "children_1": "moreChildren" }[k]]);
    });

    $("#welcome").textContent = L.welcome(a.family);
    const rel = (p) => (p === C.bride ? L.daughterOf : L.sonOf);
    $("#names-stack").innerHTML =
      `<div class="stack-name">${a.firstName}</div>` +
      `<p class="stack-parents">${rel(a)} ${a.parents}</p>` +
      `<div class="stack-amp">&amp;</div>` +
      `<div class="stack-name">${b.firstName}</div>` +
      `<p class="stack-parents">${rel(b)} ${b.parents}</p>`;
    $("#hero-date").textContent = dateLabel();
    $("#hero-muhurat").textContent = L.muhuratLabel;
    $("#event-meta").textContent = L.meals;
    $("#rsvp-meta").textContent = `${dateLabel()} · ${L.muhuratLabel}`;
    $("#closing-names").textContent = `${a.firstName} & ${b.firstName}`;
    $("#closing-meta").textContent = `${dateLabel()} · ${L.muhuratLabel}`;

    $("#timeline").innerHTML = L.timeline.map(([h, p], i) =>
      `<li><span class="num">${num(i + 1)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("");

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
      `SUMMARY:${first().firstName} & ${second().firstName} ${t().weddingWord}`,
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
