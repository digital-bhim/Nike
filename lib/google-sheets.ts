import { google } from "googleapis";
import type { ValidOrder } from "./order-validation";

export type StoredOrder = ValidOrder & {
  orderId: string;
  createdAt: string;
  createdAtSerial: number;
  paymentMethod: "Cash On Delivery";
  status: "New Order";
};

let presentationReady: Promise<void> | undefined;

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Server configuration is missing ${name}.`);
  return value;
}

async function ensureSpreadsheetPresentation(sheets: ReturnType<typeof google.sheets>, spreadsheetId: string, tabName: string) {
  const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
  let sheet = spreadsheet.data.sheets?.find((item) => item.properties?.title === tabName);
  if (!sheet) {
    const created = await sheets.spreadsheets.batchUpdate({ spreadsheetId, requestBody: { requests: [{ addSheet: { properties: { title: tabName } } }] } });
    sheet = created.data.replies?.[0]?.addSheet;
  }
  const sheetId = sheet?.properties?.sheetId;
  if (sheetId === undefined || sheetId === null) throw new Error(`Unable to prepare the ${tabName} sheet tab.`);

  const headers = ["Order ID", "Date & Time", "Customer Name", "Phone Number", "Email Address", "Exact Location", "Product Name", "Quantity", "Price Per Piece", "Total Price", "Payment Method", "Order Status", "Notes"];
  await sheets.spreadsheets.values.update({ spreadsheetId, range: `'${tabName.replace(/'/g, "''")}'!A1:M1`, valueInputOption: "RAW", requestBody: { values: [headers] } });

  const widths = [150, 185, 165, 135, 210, 260, 210, 90, 135, 135, 150, 150, 220];
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        { updateSpreadsheetProperties: { properties: { locale: "en_US", timeZone: "Asia/Kathmandu" }, fields: "locale,timeZone" } },
        { updateSheetProperties: { properties: { sheetId, gridProperties: { frozenRowCount: 1 } }, fields: "gridProperties.frozenRowCount" } },
        { updateDimensionProperties: { range: { sheetId, dimension: "ROWS", startIndex: 0, endIndex: 1 }, properties: { pixelSize: 42 }, fields: "pixelSize" } },
        ...widths.map((pixelSize, index) => ({ updateDimensionProperties: { range: { sheetId, dimension: "COLUMNS" as const, startIndex: index, endIndex: index + 1 }, properties: { pixelSize }, fields: "pixelSize" } })),
        { repeatCell: { range: { sheetId, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 }, cell: { userEnteredFormat: { backgroundColorStyle: { rgbColor: { red: 0.055, green: 0.055, blue: 0.065 } }, textFormat: { foregroundColorStyle: { rgbColor: { red: 1, green: 1, blue: 1 } }, bold: true, fontSize: 11 }, horizontalAlignment: "CENTER", verticalAlignment: "MIDDLE", wrapStrategy: "WRAP" } }, fields: "userEnteredFormat" } },
        { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 }, cell: { userEnteredFormat: { verticalAlignment: "MIDDLE", wrapStrategy: "WRAP", padding: { top: 6, bottom: 6, left: 6, right: 6 } } }, fields: "userEnteredFormat.verticalAlignment,userEnteredFormat.wrapStrategy,userEnteredFormat.padding" } },
        { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 1, endColumnIndex: 2 }, cell: { userEnteredFormat: { numberFormat: { type: "DATE_TIME", pattern: "mmm d, yyyy • h:mm AM/PM" } } }, fields: "userEnteredFormat.numberFormat" } },
        { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 7, endColumnIndex: 8 }, cell: { userEnteredFormat: { numberFormat: { type: "NUMBER", pattern: "0" }, horizontalAlignment: "CENTER" } }, fields: "userEnteredFormat.numberFormat,userEnteredFormat.horizontalAlignment" } },
        { repeatCell: { range: { sheetId, startRowIndex: 1, startColumnIndex: 8, endColumnIndex: 10 }, cell: { userEnteredFormat: { numberFormat: { type: "CURRENCY", pattern: "\"NPR\" #,##0" } } }, fields: "userEnteredFormat.numberFormat" } },
        { setDataValidation: { range: { sheetId, startRowIndex: 1, startColumnIndex: 11, endColumnIndex: 12 }, rule: { condition: { type: "ONE_OF_LIST", values: ["New Order", "Order Confirmed", "Order Ongoing", "Delivered", "Cancelled"].map((userEnteredValue) => ({ userEnteredValue })) }, strict: true, showCustomUi: true } } },
        { setBasicFilter: { filter: { range: { sheetId, startRowIndex: 0, startColumnIndex: 0, endColumnIndex: 13 } } } },
      ],
    },
  });
}

export async function appendOrderToSheet(order: StoredOrder) {
  const sheetId = required("GOOGLE_SHEET_ID");
  const clientEmail = required("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const privateKey = required("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");
  const tabName = process.env.GOOGLE_SHEET_TAB_NAME?.trim() || "Orders";
  const auth = new google.auth.JWT({ email: clientEmail, key: privateKey, scopes: ["https://www.googleapis.com/auth/spreadsheets"] });
  const sheets = google.sheets({ version: "v4", auth });

  presentationReady ??= ensureSpreadsheetPresentation(sheets, sheetId, tabName);
  await presentationReady;

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `'${tabName.replace(/'/g, "''")}'!A:M`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "OVERWRITE",
    requestBody: { values: [[order.orderId, order.createdAtSerial, order.name, order.phone, order.email, order.location, order.productName, order.quantity, order.pricePerPiece, order.totalPrice, order.paymentMethod, order.status, ""]] },
  });
}
