import type { BillLine } from "./bill-types";

const MONTHS_ABBREV = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;

function pad2(n: number): string {
  const x = n | 0;
  return x < 10 ? `0${x}` : String(x);
}

export function formatInvoiceDated(d = new Date()): string {
  return `${pad2(d.getDate())}-${MONTHS_ABBREV[d.getMonth()]}-${String(d.getFullYear()).slice(-2)}`;
}

export function formatShortDMY(d = new Date()): string {
  return `${pad2(d.getDate())}-${pad2(d.getMonth() + 1)}-${String(d.getFullYear()).slice(-2)}`;
}

export function formatAmt(n: number): string {
  return (Math.round(n * 100) / 100).toFixed(2);
}

export function formatTotQty(n: number): string {
  return `${(Math.round(n * 1000) / 1000).toFixed(3)} Kg.`;
}

export function newLineId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `line-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function defaultBillLine(vehicleDateLine: string): BillLine {
  return {
    id: newLineId(),
    descMain: "Raw Milk",
    vehicleDateLine,
    hsn: "0401",
    qty: "",
    rate: "",
    per: "Kg",
    amount: "0.00",
    amountManual: false,
  };
}

export function createInitialBillFormState() {
  const today = new Date();
  const inv = formatInvoiceDated(today);
  const vehicleLine = `UP82-AT-5272 DATED - ${formatShortDMY(today)}`;

  return {
    invoiceNo: "DLP-001/26-27",
    dated: inv,
    deliveryNote: "",
    paymentTerms: "",
    refNoDate: inv,
    otherRefs: "",
    dispatchDocNo: "",
    deliveryNoteDate: inv,
    dispatchedThrough: "",
    destination: "Dholpur (Raj.)",
    termsDelivery: "",
    sellerName: "M/S Shri Durga Ice and Chilling Plant",
    sellerAddr: "Jalesar",
    sellerFssaiLabel: "FSSAI No. ",
    sellerFssai: "",
    sellerGstinLabel: "GSTIN/UIN: ",
    sellerGstin: "",
    sellerPanLabel: "PAN: ",
    sellerPan: "ETGPP3947A",
    sellerState: "State Name: Uttar Pradesh, Code : 09",
    buyerHeading: "Buyer (Bill to)",
    buyerName: "Bhole Baba Milk Food Industries (Dholpur) Pvt. Ltd.",
    buyerAddr: "Works: G50-57, RIICO Industrial Area, Growth Centre, Dholpur",
    buyerFssai: "FSSAI No. 10012013000079",
    buyerGstin: "GSTIN/UIN: 08AACCB7111J1ZU",
    buyerState: "State Name: Rajasthan, Code: 08",
    hsnTax: "0401",
    taxWordsLabel: "Tax Amount (in words): ",
    taxWords: "NIL",
    remarksHeading: "Remarks",
    remarksBody: "",
    remarksInvoiceRef: "By Invoice No.",
    remarksPan: "Company’s PAN: ETGPP3947A",
    remarksDeclare:
      "We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.",
    bankHeading: "Company’s Bank Details",
    bankName: "Bank of Baroda",
    bankAc: "54740200000324",
    bankIfsc: "BARB0JALESA",
    signFor: "For M/S Shri Durga Ice and Chilling Plant",
    signTitle: "(Authorised Signatory)",
    lines: [defaultBillLine(vehicleLine)],
  };
}

export const INVOICE_RIGHT_LABELS = {
  invoiceNo: "Invoice No.",
  dated: "Dated",
  deliveryNote: "Delivery Note",
  payment: "Mode / Terms of Payment",
  ref: "Reference No. & Date",
  other: "Other References",
} as const;

export const DISPATCH_LABELS = {
  dispatchDoc: "Dispatch Doc No.",
  delNoteDate: "Delivery Note Date",
  dispatched: "Dispatched through",
  dest: "Destination",
  termsDel: "Terms of Delivery",
} as const;

export const ITEMS_TABLE_HEAD = {
  sl: "Sl\nNo.",
  desc: "Description of Goods",
  hsn: "HSN / SAC",
  qty: "Quantity",
  rate: "Rate",
  per: "per",
  amt: "Amount",
} as const;

export const FOOTER_LABELS = {
  amtWords: "Amount Chargeable (in words):",
  hsnSac: "HSN / SAC",
  taxable: "Taxable Value",
  total: "Total",
} as const;

export type BillFormState = ReturnType<typeof createInitialBillFormState>;
