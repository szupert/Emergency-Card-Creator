# Emergency Card Creator

Free, **offline-first** emergency card creator.

**Primary language:** Hungarian (hu). Other selectable languages: English (en), German (de), Simplified Chinese (zh-CN). The chosen language affects both the editor labels and the generated multiline QR text / card labels.

**Brand credit:** Powered by Kisstontour.

## Try it locally

1. Download this repository.
2. Open `index.html` in a browser (no server required).
3. Choose a language, replace the **fictional** sample fields, generate your card, export as SVG or PNG.
4. Scan the printed QR with a second phone while offline.

Everything used by the static generator is bundled locally: `index.html`, `assets/app.js`, `assets/i18n.js`, `assets/style.css`, `assets/qrcode.min.js`.

It is **not** a hosted medical profile, and neither GitHub nor GitHub Pages stores an end-user profile. The QR contains *plain text*, not a web link.

## Privacy and accuracy

Any QR scanner can read all included information, including optional TAJ. The card does not provide verified medical records or a medical diagnosis. Native camera handling of text-only QR codes differs across phones. Test the physical print before emergency use.

## Demonstration card

Only the owner's **Kisstontour** motorcycle example is included in `examples/Kisstontour_own_card.svg` (contains publicly displayed plate UPM-831). The embedded QR design is an **illustration**, not a verified production emergency QR. Do not copy someone else's medical identifiers into this public repo.

## Development

- [AI handoff](docs/START_HERE_AI.md)
- [Roadmap](docs/ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Security](docs/SECURITY.md)
- [Languages](docs/I18N.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)

JavaScript syntax checks:

```bash
node --check assets/app.js
node --check assets/i18n.js
```

**Status:** source synchronized; syntax checks pass locally. End-to-end browser export, device QR read-back, and printed-card tests are not yet certified for this repository revision. NFC reader-writer and online PHP MVP remain separate upcoming modules.

**Licensing:** QRCode.js is MIT-licensed. The project itself has not yet been assigned an open-source license.
