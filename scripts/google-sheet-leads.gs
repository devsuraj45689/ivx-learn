/**
 * Paste into Google Apps Script bound to a Sheet in Drive.
 * File → Project properties → Script properties → add IVX_WEBHOOK_SECRET
 * (same value as GOOGLE_SHEETS_WEBHOOK_SECRET).
 * Deploy → Web app → Execute as: Me → Who has access: Anyone
 * Put the web app URL in GOOGLE_SHEETS_WEBHOOK_URL.
 */
function doPost(e) {
  const sheet =
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads") ||
    SpreadsheetApp.getActiveSpreadsheet().insertSheet("Leads");

  const expected = PropertiesService.getScriptProperties().getProperty("IVX_WEBHOOK_SECRET");
  const data = JSON.parse(e.postData.contents);
  if (expected && data.secret !== expected) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "unauthorized" })).setMimeType(
      ContentService.MimeType.JSON,
    );
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "id",
      "createdAt",
      "status",
      "name",
      "whatsapp",
      "email",
      "course",
      "experienceLevel",
      "currentRole",
      "programmingExperience",
      "productExperience",
      "goal",
      "whyJoin",
      "preferredBatch",
      "github",
      "linkedin",
      "portfolio",
      "source",
      "referrer",
    ]);
  }

  sheet.appendRow([
    data.id || "",
    data.createdAt || "",
    data.status || "",
    data.name || "",
    data.whatsapp || "",
    data.email || "",
    data.course || "",
    data.experienceLevel || "",
    data.currentRole || "",
    data.programmingExperience || "",
    data.productExperience || "",
    data.goal || "",
    data.whyJoin || "",
    data.preferredBatch || "",
    data.github || "",
    data.linkedin || "",
    data.portfolio || "",
    data.source || "",
    data.referrer || "",
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
