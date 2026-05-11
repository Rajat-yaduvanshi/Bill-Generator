"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import {
  createInitialBillFormState,
  DISPATCH_LABELS,
  FOOTER_LABELS,
  formatAmt,
  formatShortDMY,
  formatTotQty,
  INVOICE_RIGHT_LABELS,
  ITEMS_TABLE_HEAD,
  defaultBillLine,
  type BillFormState,
} from "./bill-format";
import { amountChargeableInWords } from "./bill-words";
import type { BillLine } from "./bill-types";
import "./bill-supply-print.css";

function parseNum(s: string): number {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

function cellInputClass(extra?: string) {
  return cn(
    "w-full min-w-0 border-0 bg-transparent p-0.5 text-inherit outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary/35",
    extra,
  );
}

export function BillOfSupplyForm() {
  const [form, setForm] = useState<BillFormState>(() => createInitialBillFormState());
  const billRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("bill-print-active");
    return () => document.documentElement.classList.remove("bill-print-active");
  }, []);

  const { sumQ, sumA } = useMemo(() => {
    let q = 0;
    let a = 0;
    for (const line of form.lines) {
      const qv = parseNum(line.qty);
      const rv = parseNum(line.rate);
      let av = parseNum(line.amount);
      if (!line.amountManual) {
        av = qv * rv;
      }
      q += qv;
      a += av;
    }
    return { sumQ: q, sumA: a };
  }, [form.lines]);

  const amountWords = useMemo(() => amountChargeableInWords(sumA).toUpperCase(), [sumA]);

  const updateLine = useCallback((id: string, patch: Partial<BillLine>) => {
    setForm((f) => ({
      ...f,
      lines: f.lines.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  }, []);

  const addLine = useCallback(() => {
    const vehicleLine = `UP82-AT-5272 DATED - ${formatShortDMY()}`;
    setForm((f) => ({
      ...f,
      lines: [...f.lines, defaultBillLine(vehicleLine)],
    }));
  }, []);

  const removeLine = useCallback((id: string) => {
    setForm((f) => {
      if (f.lines.length < 2) {
        window.alert("Kam se kam ek line rehni chahiye.");
        return f;
      }
      return { ...f, lines: f.lines.filter((l) => l.id !== id) };
    });
  }, []);

  const resetAll = useCallback(() => {
    if (!window.confirm("Poora bill reset ho jayega.")) return;
    setForm(createInitialBillFormState());
  }, []);

  const openPrint = useCallback(() => {
    const el = billRef.current;
    if (el) {
      try {
        el.scrollIntoView({ block: "start", behavior: "auto" });
      } catch {
        el.scrollIntoView();
      }
    }
    setTimeout(() => window.print(), 30);
  }, []);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-br from-muted/50 via-background to-primary/[0.06] px-2 pt-4 sm:px-3">
      {/* Row: form + actions — sticky sidebar only spans while the form column is on screen (not viewport-fixed). */}
      <div className="mx-auto flex w-full max-w-[210mm] flex-col items-stretch gap-3 pb-6 md:max-w-[calc(210mm+13rem)] md:flex-row md:items-start md:justify-center md:gap-4">
        <div className="bill-page-wrap min-w-0 flex-1 py-4 sm:px-1 md:rounded-2xl md:border md:border-border/60 md:bg-card/40 md:py-6 md:shadow-sm md:backdrop-blur-sm">
        <div
          ref={billRef}
          id="bill"
          className={cn(
            "bill-doc border-2 border-primary/30 bg-card text-[11px] leading-snug text-foreground shadow-lg md:rounded-xl md:p-3",
            "min-h-[min(297mm,80vh)] print:min-h-0",
          )}
        >
          <h1 className="mb-2 text-center text-base font-extrabold tracking-wide text-primary md:text-lg">
            Bill of Supply
          </h1>

          <table className="mb-0 w-full border-collapse border border-foreground table-fixed">
            <tbody>
              <tr>
                <td className="w-[58%] border border-foreground p-1 align-top">
                  <input
                    className={cn(cellInputClass(), "font-bold")}
                    value={form.sellerName}
                    onChange={(e) => setForm((f) => ({ ...f, sellerName: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.sellerAddr}
                    onChange={(e) => setForm((f) => ({ ...f, sellerAddr: e.target.value }))}
                  />
                  <div className="flex flex-wrap gap-0.5">
                    <input
                      className={cn(cellInputClass(), "max-w-[40%]")}
                      value={form.sellerFssaiLabel}
                      onChange={(e) => setForm((f) => ({ ...f, sellerFssaiLabel: e.target.value }))}
                    />
                    <input
                      className={cellInputClass("flex-1")}
                      value={form.sellerFssai}
                      onChange={(e) => setForm((f) => ({ ...f, sellerFssai: e.target.value }))}
                    />
                  </div>
                  <div className="flex flex-wrap gap-0.5">
                    <input
                      className={cn(cellInputClass(), "max-w-[45%]")}
                      value={form.sellerGstinLabel}
                      onChange={(e) => setForm((f) => ({ ...f, sellerGstinLabel: e.target.value }))}
                    />
                    <input
                      className={cellInputClass("flex-1")}
                      value={form.sellerGstin}
                      onChange={(e) => setForm((f) => ({ ...f, sellerGstin: e.target.value }))}
                    />
                  </div>
                  <div className="flex flex-wrap gap-0.5">
                    <input
                      className={cn(cellInputClass(), "max-w-[30%]")}
                      value={form.sellerPanLabel}
                      onChange={(e) => setForm((f) => ({ ...f, sellerPanLabel: e.target.value }))}
                    />
                    <input
                      className={cellInputClass("flex-1")}
                      value={form.sellerPan}
                      onChange={(e) => setForm((f) => ({ ...f, sellerPan: e.target.value }))}
                    />
                  </div>
                  <input
                    className={cellInputClass()}
                    value={form.sellerState}
                    onChange={(e) => setForm((f) => ({ ...f, sellerState: e.target.value }))}
                  />
                </td>
                <td className="w-[42%] border border-foreground border-l-foreground p-0 align-top">
                  <table className="w-full border-collapse">
                    <tbody>
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.invoiceNo}
                        value={form.invoiceNo}
                        onChange={(v) => setForm((f) => ({ ...f, invoiceNo: v }))}
                      />
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.dated}
                        value={form.dated}
                        onChange={(v) => setForm((f) => ({ ...f, dated: v }))}
                      />
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.deliveryNote}
                        value={form.deliveryNote}
                        onChange={(v) => setForm((f) => ({ ...f, deliveryNote: v }))}
                      />
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.payment}
                        value={form.paymentTerms}
                        onChange={(v) => setForm((f) => ({ ...f, paymentTerms: v }))}
                      />
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.ref}
                        value={form.refNoDate}
                        onChange={(v) => setForm((f) => ({ ...f, refNoDate: v }))}
                      />
                      <MetaRow
                        label={INVOICE_RIGHT_LABELS.other}
                        value={form.otherRefs}
                        onChange={(v) => setForm((f) => ({ ...f, otherRefs: v }))}
                      />
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>

          <table className="mb-0 w-full border-collapse border border-foreground border-t-0 table-fixed">
            <tbody>
              <tr>
                <td className="w-[58%] border border-foreground border-t-0 p-1 align-top">
                  <div className="mb-0.5 font-bold">Buyer (Bill to)</div>
                  <input
                    className={cn(cellInputClass(), "font-bold")}
                    value={form.buyerName}
                    onChange={(e) => setForm((f) => ({ ...f, buyerName: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.buyerAddr}
                    onChange={(e) => setForm((f) => ({ ...f, buyerAddr: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.buyerFssai}
                    onChange={(e) => setForm((f) => ({ ...f, buyerFssai: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.buyerGstin}
                    onChange={(e) => setForm((f) => ({ ...f, buyerGstin: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.buyerState}
                    onChange={(e) => setForm((f) => ({ ...f, buyerState: e.target.value }))}
                  />
                </td>
                <td className="w-[42%] border border-foreground border-t-0 p-0 align-top">
                  <table className="w-full border-collapse">
                    <tbody>
                      <MetaRow
                        label={DISPATCH_LABELS.dispatchDoc}
                        value={form.dispatchDocNo}
                        onChange={(v) => setForm((f) => ({ ...f, dispatchDocNo: v }))}
                      />
                      <MetaRow
                        label={DISPATCH_LABELS.delNoteDate}
                        value={form.deliveryNoteDate}
                        onChange={(v) => setForm((f) => ({ ...f, deliveryNoteDate: v }))}
                      />
                      <MetaRow
                        label={DISPATCH_LABELS.dispatched}
                        value={form.dispatchedThrough}
                        onChange={(v) => setForm((f) => ({ ...f, dispatchedThrough: v }))}
                      />
                      <MetaRow
                        label={DISPATCH_LABELS.dest}
                        value={form.destination}
                        onChange={(v) => setForm((f) => ({ ...f, destination: v }))}
                      />
                      <MetaRow
                        label={DISPATCH_LABELS.termsDel}
                        value={form.termsDelivery}
                        onChange={(v) => setForm((f) => ({ ...f, termsDelivery: v }))}
                      />
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>

          <table className="bill-items w-full border-collapse border border-foreground border-t-0 text-[10px]">
            <thead>
              <tr>
                <th className="bill-inv-label col-sno whitespace-pre-line border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.sl}
                </th>
                <th className="bill-inv-label col-desc border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.desc}
                </th>
                <th className="bill-inv-label col-hsn border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.hsn}
                </th>
                <th className="bill-inv-label col-qty border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.qty}
                </th>
                <th className="bill-inv-label col-rate border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.rate}
                </th>
                <th className="bill-inv-label col-per border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.per}
                </th>
                <th className="bill-inv-label col-amt border border-foreground bg-primary/10 px-0.5 py-0.5 text-center text-[9.5px] font-bold text-primary">
                  {ITEMS_TABLE_HEAD.amt}
                </th>
              </tr>
            </thead>
            <tbody>
              {form.lines.map((line, idx) => (
                <tr key={line.id} className="line-row">
                  <td className="border border-foreground px-0.5 py-0.5 text-center align-middle">
                    <div className="flex flex-wrap items-center justify-center gap-0.5">
                      <span className="min-w-[1ch]">{idx + 1}</span>
                      <button
                        type="button"
                        className="no-print rounded border border-primary/40 bg-primary/5 px-1 text-[11px] font-bold leading-none text-primary hover:bg-primary/15"
                        title="Line hatao"
                        aria-label="Line hatao"
                        onClick={() => removeLine(line.id)}
                      >
                        ×
                      </button>
                    </div>
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 align-top">
                    <input
                      className={cellInputClass()}
                      value={line.descMain}
                      onChange={(e) => updateLine(line.id, { descMain: e.target.value })}
                    />
                    <input
                      className={cellInputClass()}
                      value={line.vehicleDateLine}
                      onChange={(e) => updateLine(line.id, { vehicleDateLine: e.target.value })}
                    />
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 text-center align-top">
                    <input
                      className={cn(cellInputClass(), "text-center")}
                      value={line.hsn}
                      onChange={(e) => updateLine(line.id, { hsn: e.target.value })}
                    />
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 text-right align-middle">
                    <div className="flex flex-col items-stretch">
                      <input
                        className="bill-line-input w-full rounded border border-border px-0.5 py-0.5 text-right text-[10px] focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
                        type="number"
                        inputMode="decimal"
                        step="0.001"
                        min={0}
                        value={line.qty}
                        onChange={(e) => {
                          const qty = e.target.value;
                          const r = parseNum(line.rate);
                          const q = parseNum(qty);
                          updateLine(line.id, {
                            qty,
                            amountManual: false,
                            amount: formatAmt(q * r),
                          });
                        }}
                      />
                      <span className="text-right text-[9px] text-muted-foreground">Kg.</span>
                    </div>
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 text-right align-middle">
                    <input
                      className="bill-line-input w-full rounded border border-border px-0.5 py-0.5 text-right text-[10px] focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min={0}
                      value={line.rate}
                      onChange={(e) => {
                        const rate = e.target.value;
                        const q = parseNum(line.qty);
                        const r = parseNum(rate);
                        updateLine(line.id, {
                          rate,
                          amountManual: false,
                          amount: formatAmt(q * r),
                        });
                      }}
                    />
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 text-center align-top">
                    <input
                      className={cn(cellInputClass(), "text-center")}
                      value={line.per}
                      onChange={(e) => updateLine(line.id, { per: e.target.value })}
                    />
                  </td>
                  <td className="border border-foreground px-0.5 py-0.5 text-right align-middle">
                    <input
                      className="bill-line-input w-full rounded border border-border px-0.5 py-0.5 text-right text-[10px] focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min={0}
                      value={line.amount}
                      title="Pehle qty×rate, ya seedha amount bhar sakte hain"
                      onChange={(e) => {
                        updateLine(line.id, {
                          amount: e.target.value,
                          amountManual: true,
                        });
                      }}
                      onBlur={() => {
                        const a = Math.max(0, parseNum(line.amount));
                        updateLine(line.id, { amount: formatAmt(a) });
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="border border-foreground px-0.5 py-0.5 text-right font-bold" colSpan={3}>
                  Total
                </td>
                <td className="border border-foreground px-0.5 py-0.5 text-right font-bold">{formatTotQty(sumQ)}</td>
                <td className="border border-foreground px-0.5 py-0.5" />
                <td className="border border-foreground px-0.5 py-0.5" />
                <td className="border border-foreground px-0.5 py-0.5 text-right font-bold">{formatAmt(sumA)}</td>
              </tr>
            </tfoot>
          </table>

          <table className="mt-0 w-full border-collapse border border-foreground border-t-0">
            <tbody>
              <tr>
                <td className="w-[60%] border border-foreground border-t-0 p-1 align-top">
                  <div className="mb-1 font-bold">{FOOTER_LABELS.amtWords}</div>
                  <div className="rounded-md bg-muted/60 px-1 py-0.5 font-bold uppercase text-foreground">
                    {amountWords}
                  </div>
                </td>
                <td className="w-[40%] border border-foreground border-t-0 p-0 align-top">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="bill-inv-label border border-foreground bg-primary/10 px-0.5 py-0.5 text-left text-[10px] font-semibold text-primary">
                          {FOOTER_LABELS.hsnSac}
                        </th>
                        <th className="bill-inv-label border border-foreground bg-primary/10 px-0.5 py-0.5 text-left text-[10px] font-semibold text-primary">
                          {FOOTER_LABELS.taxable}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-foreground px-0.5 py-0.5 text-center">
                          <input
                            className={cn(cellInputClass(), "text-center")}
                            value={form.hsnTax}
                            onChange={(e) => setForm((f) => ({ ...f, hsnTax: e.target.value }))}
                          />
                        </td>
                        <td className="border border-foreground px-0.5 py-0.5 text-right">{formatAmt(sumA)}</td>
                      </tr>
                      <tr>
                        <td className="border border-foreground px-0.5 py-0.5 text-right font-bold">
                          {FOOTER_LABELS.total}
                        </td>
                        <td className="border border-foreground px-0.5 py-0.5 text-right font-bold">{formatAmt(sumA)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="border border-foreground border-t-0 p-1.5 text-[10px]">
                    <span>{form.taxWordsLabel}</span>
                    <input
                      className={cn(cellInputClass(), "inline-block min-w-[4rem] font-bold")}
                      value={form.taxWords}
                      onChange={(e) => setForm((f) => ({ ...f, taxWords: e.target.value }))}
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <table className="w-full border-collapse border border-foreground border-t-0">
            <tbody>
              <tr>
                <td className="w-[32%] border border-foreground border-t-0 p-1 align-top">
                  <div className="mb-1 font-bold">{form.remarksHeading}</div>
                  <textarea
                    className={cn(cellInputClass(), "min-h-[48px] resize-y")}
                    rows={3}
                    value={form.remarksBody}
                    onChange={(e) => setForm((f) => ({ ...f, remarksBody: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.remarksInvoiceRef}
                    onChange={(e) => setForm((f) => ({ ...f, remarksInvoiceRef: e.target.value }))}
                  />
                  <input
                    className={cellInputClass()}
                    value={form.remarksPan}
                    onChange={(e) => setForm((f) => ({ ...f, remarksPan: e.target.value }))}
                  />
                  <textarea
                    className={cn(cellInputClass(), "mt-2 text-[10px]")}
                    rows={2}
                    value={form.remarksDeclare}
                    onChange={(e) => setForm((f) => ({ ...f, remarksDeclare: e.target.value }))}
                  />
                </td>
                <td className="w-[36%] border border-foreground border-t-0 p-1 align-top text-[10px]">
                  <div className="mb-1 font-bold">{form.bankHeading}</div>
                  <div className="flex gap-0.5">
                    <span className="shrink-0">Bank Name:</span>
                    <input
                      className={cellInputClass()}
                      value={form.bankName}
                      onChange={(e) => setForm((f) => ({ ...f, bankName: e.target.value }))}
                    />
                  </div>
                  <div className="flex gap-0.5">
                    <span className="shrink-0">A/c No.:</span>
                    <input
                      className={cellInputClass()}
                      value={form.bankAc}
                      onChange={(e) => setForm((f) => ({ ...f, bankAc: e.target.value }))}
                    />
                  </div>
                  <div className="flex flex-wrap gap-0.5">
                    <span className="shrink-0">Branch & IFS Code:</span>
                    <input
                      className={cellInputClass("min-w-0 flex-1")}
                      value={form.bankIfsc}
                      onChange={(e) => setForm((f) => ({ ...f, bankIfsc: e.target.value }))}
                    />
                  </div>
                </td>
                <td className="w-[32%] border border-foreground border-t-0 p-1 pt-2 text-right align-top">
                  <input
                    className={cn(cellInputClass(), "mb-10 text-right")}
                    value={form.signFor}
                    onChange={(e) => setForm((f) => ({ ...f, signFor: e.target.value }))}
                  />
                  <input
                    className={cn(cellInputClass(), "text-right italic")}
                    value={form.signTitle}
                    onChange={(e) => setForm((f) => ({ ...f, signTitle: e.target.value }))}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        </div>

        <aside className="no-print flex w-full max-w-[11.5rem] shrink-0 flex-col gap-1.5 max-md:mx-auto md:sticky md:top-24 md:z-30 md:self-start md:pt-1">
          <button
            type="button"
            className="rounded-xl border border-border bg-muted/90 px-2.5 py-2 text-left text-[11px] font-semibold leading-snug text-foreground shadow-sm transition hover:bg-muted sm:text-xs"
            onClick={addLine}
          >
            Add new amount / quantity
          </button>
          <button
            type="button"
            className="rounded-xl border border-border bg-muted/90 px-2.5 py-2 text-left text-[11px] font-semibold leading-snug text-foreground transition hover:bg-muted sm:text-xs"
            title="Poora bill form default: company / buyer / lines / sab, aur aaj ki date."
            onClick={resetAll}
          >
            Reset
          </button>
          <button
            type="button"
            className="rounded-xl border border-border bg-muted/90 px-2.5 py-2 text-left text-[11px] font-semibold leading-snug text-foreground transition hover:bg-muted sm:text-xs"
            title="Print dialog"
            onClick={openPrint}
          >
            Print
          </button>
          <button
            type="button"
            className="rounded-xl border border-amber-300/90 bg-gradient-to-b from-amber-200 to-amber-500 px-2.5 py-2 text-left text-[11px] font-semibold leading-snug text-amber-950 shadow-md transition hover:brightness-105 sm:text-xs"
            onClick={() => window.print()}
          >
            Download PDF
          </button>
        </aside>
      </div>
    </div>
  );
}

function MetaRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <tr>
      <td className="bill-inv-label w-[38%] border border-foreground bg-primary/10 px-0.5 py-0.5 font-semibold text-primary">
        {label}
      </td>
      <td className="border border-foreground px-0.5 py-0.5">
        <input className={cellInputClass()} value={value} onChange={(e) => onChange(e.target.value)} />
      </td>
    </tr>
  );
}
