// Wedding invitation — vanilla JS, no build step.
// Editable details live in config.js; UI text/translations live below.
(function () {
  const C = window.WEDDING_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* Front-stage garlands: swagged marigold + jasmine arcs across the top,
     with strands hanging from each junction, each swaying on its own. */
  (function buildGarlands() {
    const host = $(".garlands");
    if (!host) return;
    const strands = ["garland-strand-marigold.webp", "garland-strand-rose.webp", "garland-strand-short.webp"];
    const place = () => {
      host.innerHTML = "";
      const W = host.clientWidth || innerWidth;
      const H = host.clientHeight || 200;
      const phone = W <= 560;
      const step = phone ? Math.max(92, W / 3.4) : Math.max(120, Math.min(190, W / 7));
      for (let x = -step / 2; x < W + step / 2; x += step) {
        const swag = document.createElement("img");
        swag.src = "assets/garland-swag.webp"; swag.alt = ""; swag.className = "swag";
        swag.style.cssText = `left:${x}px;height:${Math.round(H * (phone ? 0.78 : 0.92))}px;width:auto;animation-duration:${4.6 + (x / step % 3) * 0.7}s;animation-delay:-${(x / step * 0.9).toFixed(2)}s`;
        host.appendChild(swag);
      }
      let j = 0;
      for (let x = 0; x <= W + 10; x += step, j++) {
        const s = document.createElement("img");
        s.src = "assets/" + strands[j % strands.length]; s.alt = ""; s.className = "strand";
        const hgt = Math.round(H * [0.98, 0.8, 0.64, 0.88][j % 4]);
        s.style.cssText = `left:${x - 16}px;height:${hgt}px;width:auto;animation-duration:${3.4 + (j % 4) * 0.55}s;animation-delay:-${(j * 0.63).toFixed(2)}s`;
        host.appendChild(s);
      }
    };
    place();
    let rT; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(place, 200); });
  })();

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
      days: "Days", hours: "Hours", mins: "Mins", secs: "Secs",
      fallback: (num) => `Button not opening WhatsApp? Message <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> on WhatsApp or <a href="tel:${num.replace(/[^\d+]/g, "")}">call the same number</a>.`,
      meals: "Breakfast and lunch included · Indian vegetarian food",
      timeLabel: "9:00 AM – 2:00 PM", scroll: "SCROLL",
      tapHint: "Tap a person to open the invitation",
      docTitle: "Wedding Invitation", weddingWord: "Wedding",
      icsDesc: "Breakfast and lunch included. Indian vegetarian food.",
      ganeshaAlt: "Lord Ganesha", coupleAlt: "Jaydeep and Pravalika illustration",
      feetAlt: "Painting of the bride and groom's feet",
      chooseSide: "Choose your side", language: "Language", toggleMusic: "Toggle music",
      sideOf: (n) => `${n}'s side`, switchToSide: (n) => `Switch to ${n}'s side`,
      fewerAdults: "Fewer adults", moreAdults: "More adults",
      fewerChildren: "Fewer children", moreChildren: "More children",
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
      rsvp: "જવાબ આપો", joyfullyAccept: "આનંદથી સ્વીકારું છું", regretfullyDecline: "દિલગીરી સાથે અસ્વીકાર",
      adults: "હાજર રહેનાર પુખ્ત વયના", children: "હાજર રહેનાર બાળકો (૧૨ વર્ષથી નાના)",
      sendWhatsApp: "WhatsApp પર મોકલો", cantWait: "તમારી સાથે ઉજવણી કરવા અમે આતુર છીએ",
      welcome: (f) => `${f} પરિવાર તમારું હાર્દિક સ્વાગત કરે છે`,
      sonOf: "પુત્ર", daughterOf: "પુત્રી", team: (n) => `ટીમ ${n}`,
      days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
      fallback: (num) => `બટનથી WhatsApp ખુલતું નથી? <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> પર WhatsApp કરો અથવા <a href="tel:${num.replace(/[^\d+]/g, "")}">એ જ નંબર પર કૉલ કરો</a>.`,
      meals: "નાસ્તો અને બપોરનું ભોજન સહિત · ભારતીય શાકાહારી ભોજન",
      timeLabel: "સવારે ૯:૦૦ – બપોરે ૨:૦૦", scroll: "સ્ક્રોલ કરો",
      tapHint: "આમંત્રણ ખોલવા માટે વ્યક્તિ પર ટૅપ કરો",
      docTitle: "લગ્ન આમંત્રણ", weddingWord: "લગ્ન",
      icsDesc: "નાસ્તો અને બપોરનું ભોજન સહિત. ભારતીય શાકાહારી ભોજન.",
      ganeshaAlt: "ભગવાન ગણેશ", coupleAlt: "Jaydeep અને Pravalika નું ચિત્ર",
      feetAlt: "કન્યા અને વરના પગનું ચિત્ર",
      chooseSide: "તમારી બાજુ પસંદ કરો", language: "ભાષા", toggleMusic: "સંગીત ચાલુ/બંધ કરો",
      sideOf: (n) => `${n} ની બાજુ`, switchToSide: (n) => `${n} ની બાજુ પર જાઓ`,
      fewerAdults: "ઓછા પુખ્ત વયના", moreAdults: "વધુ પુખ્ત વયના",
      fewerChildren: "ઓછા બાળકો", moreChildren: "વધુ બાળકો",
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
      rsvp: "స్పందించండి", joyfullyAccept: "సంతోషంగా అంగీకరిస్తున్నాను", regretfullyDecline: "క్షమించండి, రాలేను",
      adults: "హాజరయ్యే పెద్దలు", children: "హాజరయ్యే పిల్లలు (12 ఏళ్ల లోపు)",
      sendWhatsApp: "WhatsApp ద్వారా పంపండి", cantWait: "మీతో కలిసి జరుపుకోవాలని ఎదురుచూస్తున్నాము",
      welcome: (f) => `${f} కుటుంబం మిమ్మల్ని సాదరంగా ఆహ్వానిస్తోంది`,
      sonOf: "కుమారుడు", daughterOf: "కుమార్తె", team: (n) => `టీమ్ ${n}`,
      days: "రోజులు", hours: "గంటలు", mins: "నిమిషాలు", secs: "సెకన్లు",
      fallback: (num) => `బటన్ WhatsApp తెరవడం లేదా? <a href="https://wa.me/${num.replace(/\D/g, "")}">${num}</a> కు WhatsApp చేయండి లేదా <a href="tel:${num.replace(/[^\d+]/g, "")}">అదే నంబర్‌కు కాల్ చేయండి</a>.`,
      meals: "అల్పాహారం మరియు భోజనంతో సహా · భారతీయ శాఖాహార భోజనం",
      timeLabel: "ఉదయం 9:00 – మధ్యాహ్నం 2:00", scroll: "స్క్రోల్ చేయండి",
      tapHint: "ఆహ్వానం తెరవడానికి వ్యక్తిని నొక్కండి",
      docTitle: "వివాహ ఆహ్వానం", weddingWord: "వివాహం",
      icsDesc: "అల్పాహారం మరియు భోజనంతో సహా. భారతీయ శాఖాహార భోజనం.",
      ganeshaAlt: "గణేశుడు", coupleAlt: "Jaydeep మరియు Pravalika చిత్రం",
      feetAlt: "వధూవరుల పాదాల చిత్రం",
      chooseSide: "మీ వైపు ఎంచుకోండి", language: "భాష", toggleMusic: "సంగీతం ఆన్/ఆఫ్ చేయండి",
      sideOf: (n) => `${n} వైపు`, switchToSide: (n) => `${n} వైపుకు మారండి`,
      fewerAdults: "తక్కువ పెద్దలు", moreAdults: "ఎక్కువ పెద్దలు",
      fewerChildren: "తక్కువ పిల్లలు", moreChildren: "ఎక్కువ పిల్లలు",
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
  const counts = { adults: 2, children: 0 };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const first = () => (side === "bride" ? C.bride : C.groom);
  const second = () => (side === "bride" ? C.groom : C.bride);
  const t = () => I18N[lang];

  /* Language consistency: every guest-facing string follows the UI language;
     only proper names / venue stay as-is. Gujarati uses Gujarati digits. */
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
    $("#edge-bride").className = "edge edge-left " + (side === "bride" ? "selected" : "faded");
    $("#edge-groom").className = "edge edge-right " + (side === "groom" ? "selected" : "faded");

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
    $("#edge-bride").setAttribute("aria-label", L.switchToSide(C.bride.firstName));
    $("#edge-groom").setAttribute("aria-label", L.switchToSide(C.groom.firstName));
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
    $("#hero-date").textContent = `${dateLabel()} · ${L.timeLabel}`;
    $("#hero-venue").textContent = `${C.event.venue}, ${C.event.venueCity}`;
    $("#event-meta").textContent = L.meals;
    $("#maps-btn").href = C.event.mapsUrl;
    $("#rsvp-meta").textContent = `${dateLabel()} · ${C.event.venue}, ${C.event.venueCity}`;
    $("#closing-names").textContent = `${a.firstName} & ${b.firstName}`;
    $("#closing-meta").textContent = `${dateLabel()} · ${C.event.venue}`;

    $("#timeline").innerHTML = L.timeline.map(([h, p], i) =>
      `<li><span class="num">${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("");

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
      `LOCATION:${C.event.venue}, ${C.event.venueCity}`,
      `DESCRIPTION:${t().icsDesc}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "wedding.ics"; a.click();
    URL.revokeObjectURL(a.href);
  });

  /* ---------- enter / switch side ---------- */
  function enter(chosen, animate) {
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
      // groom pose sequence: holding -> windup -> release/follow, flower flies to bride
      const groomImg = $("#front-groom-img"), brideImgEl = $("#front-bride-img"), genda = $("#genda");
      groomImg.src = "assets/groom-holding.webp";
      setTimeout(() => { groomImg.src = "assets/groom-windup.webp"; genda.style.visibility = "hidden"; }, 260);
      setTimeout(() => {
        groomImg.src = "assets/groom-release.webp";
        const brideImg = brideImgEl.getBoundingClientRect();
        const from = groomImg.getBoundingClientRect();
        genda.style.visibility = "visible"; genda.style.animation = "none";
        genda.style.left = "auto"; genda.style.top = "auto";
        genda.style.position = "fixed"; genda.style.zIndex = "46";
        const sx = from.left + from.width * 0.92, sy = from.top + from.height * 0.24;
        genda.style.left = sx + "px"; genda.style.top = sy + "px";
        const tx = brideImg.left + brideImg.width * 0.72, ty = brideImg.top + brideImg.height * 0.3;
        const anim = genda.animate([
          { transform: "translate(0,0) rotate(0deg)" },
          { transform: `translate(${(tx - sx) / 2}px,${ty - sy - 130}px) rotate(300deg)`, offset: 0.55 },
          { transform: `translate(${tx - sx}px,${ty - sy}px) rotate(560deg)` },
        ], { duration: 800, easing: "cubic-bezier(.3,.6,.4,1)", fill: "forwards" });
        setTimeout(() => { groomImg.src = "assets/groom-follow.webp"; }, 220);
        anim.onfinish = () => {
          brideImgEl.src = "assets/bride-reaction.webp";
          burst(tx, ty); setTimeout(show, 420);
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
  $$(".person").forEach((btn) => btn.addEventListener("click", () => enter(btn.dataset.side, true)));
  $("#edge-bride").addEventListener("click", () => { side = "bride"; sessionStorage.setItem("side", side); render(); });
  $("#edge-groom").addEventListener("click", () => { side = "groom"; sessionStorage.setItem("side", side); render(); });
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
    // couple grows beside parents while ceremony is on screen
    const cio = new IntersectionObserver((es) => es.forEach((e) =>
      document.body.classList.toggle("at-ceremony", e.isIntersecting)), { threshold: 0.18 });
    cio.observe($("#ceremony"));
  }

  setInterval(tickCountdown, 1000);

  // returning in-session: skip front stage
  if (side) { $("#front").style.display = "none"; enter(side, false); }
})();
