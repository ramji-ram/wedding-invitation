# Wedding Invitation Website

A one-page wedding invitation that works on phones and computers, hosted free on GitHub Pages.

**Live link:** https://ramji-ram.github.io/wedding-invitation/

---

## 1. What is in this repo

```
wedding-invitation/
├── index.html                 the page layout (sections, headings, forms)
├── config.js                  ★ ALL YOUR DETAILS - names, dates, events, photos, colours
├── assets/
│   ├── css/style.css          how everything looks
│   └── js/main.js             makes it work (countdown, gallery, forms...)
├── images/
│   ├── README.md              list of photo names to upload
│   ├── hero.jpg               (you add)  first-screen photo
│   ├── groom.jpg / bride.jpg  (you add)  round photos
│   ├── preview.jpg            (you add)  WhatsApp share preview
│   └── gallery/photo1.jpg ... (you add)  gallery photos
├── music/song.mp3             (optional, you add)
└── google-apps-script/Code.gs  backend for wishes + songs (runs in Google, not here)
```

You only need to touch **config.js**, the **images** folder, and (once) the top of **index.html**.

## 2. What the site does

- Blush-pink cover with a cream envelope and a gold wax seal. Tapping the seal breaks it, lifts the flap, slides the invitation card out, starts the music and drops petals
- Full-photo first screen with the couple's initials, names in script and the date
- "You Are Invited" section with both families' names
- Maroon countdown band with a gold heart guests scratch with a finger to reveal the date
- Gold "NR" monogram crest (set in config.js) on the cover, the letter, the seal, the first screen and the footer
- The Couple, and an Our Story timeline you can grow, shrink or hide (story: [] in config.js)
- Events cards (icon, name, date, time) with one **Add to calendar** button each
- Venue section with the hall's name, address, a short note, an **Open in Google Maps** button and soft layered hills
- Photo gallery that shows however many photos you list in config.js (missing files are skipped)
- Full-screen photo viewer you can swipe on a phone
- Wishes wall and DJ song requests, both saved to your own Google Sheet
- Call and WhatsApp buttons for family contacts, and a Share button (uses the phone's share menu)
- Colours: maroon, gold, ivory and blush (all changeable in config.js)
- Respects phones set to "reduce motion"

No frameworks and no build step: plain HTML, CSS and JavaScript.

## 3. Change your details (config.js)

1. Open the repo on GitHub and click **config.js**.
2. Click the **pencil icon** (Edit this file).
3. Change only the text inside the quotes. Keep the commas and brackets.
4. Click **Commit changes...** then **Commit changes**.
5. Wait about one minute, then refresh the live link.

Common mistakes:
- A missing comma at the end of a line, or a missing quote. If the page goes blank after an edit, that is usually why. Check the last thing you changed.
- Dates must look like `2027-02-14` and times like `18:30`.

To add another event, copy one whole `{ ... },` block inside `events: [ ]` and change it. Same for `story`.

## 4. Add your photos

Photo names are listed in `images/README.md`.

1. In the repo, click the **images** folder.
2. Click **Add file → Upload files**, drag in `hero.jpg`, `groom.jpg`, `bride.jpg`, `preview.jpg`, and commit.
3. For gallery photos, open **images → gallery**, then **Add file → Upload files**, drag in `photo1.jpg` ... `photo6.jpg`, and commit.
4. Names must match exactly, including lowercase `.jpg`.

Keep photos under ~400 KB each (use squoosh.app) so the site is quick on mobile data.

## 5. Turn on wishes and songs (one time, about 10 minutes)

The website itself cannot store anything, so it sends messages to a Google Sheet that you own.

1. Go to sheets.google.com and create a blank sheet, e.g. "Wedding guests".
2. In the sheet: **Extensions → Apps Script**.
3. Delete what is there, then paste everything from `google-apps-script/Code.gs` in this repo. Click **Save**.
   - Optional: put your email in `NOTIFY_EMAIL` to get an email for every wish or song request.
4. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access** and allow it (Google shows a warning because it is your own unverified script; click **Advanced → Go to ... (unsafe)**. It's your script, so this is expected).
6. Copy the **Web app URL** (it ends with `/exec`).
7. Paste it into `config.js` as `backendUrl: "https://script.google.com/macros/s/.../exec",` and commit.

The sheet will create two tabs by itself: **Wishes** and **Songs** (both shown on the site).
To hide a wish, just delete its row in the sheet.

If you change Code.gs later: **Deploy → Manage deployments → pencil → Version: New version → Deploy** (the URL stays the same).

## 6. Music (optional)

Pick one in `config.js`:
- **Your own mp3:** open the `music` folder, upload `song.mp3`, then set `file: "music/song.mp3"`.
- **YouTube:** set `youtubeId` to the code after `v=` in the video link (e.g. `https://www.youtube.com/watch?v=abc123XYZ` → `"abc123XYZ"`). A small player appears in the corner.

Music starts when the guest taps the seal (phones block music before a tap).

## 7. WhatsApp preview card

When you share the link, WhatsApp shows a title, text and picture taken from the top of **index.html** (the lines marked `EDIT`). Change the names and date there and upload `images/preview.jpg`.
WhatsApp caches previews, so changes can take a while to show for a link that was already shared.

## 8. How this was set up (for your notes)

1. Created a **public** repo named `wedding-invitation` on GitHub.
2. Added each file through GitHub's web editor (**Add file → Create new file**; typing `assets/css/style.css` as the name creates the folders automatically).
3. Turned on hosting: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. GitHub publishes the site at `https://<username>.github.io/<repo-name>/`. Every commit to `main` updates the live site in about a minute. You can watch it under the **Actions** tab ("pages build and deployment").

Optional: if you name a repo exactly `<username>.github.io`, it becomes `https://<username>.github.io/` with no repo name in the link. You can only have one of those per account.

## 9. Try changes on your computer first (optional)

Download the repo (**Code → Download ZIP**), unzip it, and double-click `index.html`. Everything works except the wish and song forms, which need the live site or a local server (`python -m http.server` in the folder, then open http://localhost:8000).
