# ECC v1.5 — matrica regresszió (2026-12-13)

Alap: `8b373ccbccd99f9b4bb2b3979c1d7ab524959f5e` (v1.4).

Minden teszt fiktív adatokkal, helyi offline Chromium/Playwright és független OpenCV dekóder segítségével készült. A böngészős teszt az azonos források inline összeállítását használja. Az ECI figyelmeztetése mellett a dekódolt magyar, angol, német és kínai szöveg pontosan egyezett.

- `python tests/test_stickers.py`: **PASS**. 20 új stílus × 4 forma = 80 méret- és QR-visszaolvasási teszt. 80/80 kivágott QR és 80/80 teljes matrica visszaolvasása. Szükség esetén a teszt ugyanazt az SVG-t nagyobb raszterfelbontáson olvassa. Négy nyelv és új arculat kiválasztása. Saját JPEG háttér 100% erősséggel, 70×45 mm SVG és 1654×1063 px, 600 DPI PNG teljes visszaolvasása. .ecc projekt visszatöltés, 20/40 választható stílus, hibás format/style elutasítása, változatlan NFC-adat. Nem volt HTTP-kérés vagy JS futási hiba.
- `python test_browser.py`: **PASS**. Mind a 40 korábbi kártya/matrica-alapváltozat, négynyelvű PNG, méretpontosság, túlcsordulás, NFC, kép, projekt, hátlap, A4 elrendezés, szövegimport és adatlap.
- `node tests/nfc.test.js`, `node tests/nfc-profiles.test.js`: **PASS**, 48 exportprofil változatlan.
- `node --check assets/*.js`: egyenként PASS.
- A bilétakészítő és a QR/NFC motor fájljai változatlanok. Nem futott újra külön fizikai/biléta teszt.

A két sikertelen indítási kísérlet a futtató eszköz nem támogatott streaming paraméterére vonatkozott, nem a programra. A szinkronizált futtatás sikeres. A katalógus vizuális ellenőrzése megtörtént; fiktív QR-kódokat tartalmaz, nem gyártási jóváhagyás.

**Nyitott:** fizikai nyomtatás, gravír, sisakra ragaszthatóság, Android/iPhone és más böngészők, fizikai NFC writer, élő Pages. A 40 mm-es QR-keret és 300 UTF-8 byte limit megmaradt. Az eredmény nem orvostechnikai tanúsítás.
