/* ==========================================================
   MAIN SCRIPT - reads WEDDING (from config.js) and builds the page.
   You normally don't need to edit this file.
   ========================================================== */
const C = WEDDING;
const $ = (selector) => document.querySelector(selector);

// Small helper: make an element with a class and some text
function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

// Image that quietly turns into a soft colour block if the file is missing
function photo(src, className) {
  const img = make("img", className);
  img.src = src;
  img.alt = "";
  img.loading = "lazy";
  img.onerror = () => img.replaceWith(make("div", "no-photo " + (className || "")));
  return img;
}

/* ---------- Dates ---------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function toDate(date, time) {                       // "2027-02-14", "09:00" -> real Date
  return new Date(date + "T" + time + ":00" + C.timezone);
}
function niceDate(date) {                           // -> "Sunday, 14 February 2027"
  const d = new Date(date + "T00:00:00Z");
  return DAYS[d.getUTCDay()] + ", " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear();
}
function niceTime(time) {                           // "18:30" -> "6:30 PM"
  let [h, m] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + ":" + String(m).padStart(2, "0") + " " + ampm;
}
function calStamp(d) {                              // Date -> 20270214T033000Z
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

/* ---------- 1. Colours and simple text ---------- */
const root = document.documentElement.style;
root.setProperty("--primary", C.colors.primary);
root.setProperty("--primary-dark", C.colors.primaryDark);
root.setProperty("--accent", C.colors.accent);
root.setProperty("--bg", C.colors.background);
root.setProperty("--soft", C.colors.soft);
root.setProperty("--text", C.colors.text);

const first = C.showBrideFirst ? C.bride : C.groom;
const second = C.showBrideFirst ? C.groom : C.bride;
const fillText = {
  names: first.name + " & " + second.name,
  initials: first.name[0] + " & " + second.name[0],
  longDate: niceDate(C.weddingDate),
  welcomeLine: C.welcomeLine,
  inviteText: C.inviteText,
  city: C.city,
  hashtag: C.hashtag,
  footerNote: C.footerNote
};
document.querySelectorAll("[data-fill]").forEach((el) => {
  el.textContent = fillText[el.dataset.fill] || "";
});
document.title = fillText.names + " - Wedding Invitation";

// Hero photo: only used if the file really exists
const heroImg = new Image();
heroImg.onload = () => { $("#hero-bg").style.backgroundImage = "url('" + C.heroPhoto + "')"; };
heroImg.src = C.heroPhoto;

/* ---------- 2. The couple ---------- */
function personCard(p) {
  const card = make("div", "person");
  card.append(photo(p.photo), make("h3", "", p.fullName), make("p", "", p.parents));
  return card;
}
$("#couple").append(personCard(first), make("div", "amp", "&"), personCard(second));

/* ---------- 3. Our story ---------- */
C.story.forEach((s) => {
  const item = make("div", "moment");
  item.append(make("p", "year", s.year), make("h3", "", s.title), make("p", "", s.text));
  $("#timeline").append(item);
});

/* ---------- 4. Events with calendar + map buttons ---------- */
function googleCalendarLink(ev) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title + " - " + fillText.names,
    dates: calStamp(toDate(ev.date, ev.start)) + "/" + calStamp(toDate(ev.date, ev.end)),
    location: ev.venue + ", " + ev.address
  });
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

function downloadIcs(ev) {                          // works with iPhone / Outlook calendars
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding//invite//EN", "BEGIN:VEVENT",
    "UID:" + ev.date + ev.start + "@wedding",
    "DTSTAMP:" + calStamp(new Date()),
    "DTSTART:" + calStamp(toDate(ev.date, ev.start)),
    "DTEND:" + calStamp(toDate(ev.date, ev.end)),
    "SUMMARY:" + ev.title + " - " + fillText.names,
    "LOCATION:" + (ev.venue + ", " + ev.address).replace(/,/g, "\\,"),
    "END:VEVENT", "END:VCALENDAR"
  ];
  const file = new Blob([lines.join("\r\n")], { type: "text/calendar" });
  const link = make("a");
  link.href = URL.createObjectURL(file);
  link.download = ev.title + ".ics";
  link.click();
}

function mapLink(ev) {
  return ev.mapLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ev.venue + ", " + ev.address);
}

