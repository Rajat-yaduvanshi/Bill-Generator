# Bill Generator

A simple browser-based **Bill of Supply / Chiller Bill Generator** for Shri Durga Ice and Chilling Plant.

The project is a single-page HTML app that helps create, edit, print, and save a bill as PDF directly from the browser. It does not require any backend, database, build tool, or package installation.

## Features

- Editable bill fields for seller details, buyer details, invoice metadata, dispatch details, remarks, bank details, and signature text.
- Dynamic line items for goods such as raw milk.
- Add or remove quantity/amount rows.
- Automatic calculation of:
  - total quantity
  - line amount from quantity and rate
  - total bill amount
  - taxable value
  - amount in words using the Indian numbering system
- Auto-filled current dates for invoice, reference, delivery note, and vehicle date fields.
- Print-ready A4 layout with separate screen and print styling.
- PDF download support through the browser print dialog.
- Reset button to restore the default bill template.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript

No external JavaScript dependencies are used. The page only loads the Plus Jakarta Sans font from Google Fonts.

## Project Structure

```text
Bill-Generator/
+-- index.html   # Complete bill generator UI, styles, and JavaScript logic
`-- README.md    # Project documentation
```

## How to Run

Open `index.html` directly in any modern browser.

You can also serve it with a local static server if needed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How to Use

1. Open `index.html` in the browser.
2. Edit any bill text directly on the page. Most bill fields are editable.
3. Enter quantity and rate in the line item table.
4. The app automatically updates total quantity, amount, taxable value, and amount in words.
5. Use **Add new amount / quantity** to add another line item.
6. Use the delete button beside a line item to remove that row.
7. Use **Print** to open the system print dialog.
8. Use **Download PDF** and select **Save as PDF** in the browser print dialog.
9. Use **Reset** to reload the default bill format.

## Notes

- Direct silent printing is not allowed by normal browser security rules. The app opens the browser/system print dialog instead.
- For PDF export, choose **Save as PDF** from the print destination.
- At least one line item must remain in the bill.
- Manual amount entry is supported. If quantity or rate is changed later, the amount is recalculated from quantity x rate.

## Customization

To change default bill data, update the default values inside `index.html`, such as:

- company name and address
- buyer details
- invoice number format
- vehicle number/date prefix
- bank account details
- default item description, HSN/SAC, unit, and rate fields

The page is self-contained, so styling and calculation logic are also available in the same `index.html` file.
