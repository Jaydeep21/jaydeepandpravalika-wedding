// ============================================================
//  EDIT ME — all wedding details live here.
//  Change names / date / venue / WhatsApp numbers in this file
//  only; the rest of the site updates automatically.
// ============================================================
window.WEDDING_CONFIG = {
  bride: {
    firstName: "Pravalika",
    fullName: "Pravalika Udaikumar Domal",
    parents: "Vanita Udaikumar Domal & Udaikumar Vijaykumar Domal",
    family: "Domal",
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
    whatsapp: "12267244179",
    whatsappDisplay: "+1 226-724-4179",
    greeting: "Jai Jinendra",
    // Shown very small, one line, below the hero photo, in the UI language.
    invocations: {
      en: "Shree Parshwanathaya Namah | Shree Anant Nathaya Namah | Shree Amba Mataya Namah | Shree Ganeshaya Namah",
      gu: "શ્રી પાર્શ્વનાથાય નમઃ | શ્રી અનંત નાથાય નમઃ | શ્રી અંબા માતાય નમઃ | શ્રી ગણેશાય નમઃ",
      te: "శ్రీ పార్శ్వనాథాయ నమః | శ్రీ అనంత నాథాయ నమః | శ్రీ అంబా మాతాయ నమః | శ్రీ గణేశాయ నమః",
    },
  },
  event: {
    // Thursday, 1 April 2027, 9:00 AM – 2:00 PM America/New_York
    startISO: "2027-04-01T09:00:00-04:00",
    endISO: "2027-04-01T14:00:00-04:00",
    // Date/time labels are generated per UI language in app.js from startISO.
    venue: "Deewan Banquet",
    venueCity: "Piscataway, New Jersey",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Deewan+Banquet+Piscataway+NJ",
  },
  music: {
    src: "assets/music.mp3",
    startAtSeconds: 21, // playback starts (and loops back to) 0:21
  },
};
