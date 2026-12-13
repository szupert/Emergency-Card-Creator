# Emergency Card Creator

**Free, offline-first emergency card generator.**

**Languages:** [Magyar (default)](../README.md) · **English** · [Deutsch](README.de.md) · [简体中文](README.zh-CN.md)

## What it does
Creates printable wallet-size emergency cards (85.60 × 53.98 mm). The QR code encodes **readable multiline text**, not a link. The static card generator uses locally bundled JavaScript and does not send entered data to a server. Select one language from the editor's language switcher: Hungarian, English, German, or Simplified Chinese.


### v1.2 features
20 wallet-card and 20 sticker themes; independent sticker shape, custom locally processed background image, field-level QR/NFC selection, 10 additional emergency fields, 1080 × 1920 phone wallpaper. NFC export: NDEF, Type 2 TLV, HEX, writer JSON with NTAG213/215/216 capacity validation. The printed QR contains plain text without a URL; the NFC URI is optional.

[Research](RESEARCH.md) · [NFC export](NFC_EXPORT.md) · [v1.2 QA](TEST_RESULTS_V1.2.md)

## Quick start
1. Download the repository.
2. Open `index.html` in your browser.
3. Choose a language and enter **fictional data for your first test**.
4. Export SVG, PNG, QR-only PNG, or text; or print at 100% scale.
5. Scan the result using a second phone with mobile data disabled.

## Important limits
Phone camera support for text-only QR codes varies. Public QR and NFC data is not secret; a Hungarian TAJ / medical ID should be entered only with informed consent. Self-reported blood type is not a verified medical record.

Only the owner's **Kisstontour** motorcycle example is included in `examples/Kisstontour_own_card.svg`; its graphic QR has not been validated as a live emergency code.

## Development
[AI handoff](START_HERE_AI.md) · [Roadmap](ROADMAP.md) · [Architecture](ARCHITECTURE.md) · [Security](SECURITY.md) · [Translations](I18N.md)

JavaScript syntax checks:
```bash
node --check assets/app.js
node --check assets/i18n.js
```

**Status:** source synchronized; full device/print verification is pending. NFC writer and online profile server are future modules. No license has yet been assigned to the project code.

## v1.3 production tools
Local editable `.ecc` project import/export (unencrypted; keep private), QR text comparison/import, optional native QR image decoding where supported, a separate card back with up to three HTTPS social QR codes and a visible warning, SVG/600 DPI PNG, A4 repeated front/back printing with cut marks, and a printable QR data sheet. Physical printing/NFC writing and universal image decoding remain unverified. [Test report](TEST_RESULTS_V1.3.md).

## v1.4: pet and luggage tags

Open [tags.html](../tags.html) from the header. Seven nominal blank sizes, owner's name/phone plus pet name (pet only), separate QR, 1:1 print, SVG and 600 DPI PNG. 48 NFC/HF RFID **export profiles**, not hardware drivers; measured capacity for non-default tags. Type 4 NLEN and logical NDEF; old NTAG output remains compatible. LF/UHF/implanted animal chips are not supported. [Technical details](NFC_EXPORT.md) · [QA](TEST_RESULTS_V1.4.md).

## v1.5: 20 additional sticker designs
Select Appearance → Sticker → New sticker designs. There are now 40 sticker styles and 20 unchanged wallet-card styles. The 20 new designs work with four shapes, locally processed custom backgrounds, and a 40 mm QR area. Existing .ecc format retained. 80/80 new combinations passed digital QR read-back; physical printing and phone verification are pending. [Design research](STICKERS.md) · [QA](TEST_RESULTS_V1.5.md).

## v1.6: 100 additional thematic stickers
140 sticker styles in total, grouped into game-inspired, military, service, cartoon, motorcycle, animal, travel, icon and premium collections. Original unofficial vector motifs, four shapes, 40 mm QR; wallet-card and NFC engines unchanged. 400/400 new full-image digital QR read-back tests passed. Physical validation pending. [QA](TEST_RESULTS_V1.6.md).

## v1.7: 500 sticker designs
360 new original vector styles in 18 groups, comprising 90 motifs with four graphic treatments: cover/poster, comic, neon and monochrome engraving. Music, album-cover concepts, cartoons, animation, film, series, fantasy, games, motorsport, tactical and surreal themes. The original 140 remain; 500 sticker styles, 20 card styles, four shapes, 40 mm QR, local search and custom background. No official covers or licensed artwork bundled. Independent renderer QA: 1,440 SVG structure/size checks and 360 recommended-shape QR round trips; full integration/physical validation pending. [QA](TEST_RESULTS_V1.7.md).

## v1.8: character and die-cut designs
Eight new full-scene illustrations with independent contours and fixed physical sizes, retaining the original 500 stickers and 20 wallet cards. Select Character & die-cut stickers. True 40 mm QR, transparent exterior in SVG/600 DPI PNG, local backgrounds and editable projects. Original unofficial artwork, not a cutter job. Scoped 8/8 image read-back PASS; full legacy regression and physical validation pending. [QA](TEST_RESULTS_V1.8.md).
