# Changelog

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
