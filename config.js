// ============================================================
//  EDIT ME — all wedding details live here.
//  Change names / date / muhurat / WhatsApp numbers in this file
//  only; the rest of the site updates automatically.
// ============================================================
window.WEDDING_CONFIG = {
  bride: {
    firstName: "Pravalika",
    fullName: "Pravalika Udaikumar Domal",
    parents: "Vanita Udaikumar Domal & Udaikumar Vijaykumar Domal",
    family: "Domal",
    // Name translations follow the selected UI language (WhatsApp stays English).
    names: {
      en: { firstName: "Pravalika", parents: "Vanita Udaikumar Domal & Udaikumar Vijaykumar Domal", family: "Domal" },
      gu: { firstName: "પ્રવલિકા", prefix: "ચિ. સૌ. કાં.", parents: "વનિતા ઉદયકુમાર ડોમલ & ઉદયકુમાર વિજયકુમાર ડોમલ", family: "ડોમલ" },
      te: { firstName: "ప్రవాళిక", prefix: "చి. సౌ. కా.", parents: "వనితా ఉదయ్‌కుమార్ డోమల్ & ఉదయ్‌కుమార్ విజయ్‌కుమార్ డోమల్", family: "డోమల్" },
    },
    whatsapp: "19729793778",          // country code + number, digits only
    whatsappDisplay: "+1 972-979-3778",
    greeting: "Namaskaram",
    // Invocations follow the selected UI language.
    invocations: {
      en: "Shree Ganeshaya Namah | Jai Mata Di",
      gu: "શ્રી ગણેશાય નમઃ | જય માતા દી",
      te: "శ్రీ గణేశాయ నమః | జై మాతా ది",
    },
  },
  groom: {
    firstName: "Jaydeep",
    fullName: "Jaydeep Pritesh Dharamsey",
    parents: "Jinali Pritesh Dharamsey & Pritesh Bhalchandra Dharamsey",
    family: "Dharamsey",
    names: {
      en: { firstName: "Jaydeep", parents: "Jinali Pritesh Dharamsey & Pritesh Bhalchandra Dharamsey", family: "Dharamsey" },
      gu: { firstName: "જયદીપ", prefix: "ચિ.", parents: "જિનાલી પ્રિતેશ ધરમશી & પ્રિતેશ ભાલચંદ્ર ધરમશી", family: "ધરમશી" },
      te: { firstName: "జయదీప్", prefix: "చి.", parents: "జినాలి ప్రితేష్ ధరంషి & ప్రితేష్ భాలచంద్ర ధరంషి", family: "ధరంషి" },
    },
    whatsapp: "12267244179",
    whatsappDisplay: "+1 226-724-4179",
    greeting: "Jai Jinendra",
    // Shown very small below the hero photo, in the UI language; wraps at "|" on narrow screens.
    invocations: {
      en: "Shree Parshwanathay Namah | Shree Anantnathay Namah | Shree Ambe Matay Namah | Shree Ganeshay Namah",
      gu: "શ્રી પાર્શ્વનાથાય નમઃ | શ્રી અનંતનાથાય નમઃ | શ્રી અંબે માતાય નમઃ | શ્રીગણેશાય નમઃ",
      te: "శ్రీ పార్శ్వనాథయ నమః | శ్రీ అనంతనాథయ నమః | శ్రీ అంబే మాతయ నమః | శ్రీ గణేశయ నమః",
    },
  },
  event: {
    // Thursday, 1 April 2027, 9:00 AM – 2:00 PM America/New_York
    startISO: "2027-04-01T09:00:00-04:00",
    endISO: "2027-04-01T14:00:00-04:00",
    // Date/time labels are generated per UI language in app.js from startISO.
    muhurat: "10:09", // shown as "Muhurat: 10:09 AM" (localized in app.js)
    venueAddress: "Royal Albert's Palace, 1050 King Georges Post Road, Fords, NJ 08863, USA", // shown in closing + calendar LOCATION
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Royal+Albert%27s+Palace+1050+King+Georges+Post+Road+Fords+NJ+08863+USA",
  },
  music: {
    src: "assets/music.mp3",
    startAtSeconds: 21, // playback starts (and loops back to) 0:21
  },
};
