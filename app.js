// Wedding invitation — vanilla JS, no build step.
// Editable details live in config.js; UI text/translations live below.
(function () {
  const C = window.WEDDING_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const I18N = {
    en: {
      saveTheDate: "Save the Date", changeSide: "Change side", addToCalendar: "Add to Calendar", viewMap: "View Map",
      ceremony: "The Ceremony",
      ceremonyIntro: "A simple guide for guests new to a South Indian wedding, 9:00 AM–2:00 PM with breakfast and lunch included. The exact order will be confirmed with the priest.",
      rsvp: "RSVP", joyfullyAccept: "Joyfully Accept", regretfullyDecline: "Regretfully Decline",
      adults: "Adults attending", children: "Children attending (under 12 years)",
      sendWhatsApp: "Send via WhatsApp", cantWait: "We can’t wait to celebrate with you",
      welcome: (f) => `The ${f} family warmly welcomes you`,
      sonOf: "S/o", daughterOf: "D/o", team: (n) => `Team ${n}`,
      calendarSummary: (a, b) => `${a} & ${b} Wedding`,
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      fallback: () => "WhatsApp not opening? Please contact the family directly.",
      timeline: [
        ["Welcome, breakfast & Ganesh puja", "Guests arrive to a warm welcome and breakfast, and the ceremony begins with prayers to Lord Ganesha."],
        ["Garland exchange", "The bride and groom exchange flower garlands — a joyful moment, often with family cheering them on."],
        ["Kanyadanam & mangalya dharanam", "The bride's parents entrust her to the groom, and he ties the sacred mangalsutra thread — the heart of the ceremony."],
        ["Seven pheras around the sacred fire", "Hand in hand, the couple circles the sacred fire (Agni) seven times — each round a vow of love, trust and togetherness, with Agni as witness."],
        ["Saptapadi — seven steps", "Holding hands, the couple takes seven steps together, each step a promise for their life ahead."],
        ["Blessings & lunch", "Elders bless the couple, photos with family, then an Indian vegetarian lunch for everyone before we close."],
      ],
    },
    gu: {
      saveTheDate: "તારીખ યાદ રાખો", changeSide: "બાજુ બદલો", addToCalendar: "કેલેન્ડરમાં ઉમેરો", viewMap: "નકશો જુઓ",
      ceremony: "લગ્ન વિધિ",
      ceremonyIntro: "દક્ષિણ ભારતીય લગ્નથી અપરિચિત મહેમાનો માટે સરળ માર્ગદર્શિકા, સવારે ૯:૦૦–બપોરે ૨:૦૦, નાસ્તો અને બપોરનું ભોજન સહિત. ચોક્કસ ક્રમ પુરોહિત સાથે નક્કી થશે.",
      rsvp: "RSVP", joyfullyAccept: "આનંદથી સ્વીકારું છું", regretfullyDecline: "દિલગીરી સાથે અસ્વીકાર",
      adults: "હાજર રહેનાર પુખ્ત વયના", children: "હાજર રહેનાર બાળકો (૧૨ વર્ષથી નાના)",
      sendWhatsApp: "WhatsApp પર મોકલો", cantWait: "તમારી સાથે ઉજવણી કરવા અમે આતુર છીએ",
      welcome: (f) => `${f} પરિવાર તમારું હાર્દિક સ્વાગત કરે છે`,
      sonOf: "પુત્ર", daughterOf: "પુત્રી", team: (n) => `ટીમ ${n}`,
      calendarSummary: (a, b) => `${a} અને ${b}ના લગ્ન`,
      days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
      fallback: () => "WhatsApp ન ખુલતું હોય તો કૃપા કરીને પરિવારનો સીધો સંપર્ક કરો.",
      timeline: [
        ["સ્વાગત, નાસ્તો અને ગણેશ પૂજા", "મહેમાનોનું હાર્દિક સ્વાગત અને નાસ્તો, અને વિધિની શરૂઆત ભગવાન ગણેશની પ્રાર્થનાથી થાય છે."],
        ["વરમાળા", "કન્યા અને વર ફૂલોની માળા પહેરાવે છે — પરિવારના ઉત્સાહ સાથેનો આનંદમય ક્ષણ."],
        ["કન્યાદાન અને માંગલ્ય ધારણમ્", "કન્યાના માતા-પિતા તેને વરને સોંપે છે, અને વર પવિત્ર મંગળસૂત્ર બાંધે છે — વિધિનું હૃદય."],
        ["પવિત્ર અગ્નિ ફરતે સાત ફેરા", "હાથમાં હાથ લઈને દંપતી પવિત્ર અગ્નિની સાત વાર પ્રદક્ષિણા કરે છે — દરેક ફેરો પ્રેમ, વિશ્વાસ અને સાથનું વચન."],
        ["સપ્તપદી — સાત પગલાં", "હાથ પકડીને દંપતી સાથે સાત પગલાં ભરે છે, દરેક પગલું આગળના જીવનનું વચન."],
        ["આશીર્વાદ અને બપોરનું ભોજન", "વડીલો દંપતીને આશીર્વાદ આપે છે, પરિવાર સાથે ફોટા, પછી સૌ માટે ભારતીય શાકાહારી ભોજન."],
      ],
    },
    te: {
      saveTheDate: "తేదీ గుర్తుంచుకోండి", changeSide: "వైపు మార్చండి", addToCalendar: "క్యాలెండర్‌లో చేర్చండి", viewMap: "మ్యాప్ చూడండి",
      ceremony: "వివాహ వేడుక",
      ceremonyIntro: "దక్షిణ భారత వివాహం గురించి తెలియని అతిథుల కోసం సరళమైన మార్గదర్శిని, ఉదయం 9:00–మధ్యాహ్నం 2:00, అల్పాహారం మరియు భోజనంతో సహా. ఖచ్చితమైన క్రమం పురోహితుడితో నిర్ధారించబడుతుంది.",
      rsvp: "RSVP", joyfullyAccept: "సంతోషంగా అంగీకరిస్తున్నాను", regretfullyDecline: "క్షమించండి, రాలేను",
      adults: "హాజరయ్యే పెద్దలు", children: "హాజరయ్యే పిల్లలు (12 ఏళ్ల లోపు)",
      sendWhatsApp: "WhatsApp ద్వారా పంపండి", cantWait: "మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము",
      welcome: (f) => `${f} కుటుంబం మిమ్మల్ని సాదరంగా ఆహ్వానిస్తోంది`,
      sonOf: "కుమారుడు", daughterOf: "కుమార్తె", team: (n) => `టీమ్ ${n}`,
      calendarSummary: (a, b) => `${a} & ${b} వివాహం`,
      days: "రోజులు", hours: "గంటలు", mins: "నిమిషాలు", secs: "సెకన్లు",
      fallback: () => "WhatsApp తెరవకపోతే, దయచేసి కుటుంబాన్ని నేరుగా సంప్రదించండి.",
      timeline: [
        ["స్వాగతం, అల్పాహారం & గణేశ పూజ", "అతిథులకు సాదర స్వాగతం మరియు అల్పాహారం, వేడుక గణేశుని ప్రార్థనలతో ప్రారంభమవుతుంది."],
        ["దండల మార్పిడి", "వధూవరులు పూల దండలు మార్చుకుంటారు — కుటుంబం ఉత్సాహంతో కూడిన ఆనంద క్షణం."],
        ["కన్యాదానం & మాంగల్య ధారణం", "వధువు తల్లిదండ్రులు ఆమెను వరుడికి అప్పగిస్తారు, వరుడు పవిత్ర మంగళసూత్రం కడతాడు — వేడుకకు గుండెకాయ."],
        ["పవిత్ర అగ్ని చుట్టూ ఏడు ప్రదక్షిణలు", "చేతులు పట్టుకుని దంపతులు పవిత్ర అగ్నిని ఏడు సార్లు చుట్టూ తిరుగుతారు — ప్రతి ప్రదక్షిణ ప్రేమ, నమ్మకం, కలిసి జీవించాలనే ప్రమాణం."],
        ["సప్తపది — ఏడు అడుగులు", "చేతులు పట్టుకుని దంపతులు కలిసి ఏడు అడుగులు వేస్తారు, ప్రతి అడుగు ముందున్న జీవితానికి వాగ్దానం."],
        ["ఆశీర్వాదాలు & భోజనం", "పెద్దలు దంపతులను ఆశీర్వదిస్తారు, కుటుంబంతో ఫోటోలు, తర్వాత అందరికీ భారతీయ శాఖాహార భోజనం."],
      ],
    },
  };

  let side = sessionStorage.getItem("side") || null;   // 'bride' | 'groom'
  let lang = sessionStorage.getItem("lang") || "en";
  let transitionStarted = false;
  let rsvpSelecting = false;
  const counts = { adults: 2, children: 0 };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hanging flower garlands ---------- */
  function flowerMarkup(kind) {
    const palette = {
      marigold: { petal: ["#ffb52f", "#ef810c"], edge: "#c55e08", center: "#ffd653" },
      jasmine: { petal: ["#fff9e8", "#f1e2bb"], edge: "#c8b487", center: "#e9b521" },
      rose: { petal: ["#f26086", "#cc315e"], edge: "#9f2148", center: "#ffd77b" },
      softJasmine: { petal: ["#fffdf9", "#f7eeee"], edge: "#d9c9c3", center: "#e8d5d0" },
      softRose: { petal: ["#f8e6e8", "#f3eeee"], edge: "#d9bec1", center: "#ead5c8" },
    }[kind];
    const petals = Array.from({ length: 10 }, (_, index) =>
      `<path d="M20 3 C15 2 13 9 20 17 C27 9 25 2 20 3Z" transform="rotate(${index * 36} 20 20)" fill="${palette.petal[index % 2]}" stroke="${palette.edge}" stroke-width="1.15"/>`
    ).join("");
    return `<svg class="flower-art" viewBox="0 0 40 40" aria-hidden="true"><g>${petals}</g><circle cx="20" cy="20" r="7" fill="${palette.edge}"/><circle cx="20" cy="20" r="4.5" fill="${palette.center}"/><circle cx="18.5" cy="18.5" r="1.1" fill="#fff5c2"/></svg>`;
  }
  const garlandField = $("#garland-field");
  const garlands = [];
  function buildGarlands() {
    if (!garlandField) return;
    garlandField.replaceChildren();
    garlands.length = 0;
    const width = window.innerWidth;
    const count = width < 560 ? 8 : width < 900 ? 14 : width < 1500 ? 20 : 26;
    const positions = Array.from({ length: count }, (_, index) => 3 + index * (94 / Math.max(1, count - 1)));
    positions.forEach((left, index) => {
      const strand = document.createElement("div");
      strand.className = `garland ${index % 2 ? "jasmine" : "marigold"}`;
      strand.style.left = `${left}%`;
      const lengthVh = 27 + (index * 13 % 22);
      strand.style.setProperty("--length", `${lengthVh}vh`);
      const flowerCount = Math.max(8, Math.round(lengthVh * innerHeight / 2500));
      for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement("span");
        flower.className = "garland-flower";
        const kind = i === flowerCount - 1 ? "rose" : index % 2 ? "jasmine" : "marigold";
        flower.innerHTML = flowerMarkup(kind);
        strand.appendChild(flower);
      }
      garlandField.appendChild(strand);
      garlands.push({ element: strand, angle: 0, velocity: 0, anchorX: left / 100 * innerWidth, phase: index * 0.91 });
    });
    const miniCount = Math.ceil((count - 1) / 2);
    const mainGap = 94 / Math.max(1, count - 1);
    for (let index = 0; index < miniCount; index++) {
      const strand = document.createElement("div");
      strand.className = "garland mini-garland";
      const left = 3 + (index * 2 + 1) * mainGap;
      strand.style.left = `${left}%`;
      const lengthVh = 18 + (index * 7 % 13);
      strand.style.setProperty("--length", `${lengthVh}vh`);
      const flowerCount = Math.max(7, Math.round(lengthVh * innerHeight / 3200));
      for (let flowerIndex = 0; flowerIndex < flowerCount; flowerIndex++) {
        const flower = document.createElement("span");
        flower.className = "garland-flower";
        flower.innerHTML = flowerMarkup(flowerIndex % 3 === 1 ? "softRose" : "softJasmine");
        strand.appendChild(flower);
      }
      garlandField.appendChild(strand);
      garlands.push({ element: strand, angle: 0, velocity: 0, anchorX: left / 100 * innerWidth, phase: index * 1.13 });
    }
    const bloomCount = width < 560 ? 7 : width < 900 ? 14 : width < 1500 ? 24 : 36;
    const bloomKinds = ["softRose", "softJasmine"];
    for (let index = 0; index < bloomCount; index++) {
      const bloom = document.createElement("span");
      bloom.className = "interstitial-bloom";
      bloom.style.left = `${4 + ((index * 37) % 92)}%`;
      bloom.style.top = `${18 + ((index * 23) % 58)}%`;
      bloom.style.setProperty("--tilt", `${(index * 47) % 360}deg`);
      bloom.style.setProperty("--drift", `${6 + index % 5}s`);
      bloom.innerHTML = flowerMarkup(bloomKinds[index % bloomKinds.length]);
      garlandField.appendChild(bloom);
    }
  }
  buildGarlands();
  let garlandResizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(garlandResizeTimer);
    garlandResizeTimer = setTimeout(buildGarlands, 120);
  }, { passive: true });
  $("#genda").innerHTML = flowerMarkup("marigold");
  let pointerX = null, lastPointerAt = 0, lastFrameAt = 0;
  $("#front").addEventListener("pointermove", (event) => {
    if (reduced) return;
    const now = performance.now();
    if (pointerX !== null && lastPointerAt) {
      const elapsed = Math.max(0.016, (now - lastPointerAt) / 1000);
      const speed = Math.max(-700, Math.min(700, (event.clientX - pointerX) / elapsed));
      for (const garland of garlands) {
        const proximity = Math.max(0, 1 - Math.abs(event.clientX - garland.anchorX) / 300);
        garland.velocity += speed * proximity * 0.00012;
      }
    }
    pointerX = event.clientX;
    lastPointerAt = now;
  }, { passive: true });
  function swayGarlands(now) {
    const dt = lastFrameAt ? Math.min(0.05, (now - lastFrameAt) / 1000) : 0.016;
    lastFrameAt = now;
    if (!reduced) {
      for (const garland of garlands) {
        const seconds = now / 1000;
        const breeze = Math.sin(seconds * 0.42 + garland.phase) * 0.32 +
          Math.sin(seconds * 0.21 + garland.phase * 1.4) * 0.12;
        garland.velocity += ((breeze - garland.angle) * 2.4 - garland.velocity * 2.6) * dt;
        garland.angle += garland.velocity * dt;
        garland.angle = Math.max(-0.7, Math.min(0.7, garland.angle));
        garland.element.style.transform = `translateX(-50%) rotate(${garland.angle}deg)`;
      }
    }
    requestAnimationFrame(swayGarlands);
  }
  requestAnimationFrame(swayGarlands);

  const first = () => (side === "bride" ? C.bride : C.groom);
  const second = () => (side === "bride" ? C.groom : C.bride);
  const displayName = (person) => person.localizedNames?.[lang] || person.firstName;
  const displayFamilyName = (person) => person.localizedFamilyNames?.[lang] || person.family;
  const displayParents = (person) => person.localizedParents?.[lang] || person.parents;
  const numberLocale = () => ({ en: "en-US", gu: "gu-IN-u-nu-gujr", te: "te-IN-u-nu-telu" })[lang] || lang;
  const formatNumber = (value) => new Intl.NumberFormat(numberLocale(), { useGrouping: false }).format(value);
  const localizeDigits = (value) => String(value).replace(/\d/g, (digit) => formatNumber(Number(digit)));
  const displayEventDateTime = () => localizeDigits(C.event.localizedDateTimes?.[lang] || `${C.event.dateLabel} · ${C.event.timeLabel}`);
  const displayEventVenue = () => C.event.localizedVenues?.[lang] || `${C.event.venue}, ${C.event.venueCity}`;
  const displayEventMeals = () => C.event.localizedMeals?.[lang] || C.event.meals;
  const t = () => I18N[lang];

  $("#front-bride-name").textContent = C.bride.firstName;
  $("#front-groom-name").textContent = C.groom.firstName;

  /* ---------- petals ---------- */
  if (!reduced) {
    const box = $("#petals");
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = 9 + Math.random() * 9 + "s";
      p.style.animationDelay = -Math.random() * 14 + "s";
      p.style.width = p.style.height = 8 + Math.random() * 8 + "px";
      box.appendChild(p);
    }
  }

  /* ---------- music (starts at 0:21, loops back to 0:21) ---------- */
  const audio = $("#music"), muteBtn = $("#mute");
  audio.src = C.music.src;
  function updateMusicButton() {
    const label = audio.paused ? "Play background music" : audio.muted ? "Unmute background music" : "Mute background music";
    muteBtn.textContent = audio.paused ? "▶" : "♪";
    muteBtn.classList.toggle("muted", !audio.paused && audio.muted);
    muteBtn.setAttribute("aria-label", label);
    muteBtn.title = label;
  }
  function seekToMusicStart() {
    if (audio.currentTime < C.music.startAtSeconds || audio.currentTime >= audio.duration) {
      audio.currentTime = C.music.startAtSeconds;
    }
  }
  function startMusic() {
    if (audio.readyState >= 1) seekToMusicStart();
    else audio.addEventListener("loadedmetadata", seekToMusicStart, { once: true });
    audio.play().then(updateMusicButton).catch(updateMusicButton);
  }
  audio.addEventListener("ended", () => { audio.currentTime = C.music.startAtSeconds; audio.play().then(updateMusicButton).catch(updateMusicButton); });
  audio.addEventListener("play", updateMusicButton);
  audio.addEventListener("pause", updateMusicButton);
  audio.addEventListener("volumechange", updateMusicButton);
  updateMusicButton();
  muteBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.muted = false;
      if (audio.readyState >= 1) seekToMusicStart();
      else audio.addEventListener("loadedmetadata", seekToMusicStart, { once: true });
      audio.play().then(updateMusicButton).catch(updateMusicButton);
      return;
    }
    audio.muted = !audio.muted;
    updateMusicButton();
  });
  startMusic();

  /* ---------- render inside ---------- */
  function waLink(person, text) {
    return `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(text)}`;
  }
  function render() {
    const a = first(), b = second(), L = t();
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { if (L[el.dataset.i18n]) el.textContent = L[el.dataset.i18n]; });
    $$("#lang-switch button").forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));

    $("#front-bride-name").textContent = displayName(C.bride);
    $("#front-groom-name").textContent = displayName(C.groom);
    $("#team-badge").textContent = L.team(displayName(a));

    const inv = $("#invocations");
    if (side === "groom") { inv.textContent = C.groom.invocationsGujarati; inv.className = "small"; }
    else { inv.textContent = C.bride.invocations.join(" "); inv.className = "large"; }

    $("#welcome").textContent = L.welcome(displayFamilyName(a));
    $("#couple-names").textContent = `${displayName(a)} & ${displayName(b)}`;
    const rel = (p) => (p === C.bride ? L.daughterOf : L.sonOf);
    $("#parents-line").innerHTML =
      `${rel(a)} ${displayParents(a)}<br>${rel(b)} ${displayParents(b)}`;
    $("#hero-date").textContent = displayEventDateTime();
    $("#hero-venue").textContent = displayEventVenue();
    $("#event-meta").textContent = displayEventMeals();
    $("#maps-btn").href = C.event.mapsUrl;
    $("#rsvp-meta").textContent = `${displayEventDateTime()} · ${displayEventVenue()}`;
    $("#closing-names").textContent = `${displayName(a)} & ${displayName(b)}`;
    $("#closing-meta").textContent = `${displayEventDateTime()} · ${displayEventVenue()}`;

    const ceremonyTitles = side === "groom"
      ? [L.timeline[0][0], L.timeline[1][0], lang === "gu" ? "હસ્તમેળાપ" : "Hastmelap", lang === "gu" ? "સાત ફેરા" : "Pheras", lang === "gu" ? "વિદાય" : "Vidai", L.timeline[5][0]]
      : L.timeline.map(([heading]) => heading).map((heading, index) =>
        index === 3 ? (lang === "te" ? "తలంబ్రాలు" : "Talambralu") : heading);
    $("#timeline").innerHTML = ceremonyTitles.map((heading, i) =>
      `<li><span class="num">${i + 1}</span><h3>${heading}</h3></li>`).join("");

    // WhatsApp RSVP (message stays in English, greeting + name order follow side)
    const acceptText =
      `${a.greeting}, I joyfully accept the wedding invitation of ${a.firstName} & ${b.firstName}. ` +
      `Adults attending: ${counts.adults}, Children (under 12) attending: ${counts.children}. ` +
      `Looking forward to celebrating with you!`;
    $("#send-whatsapp").href = waLink(a, acceptText);
    $("#decline-btn").href = waLink(a,
      `${a.greeting}, I regretfully decline the wedding invitation of ${a.firstName} & ${b.firstName}. ` +
      `Wishing you both a beautiful celebration!`);
    $("#adults-count").textContent = counts.adults;
    $("#children-count").textContent = counts.children;
    $("#rsvp-fallback").textContent = L.fallback();
    $("#send-whatsapp").textContent = rsvpSelecting ? L.joyfullyAccept : L.sendWhatsApp;
  }

  /* ---------- calendar + countdown ---------- */
  function buildCalendar() {
    const start = new Date(C.event.startISO);
    const y = start.getFullYear(), m = start.getMonth(), day = start.getDate();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const locale = numberLocale();
    const monthName = start.toLocaleString(locale, { month: "long", year: "numeric" });
    const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const numberFormat = new Intl.NumberFormat(locale, { useGrouping: false });
    const cells = Array.from({ length: 7 }, (_, index) => {
      const sunday = new Date(2023, 0, 1 + index, 12);
      return `<th>${weekdayFormat.format(sunday)}</th>`;
    }).join("");
    let rows = `<tr>${cells}</tr><tr>` + "<td></td>".repeat(firstDow);
    const heart = `<svg viewBox="0 0 32 32"><path d="M16 28C6 20 3 14.5 3 10.2 3 6.4 5.9 4 9.2 4c2.8 0 5.3 1.6 6.8 4 1.5-2.4 4-4 6.8-4C26.1 4 29 6.4 29 10.2c0 4.3-3 9.8-13 17.8z" fill="#b23a48"/></svg>`;
    for (let d = 1; d <= daysInMonth; d++) {
      if ((firstDow + d - 1) % 7 === 0 && d > 1) rows += "</tr><tr>";
      const dayLabel = numberFormat.format(d);
      rows += d === day ? `<td class="day1">${heart}<span>${dayLabel}</span></td>` : `<td>${dayLabel}</td>`;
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
        .map(([v, label]) => `<div><strong>${formatNumber(v)}</strong><span>${label}</span></div>`).join("");
  }
  $("#add-cal").addEventListener("click", () => {
    const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN", "BEGIN:VEVENT",
      `UID:${Date.now()}@wedding`, `DTSTAMP:${fmt(new Date().toISOString())}`,
      `DTSTART:${fmt(C.event.startISO)}`, `DTEND:${fmt(C.event.endISO)}`,
      `SUMMARY:${t().calendarSummary(displayName(first()), displayName(second()))}`,
      `LOCATION:${displayEventVenue()}`,
      `DESCRIPTION:${displayEventMeals()}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "wedding.ics"; a.click();
    URL.revokeObjectURL(a.href);
  });

  /* ---------- enter / switch side ---------- */
  function enter(chosen, animate) {
    if (transitionStarted) return;
    transitionStarted = true;
    side = chosen;
    sessionStorage.setItem("side", side);
    render(); buildCalendar(); tickCountdown();
    const front = $("#front"), inside = $("#inside");
    const show = () => {
      inside.hidden = false;
      front.classList.add("leaving");
      setTimeout(() => { front.style.display = "none"; }, 750);
      observeReveals();
    };
    if (animate && !reduced) {
      // A short wrist flick leads the flower into its throw arc.
      const genda = $("#genda");
      const groom = $(".groom-person");
      groom.classList.add("throwing");
      genda.style.animation = "none";
      setTimeout(() => {
        const from = genda.getBoundingClientRect();
        const brideImg = $(".bride-person img").getBoundingClientRect();
        const impactX = brideImg.left + brideImg.width * 0.72;
        const impactY = brideImg.top + brideImg.height * 0.34;
        const dx = impactX - from.left;
        const dy = impactY - from.top;
        const anim = genda.animate([
          { transform: "translate(0,-20px) rotate(0deg)" },
          { transform: `translate(${dx * 0.12}px,${dy - 145}px) rotate(150deg)`, offset: 0.2 },
          { transform: `translate(${dx * 0.58}px,${dy - 165}px) rotate(360deg)`, offset: 0.63 },
          { transform: `translate(${dx}px,${dy}px) rotate(560deg)` },
        ], { duration: 1050, easing: "cubic-bezier(.25,.6,.4,1)", fill: "forwards" });
        anim.onfinish = () => {
          burst(impactX, impactY);
          $(".bride-person").classList.add("hit-reaction");
          const drop = Math.max(80, window.innerHeight - impactY - 24);
          const fall = genda.animate([
            { transform: `translate(${dx}px,${dy}px) rotate(560deg)` },
            { transform: `translate(${dx + 22}px,${dy + drop}px) rotate(820deg)` },
          ], { duration: 520, easing: "cubic-bezier(.45,0,.8,.45)", fill: "forwards" });
          fall.onfinish = () => genda.classList.add("fallen");
          setTimeout(() => $(".bride-person").classList.add("running"), 430);
          setTimeout(show, 1520);
        };
      }, 105);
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
  $$(".person").forEach((btn) => btn.addEventListener("click", () => enter(btn.dataset.side, true)));
  $("#change-side").addEventListener("click", () => { side = side === "bride" ? "groom" : "bride"; sessionStorage.setItem("side", side); render(); });
  $$("#lang-switch button").forEach((btn) =>
    btn.addEventListener("click", () => { lang = btn.dataset.lang; sessionStorage.setItem("lang", lang); render(); buildCalendar(); tickCountdown(); }));

  /* ---------- RSVP counts ---------- */
  $("#accept-btn").addEventListener("click", () => {
    rsvpSelecting = true;
    $("#counts").hidden = false;
    $("#accept-btn").hidden = true;
    $("#send-whatsapp").textContent = t().joyfullyAccept;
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
