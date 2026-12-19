/**
 * Graspello website enquiry handler (Google Apps Script web app).
 *
 * Every enquiry from graspello.com is:
 *   1. appended as a row to the "Enquiries" tab of the Google Sheet this script is bound to, and
 *   2. emailed to ALERT_EMAIL (reply goes straight to the customer).
 *
 * Setup: open the Google Sheet > Extensions > Apps Script, paste this file, Save,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Copy the /exec URL into ENQUIRY_ENDPOINT in index.html.
 * After editing this script, use Deploy > Manage deployments > Edit > Version: New version,
 * so the URL stays the same.
 */
const ALERT_EMAIL = 'pradyumn@graspello.com';
const SHEET_NAME = 'Enquiries';
const HEADERS = ['Received (IST)', 'Name', 'Company', 'Email', 'Phone', 'Enquiry type', 'Message', 'Page', 'Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d._honey) return json_({ ok: true }); // spam bot filled the hidden field
    if (!d.name || !d.email || !d.message) return json_({ ok: false, error: 'missing fields' });

    const clean = v => String(v || '').slice(0, 5000).replace(/^[=+\-@]/, "'$&"); // block sheet formulas
    const when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    const row = [when, d.name, d.company, d.email, d.phone, d.etype, d.message, d.page, 'New'].map(clean);
    row[0] = when;

    lock.waitLock(10000);
    sheet_().appendRow(row);
    lock.releaseLock();

    const subject = 'Website enquiry: ' + (d.etype || 'General') + ' - ' + (d.company || d.name);
    const body = HEADERS.slice(0, 8).map((h, i) => h + ': ' + (row[i] || '-')).join('\n');
    MailApp.sendEmail({ to: ALERT_EMAIL, replyTo: String(d.email), subject: subject, body: body, name: 'graspello.com' });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'graspello enquiry handler' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor (select "setup" > Run) to create the tab and grant permissions. */
function setup() {
  sheet_();
  MailApp.getRemainingDailyQuota();
}
