# Changelog

## v2.0
- Encrypted family projects, independent printed data selection, vCard exchange and NFC text comparison.
- Canvas transforms, layer order, linked duplicates, undo/redo and verified QR logo previews.
- Sticker scaling, contour SVG, barcode exports, adjustable print sheets and saved calibration.
- Static-only offline web app cache and install manifest. Gallery assets unchanged.

## v1.9 — 2026-12-13
- Six-language editor, character-card details and live QR dimensions.
- Selective import preserving layouts, bundled jsQR and local NDEF text import with optional Web NFC reading.
- Optional PBKDF2-SHA256 / AES-GCM project protection, A4 PDF export and duplex alignment.
- Small lowercase credit on card artwork.

## v1.8 — 2026-12-13
- Eight independent full-character/scene die-cut illustrations, each with a distinct physical outline and composition; the original 500 sticker IDs and 20 card styles are retained.
- Real 40 mm QR drawn last; transparent outside contour in SVG and 600 DPI PNG, local artwork, four locales, .ecc restore. New designs use their own fixed dimensions rather than the old shape selector.
- Scoped browser QA: 8/8 complete artwork QR round trips and outline containment, actual PNG/SVG export, custom background and project restore; NFC tests PASS. Full legacy integrated regression and physical cut/print/readback pending.
- No changes to QR/NFC encoders or old renderers; original unofficial artwork only. No machine-specific cutter job.

## v1.7 — 2026-12-13
- 360 additional original SVG designs in 18 multilingual groups: 90 distinct motifs × cover/poster, comic, neon and monochrome engraving treatments; total 500 stickers and 20 wallet cards.
- Added local thematic sticker search without changing existing project format.
- All 1440 new style/shape combinations checked for SVG geometry; 360 recommended-shape full-image QR decodes after one targeted layout correction. 72 catalogue samples decoded. Full integrated regression and physical tests remain pending.
- No changes to QR/NFC encoders, tags or prior renderers. No third-party album covers or official brand assets.

## v1.6 — 2026-12-13
- 100 additional original vector sticker motifs in ten translated thematic groups; 140 sticker styles and 20 unchanged wallet-card styles.
- Game-inspired, tactical, service, cartoon, motorcycle, animal, sport, icon and premium designs; no imported official artwork or badges.
- Four shapes, local background, 40 mm QR and existing .ecc schema retained.
- 400/400 full-image QR decodes; previous 80 sticker combinations, browser and NFC profile regression PASS.
- Physical printing, phone scanning and hardware NFC validation pending.

## v1.5 — 2026-12-13
- 20 new sticker-only original SVG styles inspired by international emergency-label use cases; 40 sticker styles in total, 20 wallet-card styles unchanged.
- Four shape choices, recommended shape per new design, local background and protected QR/text contrast; 40 mm QR unchanged.
- Format-dependent style selector, four locales, .ecc project restore with new sticker-only styles and old schema compatibility.
- 80/80 new style/shape combinations decoded from complete sticker images; old browser regression and 48 NFC profiles PASS. Physical verification pending.
- No change to QR/NFC engine or tag creator.

## v1.4 — 2026-12-13
- Separate pet/luggage tag creator: seven nominal sizes, engraving/print/QR/NDEF, four languages.
- 48 NFC/HF RFID export profiles; Type 4 NLEN and logical NDEF, explicit capacity; unchanged legacy NTAG output.
- Old .ecc project import retained, new optional capacity field.
- Digital regressions PASS. Physical verification pending; no new hardware driver.

## v1.3 — 2026-12-12
- Explicit local editable `.ecc` project file, QR text compare/import, conditional native image decoder.
- Separate card back: optional visible warning and 3 HTTPS social QR codes; SVG and 600 DPI PNG.
- A4 multi-copy front/back print with cut marks, and separate printable QR-data sheet.
- Full v1.2/v1.3 local Chromium regression PASS; 8-card A4 output one page and QR decoded from rendered PDF.
- Browser-native QR image decoder unavailable in QA Chromium, `.ecc` not encrypted, physical printing and NFC writer still pending.

## v1.2 — 2026-12-12
- Nemzetközi funkciókutatás, 10 opcionális kiegészítő adatmező és külön QR/NFC választás.
- Egyedi helyi háttérkép, független matricaforma, 1080×1920 telefonháttér.
- Szabványos UTF-8 TEXT / URI NDEF, Type 2 TLV, HEX, writer JSON. NTAG213/215/216 gyári CC kapacitás: 144/496/872 byte.
- Üres indulás, kézi demo, adatürítés. A QR-motor és 40 meglévő sablon megmaradt.
- Node és offline Chromium digitális tesztek PASS. Fizikai NFC writer, nyomtatás és készülékpróba függőben.

## v1.1 — 2026-12-12
- 20 dinamikus kártya- és 20 matricaváltozat; több színvilág és keret, bal/jobb QR-elrendezés, három matricaforma.
- Minden sablon 40 mm-es QR-t kap; 300 byte felső határ, M hibajavítás, UTF-8/ECI 26 javítás.
- A nyomtatási méret a kivitelhez igazodik; a PNG valós 600 DPI metaadattal készül.
- Érvénytelen vagy túl hosszú adatnál exporttiltás, a régi előnézet törlése; hosszú nyomtatott mező nem mutat félrevezető, részleges egészségügyi információt.
- Négy nyelv és 40 QR-visszaolvasási teszt PASS helyi Chromium tesztben. Részletek: docs/TEST_RESULTS.md.
- Fizikai QA, Pages, NFC és online profil még hátravan.

## Repository bootstrap — 2026-12-12
- Connected GitHub repository: `szupert/Emergency-Card-Creator`.
- Added project goals, secure handoff, roadmap, architecture and privacy guidance.
- Marked offline creator source import as a **pending separate task**, not a finished production build.
