const ONES = [
  "ZERO",
  "ONE",
  "TWO",
  "THREE",
  "FOUR",
  "FIVE",
  "SIX",
  "SEVEN",
  "EIGHT",
  "NINE",
  "TEN",
  "ELEVEN",
  "TWELVE",
  "THIRTEEN",
  "FOURTEEN",
  "FIFTEEN",
  "SIXTEEN",
  "SEVENTEEN",
  "EIGHTEEN",
  "NINETEEN",
] as const;

const TENS = ["", "", "TWENTY", "THIRTY", "FORTY", "FIFTY", "SIXTY", "SEVENTY", "EIGHTY", "NINETY"] as const;

function under100(n: number): string {
  const x = n | 0;
  if (x < 20) return ONES[x] ?? "ZERO";
  const t = (x / 10) | 0;
  const o = x % 10;
  return TENS[t] + (o ? ` ${ONES[o]}` : "");
}

function u999(n: number): string {
  const x = n | 0;
  if (x < 100) return under100(x);
  if (x < 1000) {
    const h = (x / 100) | 0;
    const r = x % 100;
    return `${ONES[h]} HUNDRED${r ? ` ${under100(r)}` : ""}`;
  }
  return "";
}

function intToWordsIndian(n: number): string {
  let v = Math.floor(Math.abs(n));
  if (v === 0) return "ZERO";
  const cr = (v / 10000000) | 0;
  v %= 10000000;
  const l = (v / 100000) | 0;
  v %= 100000;
  const t = (v / 1000) | 0;
  const r = v % 1000;
  const p: string[] = [];
  if (cr) p.push(`${u999(cr)} CRORE`);
  if (l) p.push(`${u999(l)} LAKH`);
  if (t) p.push(`${u999(t)} THOUSAND`);
  if (r) p.push(u999(r));
  return p.length ? p.join(" ") : "ZERO";
}

export function amountChargeableInWords(totalAmount: number): string {
  const pa = Math.round(Math.abs(totalAmount) * 100);
  const ru = (pa / 100) | 0;
  const ps = pa % 100;
  let s = intToWordsIndian(ru);
  if (ps) {
    s += ` AND ${intToWordsIndian(ps)}${ps === 1 ? " Paisa" : " Paise"}`;
  }
  s += " ONLY";
  return s;
}
