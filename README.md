# SV Prime Billing

One billing app for small Indian shops: kirana, restaurant, pan shop and vegetable market.

- Installable web app (PWA), phone first, works offline. Data stays on the phone.
- Business-type switch at setup changes the billing screen and item fields.
- UPI QR built from the shop's own UPI ID. No UPI ID is built in.
- Customer credit ledger with a WhatsApp reminder the owner sends himself.
- Day-end summary: sales, bills, cash/UPI split, top items.
- Telugu and English on every screen, Noto Sans Telugu bundled.

Live: https://svofficials9999-collab.github.io/sv-billing/

## Files
- `index.html` app shell
- `assets/app.css` design system and screens
- `assets/app.js` state, screens, billing, ledger, day end
- `assets/qr.js` QR encoder (qrcode-generator, MIT, Kazuhiko Arase) so UPI QR works offline
- `manifest.webmanifest`, `sw.js`, `assets/icons/` install + offline
- `assets/fonts/` Noto Sans Telugu (OFL), bundled so Telugu never renders as boxes

Data lives in the phone's localStorage. Back it up from Settings > Backup to a JSON file.
