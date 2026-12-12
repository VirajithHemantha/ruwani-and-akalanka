// Single source of truth for this wedding. The invitation and /admin both read from here.

export const INVITATION = {
  couple: {
    bride: "රුවනි",
    groom: "අකලංක",
    brideFull: "රුවනි නවෝද්‍යා",
    groomFull: "අකලංක රන්දිම",
    // Used in the English WhatsApp message generated on /admin.
    brideEnglish: "Ruwani",
    groomEnglish: "Akalanka",
  },
  family: {
    brideFather: "එන්.ඊ.එම්. ගාමිණී ඒකනායක මහතා සහ",
    brideMother: "එච්.ආර්. යමුනා ප්‍රියන්ති කුමාරි මහත්මියගේ ආදරණීය දියණිය",
    groomFather: "එච්.ආර්. සමන් ආනන්ද හේරත් මහතා සහ",
    groomMother: "ඩබ්.එම්. ඉන්ද්‍රා කුමාරි මහත්මියගේ ආදරණීය පුත්",
  },
  date: {
    displayNumeric: "27 . 01 . 2027",
    displayLong: "වර්ෂ 2027 ක් වූ ජනවාරි මස 27 වන බදාදා දින",
    countdownTarget: "2027-01-27T10:42:00+05:30",
    countdownCaption: "2027 ජනවාරි 27 බදාදා",
  },
  time: {
    start: "පෙ.ව. 9:00",
    end: "ප.ව. 4:30",
    poruwa: "පෙ.ව. 10:42",
  },
  venue: {
    nameSinhala: "ග්‍රෑන්ඩ් රෝයල් පින්නලන්ද",
    addressSinhala: "පින්නවල, රඹුක්කන.",
    mapQuery: "Hotel Pinnalanda, Rambukkana 71100",
    googleMapsLink: "https://maps.app.goo.gl/sepy6oKMERz4SBts5?g_st=ic",
  },
  rsvpPhone: {
    display: "077 021 9337",
    international: "94770219337",
  },
} as const;

// Paste the Apps Script web app URL (ends in /exec) between the quotes.
// VITE_GOOGLE_SCRIPT_URL, if set on the host, takes priority.
const SCRIPT_URL = "";

export const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || SCRIPT_URL;
