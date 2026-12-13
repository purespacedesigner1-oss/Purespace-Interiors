/**
 * Google Apps Script Web App for PureSpace Interiors Consultation Form.
 *
 * Receives POST JSON payloads from the static website and appends a row to
 * the "Consultations" sheet (creating it with headers if needed).
 */

const SHEET_NAME = 'Consultations';
const HEADERS = [
  'Timestamp',
  'Full Name',
  'Phone',
  'Email',
  'Space Type',
  'Project Details'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.fullName || '',
      data.phone || '',
      data.email || '',
      data.spaceType || '',
      data.projectDetails || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
