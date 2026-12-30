// Wedding invitation — vanilla JS, no build step.
// Editable details live in config.js; UI text/translations live below.
(function () {
  const C = window.WEDDING_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* Front-stage top decoration (reference: alternating hanging strands):
     orange marigold strands and white jasmine strands alternate from a
     short centre marigold strand behind Ganesha, mirrored left/right,
     breathing space between strands (no dense wall, no corner clusters).
     Every strand is its OWN pendulum:
     gravity term from its length, own phase/amplitude/frequency/damping,
     so they never move together; cursor/touch pushes each strand by
     proximity. Pointer-events none; reduced-motion static. */
  (function buildStrands() {
    const host = $(".garlands");
    if (!host) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let strands = [];
    // half = strand pairs each side of centre; spacing stays airy
    const halfFor = (w) => w < 560 ? 4 : w <= 900 ? 5 : w <= 1600 ? 6 : 8;
    function build() {
      const w = innerWidth, half = halfFor(w);
      const hBucket = Math.round(innerHeight / 40);
      if (half === build.lastHalf && hBucket === build.lastH && strands.length) return;
      build.lastHalf = half; build.lastH = hBucket;
      host.textContent = "";
      strands = [];
      const slots = half * 2 + 1;               // incl. centre strand
      const inset = w < 560 ? 0.045 : 0.05;      // strands span nearly full width
      const usable = w * (1 - inset * 2);
      for (let i = 0; i < slots; i++) {
        const fromCentre = Math.abs(i - half);  // 0 = centre
        const marigold = fromCentre % 2 === 0;  // centre + every other
        const cx = w * inset + usable * (slots === 1 ? 0.5 : i / (slots - 1));
        const el = document.createElement("div");
        el.className = "strand " + (marigold ? "strand-marigold" : "strand-jasmine");
        // lengths mirrored: marigolds long, jasmine shorter, centre shortest
        const tier = [0.6, 0.8, 1, 0.87, 1, 0.82, 0.97, 0.89, 1][fromCentre] || 0.92;
        el.style.left = cx + "px";
        el.style.height = (tier * 100) + "%";
        host.appendChild(el);
        const lenPx = tier * host.clientHeight || 240;
        strands.push({
          el, cx, len: lenPx,
          angle: Math.sin(i * 2.399) * 1.6,     // golden-angle spread: no sync
          vel: Math.cos(i * 1.7) * 0.35,
          amp: 1.0 + 0.8 * ((i * 37) % 5) / 4, // own breeze amplitude (deg)
          freq: 0.42 + 0.11 * ((i * 29) % 5),   // own breeze frequency
          phase: i * 2.399,                     // own phase
          damp: 0.16 + 0.1 * ((i * 17) % 4),   // own damping
          push: marigold ? 1.35 : 1.85,          // jasmine lighter, moves more
          base: "",
        });
      }
    }
    build();
    let resizeTimer = 0;
    addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    }, { passive: true });
    let raf = 0, lastT = 0, px = null, py = null;
    const loop = (now) => {
      const front = $("#front");
      if (!front || front.style.display === "none") { raf = 0; return; }
      const dt = Math.min(0.033, Math.max(0.001, (now - lastT) / 1000 || 0.016));
      lastT = now;
      const t = now / 1000;
      for (const s of strands) {
        // true pendulum: angular accel = -(g/L) sin(angle) + breeze torque
        const gOverL = 1500 / Math.max(90, s.len); // longer strand = slower
        const breeze = s.amp * Math.sin(t * s.freq * Math.PI * 2 * 0.16 + s.phase)
                     + s.amp * 0.45 * Math.sin(t * s.freq * 2.7 + s.phase * 1.7);
        const acc = -gOverL * Math.sin((s.angle - breeze) * Math.PI / 180) * 57.3
                    - s.damp * s.vel;
        s.vel = Math.max(-230, Math.min(230, s.vel + acc * dt)); s.angle += s.vel * dt;
        s.el.style.transform = `rotate(${s.angle.toFixed(3)}deg)${s.base}`;
      }
      raf = requestAnimationFrame(loop);
    };
    if (!reducedMotion) { lastT = performance.now(); raf = requestAnimationFrame(loop); }
    // Very sensitive: wide radius, velocity-based impulse, and even a
    // slow drift nudges strands (low threshold), so hover/touch anywhere
    // in the top ~90% visibly swings the nearby strands.
    const pushAt = (x, y, vx) => {
      const radius = Math.max(380, Math.min(560, innerWidth * 0.42));
      const capped = Math.max(-150, Math.min(150, vx));
      const impulse = Math.sign(capped) * (3 + Math.abs(capped)); // low threshold
      for (const s of strands) {
        const prox = Math.max(0, 1 - Math.abs(x - s.cx) / radius);
        if (prox > 0) s.vel += impulse * 0.055 * Math.pow(prox, 1.1) * s.push;
      }
    };
    let pt = 0;
    addEventListener("pointermove", (e) => {
      const front = $("#front");
      if (!front || front.style.display === "none" || reducedMotion) return;
      const now = performance.now();
      if (px !== null && e.clientY < innerHeight * 0.9) {
        const dt = Math.max(8, now - pt);
        const vxPerFrame = ((e.clientX - px) / dt) * 16.7; // velocity, frame-normalised
        if (vxPerFrame !== 0) pushAt(e.clientX, e.clientY, vxPerFrame);
      }
      px = e.clientX; py = e.clientY; pt = now;
    }, { passive: true });
    addEventListener("pointerdown", (e) => {
      const front = $("#front");
      if (!front || front.style.display === "none" || reducedMotion) return;
      if (e.clientY < innerHeight * 0.9)
        pushAt(e.clientX, e.clientY, e.clientX < innerWidth / 2 ? 130 : -130);
      px = e.clientX; py = e.clientY; pt = performance.now();
    }, { passive: true });
    addEventListener("pointerup", () => { px = null; py = null; }, { passive: true });
  })();

  const I18N = {
    en: {
      saveTheDate: "Save the Date", changeSide: "Change side", addToCalendar: "Add to Calendar", viewMap: "View on Maps",
      ceremony: "The Ceremony",
      ceremonyIntro: "9:00 AM–2:00 PM · Breakfast & Lunch included",
      rsvp: "RSVP", joyfullyAccept: "Joyfully Accept", regretfullyDecline: "Regretfully Decline",
      adults: "Adults attending", children: "Children attending (under 12 years)", cantWait: "“We can’t wait to celebrate with you!”",
      welcome: (f) => `The ${f} family warmly welcomes you`,
      sonOf: "S/o", daughterOf: "D/o", team: (n) => `Team ${n}`,
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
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
        "Welcome, Breakfast & Ganesh puja",
        "Garland exchange",
        "Kanyadan and Tying the Sacred Thread",
        "Saat Phere",
        "Blessings & Lunch",
      ],
    },
    gu: {
      saveTheDate: "તારીખ યાદ રાખો", changeSide: "બાજુ બદલો", addToCalendar: "કેલેન્ડરમાં ઉમેરો", viewMap: "નકશામાં જુઓ",
      ceremony: "લગ્ન વિધિ",
      ceremonyIntro: "સવારે ૯:૦૦–બપોરે ૨:૦૦ · નાસ્તો અને બપોરનું ભોજન સહિત",
      rsvp: "જવાબ આપો", joyfullyAccept: "આનંદથી સ્વીકારું છું", regretfullyDecline: "દિલગીરી સાથે અસ્વીકાર",
      adults: "હાજર રહેનાર પુખ્ત વયના", children: "હાજર રહેનાર બાળકો (૧૨ વર્ષથી નાના)", cantWait: "“તમારી સાથે ઉજવણી કરવા અમે આતુર છીએ!”",
      welcome: (f) => `${f} પરિવાર તમારું હાર્દિક સ્વાગત કરે છે`,
      sonOf: "પુત્ર", daughterOf: "પુત્રી", team: (n) => `ટીમ ${n}`,
      days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
      muhuratLabel: "મુહૂર્ત: સવારે ૧૦:૦૯", timeRangeLabel: "સવારે ૯:૦૦ – બપોરે ૨:૦૦", scroll: "સ્ક્રોલ કરો",
      tapHint: "આમંત્રણ ખોલવા માટે વ્યક્તિ પર ટૅપ કરો",
      docTitle: "લગ્ન આમંત્રણ", weddingWord: "લગ્ન",
      icsDesc: "નાસ્તો અને બપોરનું ભોજન સહિત. ભારતીય શાકાહારી ભોજન.",
      ganeshaAlt: "ભગવાન ગણેશ", coupleAlt: "જયદીપ અને પ્રવલિકા નું ચિત્ર",
      feetAlt: "કન્યા અને વરના પગનું ચિત્ર",
      chooseSide: "તમારી બાજુ પસંદ કરો", language: "ભાષા", toggleMusic: "સંગીત ચાલુ/બંધ કરો",
      sideOf: (n) => `${n} ની બાજુ`,
      fewerAdults: "ઓછા પુખ્ત વયના", moreAdults: "વધુ પુખ્ત વયના",
      fewerChildren: "ઓછા બાળકો", moreChildren: "વધુ બાળકો",
      timeline: [
        "સ્વાગત, નાસ્તો અને ગણેશ પૂજા",
        "વરમાળા",
        "કન્યાદાન અને પવિત્ર દોરો બાંધવો",
        "સાત ફેરા",
        "આશીર્વાદ અને બપોરનું ભોજન",
      ],
    },
    te: {
      saveTheDate: "తేదీ గుర్తుంచుకోండి", changeSide: "వైపు మార్చండి", addToCalendar: "క్యాలెండర్‌లో చేర్చండి", viewMap: "మ్యాప్‌లో చూడండి",
      ceremony: "వివాహ వేడుక",
      ceremonyIntro: "ఉదయం 9:00–మధ్యాహ్నం 2:00 · అల్పాహారం మరియు భోజనం సహా",
      rsvp: "స్పందించండి", joyfullyAccept: "సంతోషంగా అంగీకరిస్తున్నాను", regretfullyDecline: "క్షమించండి, రాలేను",
      adults: "హాజరయ్యే పెద్దలు", children: "హాజరయ్యే పిల్లలు (12 ఏళ్ల లోపు)", cantWait: "“మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము!”",
      welcome: (f) => `${f} కుటుంబం మిమ్మల్ని సాదరంగా ఆహ్వానిస్తోంది`,
      sonOf: "కుమారుడు", daughterOf: "కుమార్తె", team: (n) => `టీమ్ ${n}`,
      days: "రోజులు", hours: "గంటలు", mins: "నిమిషాలు", secs: "సెకన్లు",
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
        "కన్యాదానం మరియు పవిత్ర దారం కట్టడం",
        "సాత్ ఫేరే",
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
  // Regional honorific prefix (GU/TE only; English has none in config),
  // rendered small (~40% of the name size, baseline-aligned via CSS).
  // Used in the names stack and the closing signature only.
  const prefixedName = (person) => {
    const prefix = person.names && person.names[lang] && person.names[lang].prefix;
    return (prefix ? `<span class="name-prefix">${prefix}</span> ` : "") + nm(person, "firstName");
  };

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
  // Button is always visible (front + inside). It used to stay `hidden`
  // until startMusic(), so an in-session return (enter(side, false),
  // no autoplay) left the inside with no audio button at all.
  muteBtn.hidden = false;
  // Red = actually playing unmuted; ivory/strikethrough otherwise
  // (initial load/refresh, paused, or muted).
  function syncMuteBtn() {
    const playing = !audio.paused && !audio.muted;
    muteBtn.classList.toggle("muted", !playing);
    muteBtn.setAttribute("aria-pressed", String(!playing));
  }
  ["play", "playing", "pause", "volumechange", "ended"].forEach((ev) =>
    audio.addEventListener(ev, syncMuteBtn));
  syncMuteBtn();
  function startMusic() {
    const begin = () => { try { audio.currentTime = C.music.startAtSeconds; } catch (e) {} audio.play().catch(() => {}); };
    if (audio.readyState >= 1) begin();
    else audio.addEventListener("loadedmetadata", begin, { once: true });
    muteBtn.hidden = false;
  }
  audio.addEventListener("ended", () => { audio.currentTime = C.music.startAtSeconds; audio.play().catch(() => {}); });
  muteBtn.addEventListener("click", () => {
    if (audio.paused) {
      // Not started yet (front stage, refresh, in-session return):
      // tap = play; button turns red on the actual `play` event.
      audio.muted = false;
      startMusic();
    } else {
      audio.muted = !audio.muted;
      syncMuteBtn();
    }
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
      `<div class="stack-name">${prefixedName(a)}</div>` +
      `<p class="stack-parents">${rel(a)} ${nm(a, "parents")}</p>` +
      `<div class="stack-amp">&amp;</div>` +
      `<div class="stack-name">${prefixedName(b)}</div>` +
      `<p class="stack-parents">${rel(b)} ${nm(b, "parents")}</p>`;
    $("#hero-date").textContent = dateLabel();
    $("#hero-muhurat").textContent = L.muhuratLabel;
    $("#rsvp-meta").textContent = `${dateLabel()} · ${L.timeRangeLabel}`;
    $("#rsvp-venue").textContent = C.event.venueAddress; // address stays Latin in every language
    $("#closing-names").innerHTML = `— ${prefixedName(a)} &amp; ${prefixedName(b)}`;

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
      `LOCATION:${C.event.venueAddress.replace(/,/g, "\\,")}`,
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
    muteBtn.hidden = false; // never vanish inside, animated entry or not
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
      // No throw animation: static characters, full-screen flower shower
      // (~1.6s, two waves), music starts, then move inside.
      setTimeout(show, 3200); // safety: never trap guests on front stage
      flowerShower();
      setTimeout(show, 1650);
    } else show();
    if (animate) startMusic();
  }
  function flowerShower() {
    // Rich full-screen shower: ~160 painted pieces in two waves over
    // ~1.6s, cropped from the shower-pieces sheet (orange/yellow
    // marigold, pink petal, red rose, jasmine, leaf).
    const box = document.createElement("div");
    box.className = "flower-shower";
    box.setAttribute("aria-hidden", "true");
    document.body.appendChild(box);
    const pieces = [
      "assets/shower-marigold-orange.webp", "assets/shower-marigold-yellow.webp",
      "assets/shower-petal-pink.webp", "assets/shower-rose-red.webp",
      "assets/shower-jasmine.webp", "assets/shower-leaf.webp",
    ];
    const TOTAL = 160;
    for (let i = 0; i < TOTAL; i++) {
      const wave = i < TOTAL / 2 ? 0 : 1;
      const p = document.createElement("img");
      p.src = pieces[i % pieces.length]; p.alt = ""; p.draggable = false;
      p.className = "shower-piece";
      const depth = Math.random(); // 0 far/small .. 1 near/large
      const size = 16 + depth * 38;
      p.style.left = (Math.random() * 102 - 1) + "%";
      p.style.width = size + "px";
      if (depth > 0.85) p.style.filter = "blur(.6px) drop-shadow(0 6px 8px rgba(160,80,10,.35))";
      box.appendChild(p);
      const drift = (Math.random() - 0.5) * 220;
      const sway = 24 + Math.random() * 56;
      const spin = (Math.random() - 0.5) * 900;
      const delay = wave * 550 + Math.random() * 380;
      p.animate([
        { transform: "translate(0,-10vh) rotate(0deg)", opacity: 0 },
        { transform: `translate(${drift * .25 + sway}px,28vh) rotate(${spin * .3}deg)`, opacity: 1, offset: 0.28 },
        { transform: `translate(${drift * .55 - sway}px,58vh) rotate(${spin * .6}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${drift * .8 + sway * .6}px,86vh) rotate(${spin * .85}deg)`, opacity: 1, offset: 0.8 },
        { transform: `translate(${drift}px,114vh) rotate(${spin}deg)`, opacity: 0.92 },
      ], { duration: 900 + Math.random() * 500, delay,
           easing: "cubic-bezier(.25,.5,.45,1)", fill: "both" });
    }
    setTimeout(() => box.remove(), 2500);
  }
  // delegated: full figure + name hit area, immune to child img/span targets
  $(".front-couple").addEventListener("click", (e) => {
    const btn = e.target.closest(".person");
    if (btn) enter(btn.dataset.side, true);
  });
  // Scroll cue is a native <a href="#save-the-date">, so it works even
  // if this script fails. JS only enhances it with a smooth glide and
  // falls back to the native anchor jump if the glide doesn't move.
  const scrollCue = $(".scroll-cue");
  if (scrollCue) scrollCue.addEventListener("click", (e) => {
    const target = document.getElementById("save-the-date");
    if (!target || reduced || !target.scrollIntoView) return; // native jump
    e.preventDefault();
    const before = window.scrollY;
    try {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      location.hash = "save-the-date";
      return;
    }
    history.replaceState(null, "", "#save-the-date");
    // bulletproof: if nothing moved shortly after, do the native jump
    setTimeout(() => {
      if (Math.abs(window.scrollY - before) < 4 &&
          target.getBoundingClientRect().top > innerHeight) {
        location.hash = "save-the-date";
      }
    }, 450);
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
