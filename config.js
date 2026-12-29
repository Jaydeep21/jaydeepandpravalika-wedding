// ============================================================
//  EDIT ME — all wedding details live here.
//  Change names / date / venue / WhatsApp numbers in this file
//  only; the rest of the site updates automatically.
// ============================================================
window.WEDDING_CONFIG = {
  bride: {
    firstName: "Pravalika",
    localizedNames: { gu: "પ્રવાલિકા", te: "ప్రవళిక" },
    fullName: "Pravalika Udaikumar Domal",
    parents: "Vanita Udaikumar Domal & Udaikumar Vijaykumar Domal",
    localizedParents: {
      gu: "વનિતા ઉદયકુમાર દોમલ & ઉદયકુમાર વિજયકુમાર દોમલ",
      te: "వనితా ఉదయకుమార్ డోమల్ & ఉదయకుమార్ విజయకుమార్ డోమల్",
    },
    family: "Domal",
    localizedFamilyNames: { gu: "ડોમલ", te: "దోమల్" },
    whatsapp: "19729793778",          // country code + number, digits only
    greeting: "Namaskaram",
    invocations: ["శ్రీ గణేశాయ నమః |", "జై మాతా ది"],
  },
  groom: {
    firstName: "Jaydeep",
    localizedNames: { gu: "જયદીપ", te: "జయదీప్" },
    fullName: "Jaydeep Pritesh Dharamsey",
    parents: "Jinali Pritesh Dharamsey & Pritesh Bhalchandra Dharamsey",
    localizedParents: {
      gu: "જિનલી પ્રિતેશ ધરમશી & પ્રિતેશ ભાલચંદ્ર ધરમશી",
      te: "జినాలి ప్రిటేశ్ ధరమ్‌షి & ప్రీతేష్ భల్చంద్ర ధరంషీ",
    },
    family: "Dharamsey",
    localizedFamilyNames: { gu: "ધરમસી", te: "ధరంసే" },
    whatsapp: "12267244179",
    greeting: "Jai Jinendra",
    // Shown in very small Gujarati script, one line, below the hero photo.
    invocationsGujarati:
      "શ્રી પાર્શ્વનાથાય નમઃ | શ્રી અનંત નાથાય નમઃ | શ્રી અંબા માતાય નમઃ | શ્રી ગણેશાય નમઃ",
  },
  event: {
    // Thursday, 1 April 2027, 9:00 AM – 2:00 PM America/New_York
    startISO: "2027-04-01T09:00:00-04:00",
    endISO: "2027-04-01T14:00:00-04:00",
    dateLabel: "Thursday, 1 April 2027",
    timeLabel: "9:00 AM – 2:00 PM",
    localizedDateTimes: {
      gu: "ગુરુવાર, 1 એપ્રિલ 2027 · સવારે 9:00 થી બપોરે 2:00 વાગ્યા સુધી",
      te: "గురువారం, 1 ఏప్రిల్ 2027 · ఉదయం 9:00 – మధ్యాహ్నం 2:00",
    },
    venue: "Deewan Banquet",
    venueCity: "Piscataway, New Jersey",
    localizedVenues: {
      gu: "દીવાન બેન્ક્વેટ, પિસ્કાટા‌વે, ન્યૂ જર્સી",
      te: "దీవాన్ బ్యాంకెట్ (Deewan Banquet), పిస్కటావే, న్యూజెర్సీ",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Deewan+Banquet+Piscataway+NJ",
    meals: "Breakfast and lunch included · Indian vegetarian food",
    localizedMeals: {
      gu: "નાસ્તો અને બપોરનું ભોજન સામેલ છે · ભારતીય શાકાહારી ભોજન",
      te: "అల్పాహారం మరియు మధ్యాహ్న భోజనం చేర్చబడ్డాయి · భారతీయ శాకాహార భోజనం",
    },
  },
  music: {
    src: "assets/music.mp3",
    startAtSeconds: 21, // playback starts (and loops back to) 0:21
  },
};
