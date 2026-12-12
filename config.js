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
  monogram: "NR",                 // two letters in the gold crest (cover, letter, seal, first screen, footer)

  /* ---------- "You Are Invited" section ---------- */
  families: {
    groomSide: "Ravi & Lakshmi",                     // shown as "RAVI & LAKSHMI  FAMILY"
    brideSide: "Suresh & Anitha"
  },
  inviteLine: "As two families become one,",
  inviteText: "joyfully invite you and your family to celebrate this beautiful new beginning. Come shower your love and blessings, share in the laughter, and be part of the moments we will cherish forever.",
  hashtag: "#ArjunWedsMeera",

  /* ---------- Main date (used by the countdown + scratch heart) ---------- */
  timezone: "+05:30",                    // India = +05:30, UK winter = +00:00
  weddingDate: "2027-02-14",
  weddingTime: "09:00",
  countdownTitle: "Until the Muhurtham",
  city: "Chennai",

  /* ---------- Photos ---------- */
  heroPhoto: "images/hero.jpg",          // big photo on the first screen

  // Gallery: list as many photos as you like - the layout adjusts to the number.
  // Add a photo: upload it to images/gallery and add its line here. Remove: delete the line.
  gallery: [
    "images/gallery/photo1.jpg",
    "images/gallery/photo2.jpg",
    "images/gallery/photo3.jpg",
    "images/gallery/photo4.jpg",
    "images/gallery/photo5.jpg",
    "images/gallery/photo6.jpg"
  ],

  /* ---------- Our story ----------
     Add a year:    copy one { year: ..., title: ..., text: ... }, line and change it.
     Remove a year: delete its line.
     Hide the whole section: change it to   story: [],   */
  story: [
    { year: "2019", title: "First hello",  text: "We met at a friend's birthday and talked until the cake was gone." },
    { year: "2023", title: "The question", text: "A sunset at the beach, a ring, and a very happy yes." },
    { year: "2027", title: "Forever",      text: "Now we want you there as we make it official." }
  ],

  /* ---------- Events (add or remove blocks) ---------- */
  events: [
    {
      icon: "✦",                         // any single symbol, shown in gold: ✦ ☀ ❀ ♥ ☾
      title: "Reception",
      date: "2027-02-13",
      start: "18:30",
      end: ""                            // leave "" to show "6:30 PM onwards"
    },
    {
      icon: "☀",
      title: "Muhurtham",
      date: "2027-02-14",
      start: "09:00",
      end: "10:30"
    }
  ],

  /* ---------- Venue ---------- */
  venue: {
    tagline: "T. Nagar · Chennai",       // small line under "The Venue"
    name: "Sri Lakshmi Mahal",
    address: [                           // one line per entry
      "12 Temple Road,",
      "T. Nagar, Chennai,",
      "Tamil Nadu 600017"
    ],
    note: "A short walk from Pondy Bazaar, with parking inside the hall.",
    mapLink: ""                          // paste a Google Maps share link, or leave "" to search by name + address
  },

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
    primary: "#8a4448",                  // maroon - titles, buttons
    primaryDark: "#5c2e31",              // deep maroon - footer, overlays
    accent: "#c19a3f",                   // gold - labels, seal, lines
    accentLight: "#e6c987",              // light gold - countdown numbers
    background: "#fdf8f2",               // ivory page background
    soft: "#f9ece3",                     // blush section background
    cover: "#f1d3d6",                    // pink behind the envelope
    text: "#432c28"                      // body text
  }
};
