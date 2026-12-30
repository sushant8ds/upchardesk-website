/* =====================================================================================
   Tenvura website inbox (Google Apps Script, attached to a Google Sheet)

   - Saves every form sent from tenvura.in (feedback, call-back requests, "get the demo link")
     as a new row in the "Inbox" tab, and emails you about it.
   - Gives the website ONLY the feedback that may be shown: the visitor ticked "you may show
     my feedback" AND you ticked its "Show on website" box. Mobile numbers and everything
     else stay private in this sheet.

   Set-up (once): paste this whole file into Extensions > Apps Script, save, choose "setup"
   at the top and press Run (allow it), then Deploy > New deployment > Web app,
   "Execute as: Me", "Who has access: Anyone". Send the web app address (it ends in /exec)
   to whoever looks after the website.
   After changing this file: Deploy > Manage deployments > pencil > Version: New version > Deploy.

   Adding feedback you got on WhatsApp or by phone (only with the person's OK): add a row
   yourself with Type "Feedback", their name, role, hospital, rating and words, "Yes" in
   "May show on website", and Yes (or a tick) in "Show on website".
   ===================================================================================== */

const TAB = "Inbox";
const HEAD = ["Received", "Type", "Name", "Role", "Hospital or clinic", "Place type", "Mobile", "Rating", "Message",
              "May show on website", "Show on website"];
const TYPES = ["Feedback", "Call back", "Demo link"];
const ROLES = ["Doctor", "Staff", "Hospital or clinic owner", "Other"];
const MAX_PER_10_MIN = 30;          // more forms than this from the whole internet in 10 minutes is a robot
const SHOW_AT_MOST = 24;            // newest approved feedback the website gets
const C = {};                       // column numbers (1-based) by name
HEAD.forEach((h, i) => { C[h] = i + 1; });

// The sheet this script belongs to ("setup" remembers it, in case Google doesn't say which one it is)
function book_() {
  return SpreadsheetApp.getActiveSpreadsheet() ||
         SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("sheet"));
}

function inbox_() {
  const ss = book_();
  let sh = ss.getSheetByName(TAB);
  if (!sh) sh = ss.insertSheet(TAB, 0);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight("bold").setBackground("#eef3ff");
    sh.getRange(1, C["Show on website"]).setBackground("#fff4d6")
      .setNote("Tick the box to show this feedback on tenvura.in. Untick it to take it down.");
    sh.setColumnWidth(C["Message"], 420);
  }
  return sh;
}

// Text from the internet: no control characters, a length limit, and never a formula
function clean_(v, max) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}
const plain_ = v => String(v == null ? "" : v).replace(/^'/, "").trim();

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function tooMany_() {
  const cache = CacheService.getScriptCache(), key = "count" + Math.floor(Date.now() / 600000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 1200);
  return n > MAX_PER_10_MIN;
}

// A form from the website
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: "not a form" }); }
  if (!d || typeof d !== "object") return json_({ ok: false, error: "not a form" });
  if (d.website) return json_({ ok: true });                  // a box only robots fill in
  const type = TYPES.indexOf(d.type) >= 0 ? d.type : "Feedback";
  const feedback = type === "Feedback", consent = feedback && d.consent === true;
  const rating = Math.max(0, Math.min(5, parseInt(d.rating, 10) || 0));
  const mobile = String(d.mobile == null ? "" : d.mobile).replace(/[^\d+ ]/g, "").trim().slice(0, 20);
  const row = [new Date(), type, clean_(d.name, 80), ROLES.indexOf(d.role) >= 0 ? d.role : "", clean_(d.place, 120),
               clean_(d.placeType, 40), mobile ? "'" + mobile : "", feedback && rating ? rating : "",
               clean_(d.message, 2000), feedback ? (consent ? "Yes" : "No") : "", ""];
  if (!row[2] && !mobile && !row[8]) return json_({ ok: false, error: "empty" });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ ok: false, error: "busy" });
  let at = 0;
  try {
    if (tooMany_()) return json_({ ok: false, error: "busy" });
    const sh = inbox_();
    sh.appendRow(row);
    at = sh.getLastRow();
    sh.getRange(at, C["Message"]).setWrap(true);
    // Only feedback the visitor allowed us to show gets a tick box
    if (consent) sh.getRange(at, C["Show on website"]).insertCheckboxes();
  } finally { lock.releaseLock(); }
  CacheService.getScriptCache().remove("shown");

  try {
    if (MailApp.getRemainingDailyQuota() > 2) {
      const lines = HEAD.slice(1, 10).map((h, i) => row[i + 1] === "" ? null : h + ": " + plain_(row[i + 1])).filter(Boolean);
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        "Tenvura website: " + type + " from " + (plain_(row[2]) || "a visitor"),
        lines.join("\n") +
        (consent ? "\n\nThey allowed us to show this feedback on the website. To show it, tick the \"Show on website\" box in row " + at + "." : "") +
        "\n\nAll messages: " + book_().getUrl());
    }
  } catch (err) { /* the row is saved even if the email can't go */ }
  return json_({ ok: true });
}

// The website asks for the feedback it may show
function doGet() {
  const cache = CacheService.getScriptCache(), hit = cache.get("shown");
  if (hit) return json_(JSON.parse(hit));
  const sh = inbox_(), n = sh.getLastRow() - 1, list = [];
  if (n > 0) {
    const rows = sh.getRange(2, 1, n, HEAD.length).getValues();
    for (let i = rows.length - 1; i >= 0 && list.length < SHOW_AT_MOST; i--) {      // newest first
      const r = rows[i], v = h => r[C[h] - 1];
      const shown = v("Show on website");
      const ticked = shown === true || /^(yes|y|true|ha|haan|हाँ|हां)$/i.test(String(shown).trim());
      const allowed = String(v("May show on website")).trim().toLowerCase() === "yes";
      if (String(v("Type")).trim() !== "Feedback" || !allowed || !ticked) continue;
      let text = plain_(v("Message"));
      if (!text) continue;
      if (text.length > 600) text = text.slice(0, 599) + "…";
      const when = v("Received");
      list.push({
        name: plain_(v("Name")).slice(0, 80), role: plain_(v("Role")).slice(0, 40), place: plain_(v("Hospital or clinic")).slice(0, 120),
        rating: Math.max(0, Math.min(5, Math.round(Number(v("Rating")) || 0))), text: text,
        date: when instanceof Date ? Utilities.formatDate(when, "Asia/Kolkata", "yyyy-MM-dd") : ""
      });
    }
  }
  const out = { ok: true, testimonials: list };
  try { cache.put("shown", JSON.stringify(out), 300); } catch (err) { /* too big to keep; read again next time */ }
  return json_(out);
}

// Ticking a box (or any change in the Inbox tab) shows on the website within a few minutes
function onEdit(e) {
  try {
    if (e && e.range && e.range.getSheet().getName() === TAB) CacheService.getScriptCache().remove("shown");
  } catch (err) { /* the website still catches up within 5 minutes */ }
}

// Run this once from the editor (choose "setup" at the top, press Run): it makes the Inbox tab
// and asks for permission to email you about new messages
function setup() {
  PropertiesService.getScriptProperties().setProperty("sheet", SpreadsheetApp.getActiveSpreadsheet().getId());
  inbox_();
  MailApp.getRemainingDailyQuota();
  Session.getEffectiveUser().getEmail();
}
