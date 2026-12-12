/* ==========================================================
   GOOGLE SHEET BACKEND for RSVP, wishes and song requests.
   Paste this into Extensions > Apps Script of your Google Sheet,
   then Deploy > New deployment > Web app (see README step 5).
   ========================================================== */

var NOTIFY_EMAIL = "";   // optional: your email, to get a mail for every RSVP. Leave "" for none.

// Which columns each sheet tab gets
var TABS = {
  RSVP:   ["Time", "Name", "Attending", "Guests", "Message"],
  Wishes: ["Time", "Name", "Wish"],
  Songs:  ["Time", "Name", "Song"]
};

// Website sends a new RSVP / wish / song here
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var columns = TABS[data.type];
  if (!columns) return reply({ ok: false });

  var row = [new Date(), clean(data.name)];
  if (data.type === "RSVP") row.push(clean(data.attending), clean(data.guests), clean(data.message));
  else row.push(clean(data.text));

  getTab(data.type).appendRow(row);

  if (NOTIFY_EMAIL && data.type === "RSVP") {
    MailApp.sendEmail(NOTIFY_EMAIL, "New RSVP: " + row[1], row.join("\n"));
  }
  return reply({ ok: true });
}

// Website reads wishes or songs from here (RSVPs stay private)
function doGet(e) {
  var tab = e.parameter.tab;
  if (tab !== "Wishes" && tab !== "Songs") return reply({ rows: [] });

  var values = getTab(tab).getDataRange().getValues().slice(1);   // skip header row
  var rows = values
    .filter(function (r) { return r[1] && r[2]; })
    .map(function (r) { return [String(r[1]), String(r[2])]; })
    .reverse()                                                     // newest first
    .slice(0, 50);
  return reply({ rows: rows });
}

// ---------- helpers ----------
function getTab(name) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(TABS[name]);
  }
  return sheet;
}

function clean(value) {
  return String(value || "").slice(0, 400);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
