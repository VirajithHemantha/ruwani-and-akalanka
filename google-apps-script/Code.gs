/**
 * RSVP + Wishes receiver for the wedding of Akalanka & Ruwani.
 *
 * Creates two sheets automatically, each with its own headers:
 *   RSVP   - one row for every reply
 *   Wishes - one row for every reply that includes a wish
 *
 * Setup:
 *   1. Open the spreadsheet > Extensions > Apps Script, and paste this whole file.
 *   2. Choose "setup" in the toolbar, click Run, and allow access. Both sheets appear.
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *   4. Copy the URL ending in /exec into GOOGLE_SCRIPT_URL in src/config.ts.
 */

const SPREADSHEET_ID = '1poNa982ozvLGNb73vmM2pQQIycxKDebS8AGEMFoWKC8';
const TIME_ZONE = 'Asia/Colombo';
const MAX_GUESTS = 10;

const RSVP_SHEET = {
  name: 'RSVP',
  headers: ['Timestamp', 'Name', 'Attending', 'Guest Count', 'Invited As'],
  widths: [160, 220, 120, 110, 260],
};

const WISHES_SHEET = {
  name: 'Wishes',
  headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
  widths: [160, 220, 460, 260],
};

// Run this once from the editor to create both sheets right away.
function setup() {
  getSheet_(RSVP_SHEET);
  getSheet_(WISHES_SHEET);
}

// Opening the /exec URL in a browser shows this, which confirms the deployment works.
function doGet() {
  setup();
  return json_({ ok: true, message: 'RSVP endpoint is running' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const p = (e && e.parameter) || {};
    const name = clean_(p.name, 120);
    const wish = clean_(p.message, 2000);
    const invitedAs = clean_(p.invitedAs, 160);
    const guests = Math.min(MAX_GUESTS, Math.max(0, Math.floor(Number(p.guests) || 0)));

    if (!name) return json_({ ok: false, error: 'Name is required' });

    const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');

    getSheet_(RSVP_SHEET).appendRow([timestamp, name, guests > 0 ? 'Yes' : 'No', guests, invitedAs]);

    if (wish) {
      getSheet_(WISHES_SHEET).appendRow([timestamp, name, wish, invitedAs]);
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Returns the sheet, creating it and its header row when missing.
function getSheet_(config) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(config.name) || spreadsheet.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet.getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#b98a2f')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    config.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
  }

  return sheet;
}

// Trims and limits text, and stops values like "=SUM(...)" from running as formulas.
function clean_(value, maxLength) {
  const text = String(value || '').trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