const now = Date.now();
let nextMarked = false;
C.events.forEach((ev) => {
  const card = make("div", "card event");
  const start = toDate(ev.date, ev.start).getTime();
  const end = toDate(ev.date, ev.end).getTime();

  if (now >= start && now <= end) card.append(make("span", "badge", "Happening now"));
  else if (now < start && !nextMarked) { card.append(make("span", "badge", "Up next")); nextMarked = true; }

  card.append(
    make("div", "icon", ev.icon),
    make("h3", "", ev.title),
    make("p", "when", niceDate(ev.date) + " · " + niceTime(ev.start) + " - " + niceTime(ev.end)),
    make("p", "where", ev.venue + ", " + ev.address)
  );
  if (ev.dressCode) card.append(make("p", "dress", "Dress code: " + ev.dressCode));

  const actions = make("div", "actions");
  const gcal = make("a", "btn btn-small", "Google Calendar");
  gcal.href = googleCalendarLink(ev);
  gcal.target = "_blank";
  const ics = make("button", "btn btn-small btn-outline", "Apple / Outlook");
  ics.type = "button";
  ics.onclick = () => downloadIcs(ev);
  const map = make("a", "btn btn-small btn-outline", "Directions");
  map.href = mapLink(ev);
  map.target = "_blank";
  actions.append(gcal, ics, map);
  card.append(actions);

  $("#event-list").append(card);
});

/* ---------- 5. Countdown ---------- */
const target = toDate(C.weddingDate, C.weddingTime).getTime();
function tick() {
  let diff = target - Date.now();
  if (diff <= 0) {
    $("#countdown").innerHTML = '<div class="done">Just Married! 💍</div>';
    clearInterval(timer);
    return;
  }
  const days = Math.floor(diff / 86400000); diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
  const mins = Math.floor(diff / 60000); diff -= mins * 60000;
  const secs = Math.floor(diff / 1000);
  $("#cd-days").textContent = days;
  $("#cd-hours").textContent = String(hours).padStart(2, "0");
  $("#cd-mins").textContent = String(mins).padStart(2, "0");
  $("#cd-secs").textContent = String(secs).padStart(2, "0");
}
const timer = setInterval(tick, 1000);
tick();

/* ---------- 6. Gallery + swipeable photo viewer ---------- */
let current = 0;
const box = $("#lightbox");
const boxImg = box.querySelector("img");

function showPhoto(i) {
  current = (i + C.gallery.length) % C.gallery.length;
  boxImg.src = C.gallery[current];
  box.hidden = false;
}
C.gallery.forEach((src, i) => {
  const img = photo(src);
  img.onclick = () => showPhoto(i);
  $("#gallery-grid").append(img);
});
box.querySelector(".lb-close").onclick = () => { box.hidden = true; };
box.querySelector(".lb-prev").onclick = () => showPhoto(current - 1);
box.querySelector(".lb-next").onclick = () => showPhoto(current + 1);
document.addEventListener("keydown", (e) => {
  if (box.hidden) return;
  if (e.key === "Escape") box.hidden = true;
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});
let touchX = 0;
box.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; });
box.addEventListener("touchend", (e) => {
  const moved = e.changedTouches[0].clientX - touchX;
  if (Math.abs(moved) > 50) showPhoto(current + (moved < 0 ? 1 : -1));
});

if (C.albumLink) {
  $("#album-link").href = C.albumLink;
  $("#album-wrap").hidden = false;
}

/* ---------- 7. Fade sections in while scrolling ---------- */
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); watcher.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => watcher.observe(el));

/* ---------- 8. Music ---------- */
const musicBtn = $("#music-btn");
const holder = $("#music-holder");
let audio = null;
let playing = false;

function playMusic() {
  if (C.music.file) {
    if (!audio) { audio = new Audio(C.music.file); audio.loop = true; }
    audio.play().catch(() => {});
  } else if (C.music.youtubeId) {
    const id = C.music.youtubeId;
    holder.innerHTML = '<iframe width="200" height="113" allow="autoplay" src="https://www.youtube.com/embed/' +
      id + "?autoplay=1&loop=1&playlist=" + id + '"></iframe>';
  } else {
    return;
  }
  playing = true;
  musicBtn.className = "music-btn playing";
}
function pauseMusic() {
  if (audio) audio.pause();
  holder.innerHTML = "";
  playing = false;
  musicBtn.className = "music-btn paused";
}
if (C.music.file || C.music.youtubeId) {
  musicBtn.hidden = false;
  musicBtn.onclick = () => (playing ? pauseMusic() : playMusic());
}

