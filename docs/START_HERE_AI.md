# START HERE — Emergency Card Creator

Repository: `szupert/Emergency-Card-Creator`.

## Current verified state (2026-12-12)
- Offline standalone source imported: `index.html`, `assets/app.js`, `assets/i18n.js`, `assets/style.css`, `assets/qrcode.min.js`.
- Language selector present and translations embedded for file:// operation: **HU default, EN, DE, zh-CN**.
- Previous offline QR generator reported machine decoder PASS for an accented sample, prior to current i18n changes.
- Local `node --check` PASSED for current `app.js` and `i18n.js`; GitHub files were read back.
- **Not yet independently verified:** current multilingual browser UI, export, Chinese glyph support on printed SVG, native camera behavior.
- Public example `examples/Kisstontour_own_card.svg` contains only the owner's motorcycle visual with plate UPM-831; the QR in it is illustrative.

## Important boundaries
- **No other person's card** should be uploaded; specifically none from the earlier MAJRÉCSÍK demonstrations.
- No real TAJ, health data, credentials, or user-generated cards in public git history.
- An offline text QR is not a guaranteed automatically formatted native offline page. Scan app/platform decides display.
- No network calls, data uploads, subscriptions or login required for the offline creator.
- Planned hardware: NTAG216, ACR122U-compatible reader (needs physical test).
- Separate future PHP v3 online system and SMITH integration.

## Next smallest task
Create an automated **four-language** browser test that exercises real QR rendering and compares decoded content to the selected language. Then test physical 85.60 × 53.98 mm card print on Android/iPhone; create release checkpoint only after PASS.

## Anti-loop
One scoped failure at a time; don't repeat fixes without new evidence. Maintain verified checkpoints.
