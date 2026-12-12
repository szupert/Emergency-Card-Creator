# ECC v1.3 — digitális tesztjegyzőkönyv

Dátum: 2026-12-12. Alap: v1.2 / `38f438908a495283fec77637b0a076d78c888352`.
Minden teszt fiktív adatokkal történt; a GitHubba nem kerülnek személyes mentések vagy nyomatok.

## Ellenőrzött (PASS)
- `node --check` a módosított JS modulokon; a v1.2 NDEF/TLV regresszió (NTAG213/215/216, rekordhossz, UTF-8, sorrend és kapacitás).
- A korábbi Chromium/Playwright tesztek újrafutottak: 4 nyelv, 40 sablon, 40 mm QR, 600 DPI PNG, SVG/TXT, kép, matricaformák, telefonháttér, NFC export és hibakezelés.
- `.ecc` projektfájl visszatöltése: adatok, QR/NFC kapcsolók, nyelv, stílus, méret, háttérkép, NFC URL és hátoldali beállítások. A QR/NFC szöveg egyezett. A JPEG a meglévő helyi raszterizálón ismét átmegy.
- Érvénytelen sablon és nem engedélyezett SVG-képadat elutasítása: a meglévő kártya megmaradt.
- Szöveges QR összevetése: egyezés / eltérés. Négy nyelven a valódi, OpenCV által visszaolvasott QR szöveg visszaimportálása; a korábbi ICE1 formátum és az O+ / 0+ jelölés kezelése. Ismeretlen mezőnél nincs részleges import.
- Külön hátoldal: három HTTPS QR (Facebook/YouTube/Instagram), mindhárom önálló dekódolása; az offline előlap változatlan. JavaScript URL elutasítása; SVG és 2022 × 1275, 600 DPI PNG export. A kritikus figyelmeztetés külön megadható, nem kerül automatikusan az offline QR-ba.
- A4 elő-/hátlap ismétlés, vágásjelek, méret, túl nagy példányszám elutasítása. A bankkártyából 8 darab/ív fér a választott margókkal. A4 QR-adatlap külön nyomtatható.
- A ténylegesen előállított A4 PDF 1 oldal, 8 kártya; egy QR-t 600 DPI-s rasterből visszaolvastunk. Nyomdai duplex illesztés nincs hitelesítve.
- Nem történt HTTP(S) kérés és nem volt JS futásidejű hiba a hálózat nélküli, inline Chromium tesztben.

## Hibajavítási checkpoint
Az első A4 próba felesleges üres második oldalt generált. A nyomtatási konténer pozícióját, magasságát és az SVG blokkos megjelenítését javítottuk. A teszt számlálója egy Playwright evaluate mellékhatás miatt hibásan indult: a stubot blokkfüggvényben, explicit nullázással állítjuk be. A teljes regresszió második körben PASS, a nyomtatott PDF egyoldalas.

## Korlátok / nincs igazolva
- Böngészőbe épített `BarcodeDetector`: csak ahol rendelkezésre áll, a natív képdekódolás a jelen Chromium környezetben nem elérhető. A bemásolt QR-szöveg ellenőrzése és importja működik. Univerzális, helyben csomagolt képdekóder külön feladat.
- Az `.ecc` fájl nincs titkosítva; nincs automatikus mentés, adatküldés vagy felhő. A felhasználó maga védi a fájlt.
- PDF a böngésző nyomtatási funkciójával menthető, nem közvetlen PDF könyvtárral. A fizikai nyomtatás, különböző eszközök QR-kamerája, Safari/Firefox, CJK betűkészletek, GitHub Pages és ACR122U írás továbbra is tesztelendő.

## Reprodukálás
`node tests/nfc.test.js` és `python test_browser.py`. Python: playwright, opencv-python (vagy headless), numpy, Pillow. Chromium helye `CHROMIUM_PATH`. A tesztfájlok kizárólag helyi QA-kimenetek.