/* ---------- 9. Opening the envelope + petal shower ---------- */
function petalShower() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colours = ["#e8a3a8", "#f3c7c9", "#d98a90", C.colors.accent];
  for (let i = 0; i < 40; i++) {
    const p = make("span", "petal");
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colours[i % colours.length];
    p.style.animationDuration = 3 + Math.random() * 3 + "s";
    p.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.append(p);
    setTimeout(() => p.remove(), 8000);
  }
}
$("#seal").onclick = () => {
  const cover = $("#cover");
  cover.classList.add("open");
  document.body.classList.remove("locked");
  playMusic();                     // browsers only allow music after a tap, so it starts here
  petalShower();
  setTimeout(() => cover.classList.add("gone"), 1200);
};

/* ---------- 10. RSVP, wishes and songs (Google Sheet backend) ---------- */
function send(type, data) {
  return fetch(C.backendUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },   // plain text avoids browser CORS checks
    body: JSON.stringify(Object.assign({ type: type }, data))
  }).then((r) => r.json());
}

function setupForm(formId, type, thanks, afterSend) {
  const form = $(formId);
  const status = form.querySelector(".status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!C.backendUrl) { status.textContent = "Messages open soon - please check back."; return; }
    const data = Object.fromEntries(new FormData(form));
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending...";
    send(type, data)
      .then((res) => {
        if (!res.ok) throw new Error();
        status.textContent = thanks;
        if (afterSend) afterSend(data);
        form.reset();
      })
      .catch(() => { status.textContent = "Could not send - please try again."; })
      .finally(() => { button.disabled = false; });
  });
}

function wishCard(name, text) {
  const card = make("div", "wish");
  card.append(make("p", "", "“" + text + "”"), make("p", "who", "- " + name));
  return card;
}
function songChip(name, text) {
  const chip = make("span", "song");
  chip.append(make("b", "", text), document.createTextNode(" · " + name));
  return chip;
}

function loadList(tab, boxId, builder, emptyText) {
  const list = $(boxId);
  if (!C.backendUrl) { list.append(make("p", "empty", emptyText)); return; }
  fetch(C.backendUrl + "?tab=" + tab)
    .then((r) => r.json())
    .then((res) => {
      if (!res.rows || !res.rows.length) { list.append(make("p", "empty", emptyText)); return; }
      res.rows.forEach((row) => list.append(builder(row[0], row[1])));
    })
    .catch(() => list.append(make("p", "empty", "Could not load right now.")));
}

setupForm("#rsvp-form", "RSVP", "Thank you! We have your RSVP. 💛");
setupForm("#wish-form", "Wishes", "Thank you for your blessing!", (d) => {
  $("#wish-wall").prepend(wishCard(d.name, d.text));
});
setupForm("#song-form", "Songs", "Added! The DJ has your request. 🎶", (d) => {
  $("#song-list").prepend(songChip(d.name, d.text));
});
loadList("Wishes", "#wish-wall", wishCard, "Be the first to leave a wish!");
loadList("Songs", "#song-list", songChip, "No requests yet - add the first one!");

/* ---------- 11. Contacts + share ---------- */
C.contacts.forEach((c) => {
  const digits = c.phone.replace(/[^0-9]/g, "");
  const row = make("div", "card contact");
  const buttons = make("div");
  const call = make("a", "btn btn-small btn-outline", "Call");
  call.href = "tel:" + c.phone;
  const chat = make("a", "btn btn-small", "WhatsApp");
  chat.href = "https://wa.me/" + digits;
  chat.target = "_blank";
  buttons.append(call, chat);
  row.append(make("span", "", c.name), buttons);
  $("#contacts").append(row);
});

$("#share-btn").onclick = () => {
  const text = "You're invited to " + fillText.names + "'s wedding! 💍";
  if (navigator.share) {
    navigator.share({ title: document.title, text: text, url: location.href }).catch(() => {});
  } else {
    window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + location.href), "_blank");
  }
};
