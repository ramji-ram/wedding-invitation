/* ==========================================================
   WEDDING SETTINGS  -  this is the only file you need to edit
   ----------------------------------------------------------
   - Change the text between the quotes "like this".
   - Keep the commas at the end of each line.
   - Photo paths point to files inside the "images" folder.
     If a photo is missing, the site shows a soft colour instead.
   - Dates use the format YYYY-MM-DD and times use 24-hour HH:MM.
   ========================================================== */

var WEDDING = {

  /* ---------- The couple ---------- */
  groom: {
    name: "Arjun",                                   // short name used in titles
    fullName: "Arjun Kumar",
    parents: "Son of Mr. Ravi Kumar & Mrs. Lakshmi Ravi",
    photo: "images/groom.jpg"
  },
  bride: {
    name: "Meera",
    fullName: "Meera Krishnan",
    parents: "Daughter of Mr. Suresh Krishnan & Mrs. Anitha Suresh",
    photo: "images/bride.jpg"
  },
  showBrideFirst: false,          // true = "Meera & Arjun", false = "Arjun & Meera"

  hashtag: "#ArjunWedsMeera",
  welcomeLine: "Together with our families",
  inviteText: "We joyfully invite you to celebrate our wedding and bless us as we begin our new life together.",

  /* ---------- Main date (used by the countdown) ---------- */
  timezone: "+05:30",                    // India = +05:30, UK winter = +00:00
  weddingDate: "2027-02-14",
  weddingTime: "09:00",
  city: "Chennai",

  /* ---------- Photos ---------- */
  heroPhoto: "images/hero.jpg",          // big photo on the first screen

  gallery: [
    "images/gallery/photo1.jpg",
    "images/gallery/photo2.jpg",
    "images/gallery/photo3.jpg",
    "images/gallery/photo4.jpg",
    "images/gallery/photo5.jpg",
    "images/gallery/photo6.jpg"
  ],

  /* ---------- Our story (add or remove blocks) ---------- */
  story: [
    { year: "2019", title: "First hello",  text: "We met at a friend's birthday and talked until the cake was gone." },
    { year: "2023", title: "The question", text: "A sunset at the beach, a ring, and a very happy yes." },
    { year: "2027", title: "Forever",      text: "Now we want you there as we make it official." }
  ],

  /* ---------- Events (add or remove blocks) ---------- */
  events: [
    {
      icon: "🌸",
      title: "Reception",
      date: "2027-02-13",
      start: "18:30",
      end: "22:00",
      venue: "Sri Lakshmi Mahal",
      address: "12 Temple Road, T. Nagar, Chennai 600017",
      mapLink: "",                       // paste a Google Maps share link, or leave "" to search the address
      dressCode: "Pastels"
    },
    {
      icon: "🔥",
      title: "Muhurtham",
      date: "2027-02-14",
      start: "09:00",
      end: "10:30",
      venue: "Sri Lakshmi Mahal",
      address: "12 Temple Road, T. Nagar, Chennai 600017",
      mapLink: "",
      dressCode: "Traditional"
    }
  ],

  /* ---------- Music (pick one, leave the other "") ---------- */
  music: {
    file: "",                            // e.g. "music/song.mp3" (upload the mp3 into the "music" folder)
    youtubeId: ""                        // e.g. the part after v= in a YouTube link
  },

  /* ---------- Guest messages (optional, see README step 5) ---------- */
  backendUrl: "",                        // Google Apps Script web app URL. Empty = forms show "coming soon"

  /* ---------- Extra links ---------- */
  albumLink: "",                         // Google Photos shared album where guests can add photos
  contacts: [
    { name: "Ravi (Groom's side)",   phone: "+919800000001" },
    { name: "Suresh (Bride's side)", phone: "+919800000002" }
  ],

  /* ---------- Colours ---------- */
  colors: {
    primary: "#1f4e46",                  // main colour (emerald)
    primaryDark: "#143530",
    accent: "#c8a24a",                   // gold
    background: "#fbf7f0",               // ivory
    soft: "#f1e9dc",                     // light section background
    text: "#2f2a26"
  },

  footerNote: "With love, the Kumar & Krishnan families"
};
