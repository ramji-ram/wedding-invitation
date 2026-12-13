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
    name: "Ramji",                                   // short name used in titles
    fullName: "Ramji",
    parents: "Son of Mr. Gurumoorthy & Mrs. Sumathi",
    photo: "images/gallery/groom.png"
  },
  bride: {
    name: "Nandhini",
    fullName: "Nandhini",
    parents: "Daughter of Mr. Mukundan & Mrs. Geetha",
    photo: "images/gallery/bride.jpeg"
  },
  showBrideFirst: false,          // true = "Meera & Arjun", false = "Arjun & Meera"
  monogram: "NR",                 // two letters for the gold crest, used only if monogramImage is ""
  monogramImage: "images/monogram.svg",   // your monogram artwork, shown in gold on the cover, letter, seal, first screen and footer

  /* ---------- "You Are Invited" section ---------- */
  families: {
    groomSide: "Gurumoorthy & Sumathi",                     // shown as "RAVI & LAKSHMI  FAMILY"
    brideSide: "Mukundan & Geetha"
  },
  inviteLine: "As two families become one,",
  inviteText: "joyfully invite you and your family to celebrate this beautiful new beginning. Come shower your love and blessings, share in the laughter, and be part of the moments we will cherish forever.",
  hashtag: "#RamWedsNandhu",

  /* ---------- Main date (used by the countdown + scratch heart) ---------- */
  timezone: "+05:30",                    // India = +05:30, UK winter = +00:00
  weddingDate: "2027-03-11",
  weddingTime: "07:00",
  countdownTitle: "Until the Muhurtham",
  city: "Chennai",

  /* ---------- Photos ---------- */
  heroPhoto: "images/DEV05174.JPG",          // big photo on the first screen

  // Gallery: list as many photos as you like - the layout adjusts to the number.
  // Add a photo: upload it to images/gallery and add its line here. Remove: delete the line.
  gallery: [
    "images/gallery/DEV04461.JPG",
    "images/gallery/r_ring2.png",
    "images/gallery/n_ring2.png",
    "images/gallery/photo4.jpg",
    "images/gallery/photo5.jpg",
    "images/gallery/photo6.jpg"
  ],

  /* ---------- Our story ----------
     Add a year:    copy one { year: ..., title: ..., text: ... }, line and change it.
     Remove a year: delete its line.
     Hide the whole section: change it to   story: [],   */
  story: [
    { year: "2016", title: "First hello",  text: "Met at school, with no idea we'd just found our forever" },
    { year: "2026", title: "Engaged", text: "Best friends by heart, fiancés by sunset." },
    { year: "2027", title: "Forever",      text: "Now we want you there as we make it official." }
  ],

  /* ---------- Events (add or remove blocks) ---------- */
  events: [
    {
      icon: "✦",                         // any single symbol, shown in gold: ✦ ☀ ❀ ♥ ☾
      title: "Reception",
      date: "2027-03-10",
      start: "17:00",
      end: ""                            // leave "" to show "6:30 PM onwards"
    },
    {
      icon: "☀",
      title: "Muhurtham",
      date: "2027-03-11",
      start: "06:00",
      end: "07:30"
    }
  ],

  /* ---------- Venue ---------- */
  venue: {
    tagline: "Korattur · Chennai",       // small line under "The Venue"
    name: "Kiran Palace",
    address: [                           // one line per entry
      "TNHB Colony,",
      "Korattur, Chennai,",
      "Tamil Nadu 600050"
    ],
    note: "Nearby T.3. Korattur Police Station.",
    mapLink: "https://maps.app.goo.gl/R6vbCi9Loqde1VZQA"                          // paste a Google Maps share link, or leave "" to search by name + address
  },

  /* ---------- Music (pick one, leave the other "") ---------- */
  music: {
    file: "music/anbil_avan_instrumental.mp3",                            // e.g. "music/song.mp3" (upload the mp3 into the "music" folder)
    youtubeId: ""                        // e.g. the part after v= in a YouTube link
  },

  /* ---------- Guest messages (optional, see README step 5) ---------- */
  backendUrl: "https://script.google.com/macros/s/AKfycbwBHAsPygrmqJBPeveqv3theYrXwiSYJg7HliR7nGvIEDxoqot5d74O78T5aYV3p_9R/exec",                        // Google Apps Script web app URL. Empty = forms show "coming soon"

  /* ---------- Extra links ---------- */
  albumLink: "",                         // Google Photos shared album where guests can add photos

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
