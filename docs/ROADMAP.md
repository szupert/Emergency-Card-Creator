# Roadmap · v2.0

## Elkészült és szoftveresen ellenőrzött

- [x] Hat nyelv, 20 × 20 tematikus jelenet, 6 kiemelt jelenet és 38 figurás minta.
- [x] Elő- és hátlapi vászon, átlátszó hátlap, 0–3 gyorslink. QR-méret frissítése és hosszú adat jelzése.
- [x] Offline QR-képbeolvasás a csomagolt jsQR-rel, NDEF szövegfájl, választható mezőimport a meglévő elrendezés megtartásával.
- [x] Opcionális jelszavas .ecc projekt, külön ellenőrzött téves jelszóval.
- [x] Közvetlen PDF-export képalapú A4 oldalakkal, hosszú vagy rövid él szerinti fordítás és kétirányú eltolás.
- [x] 48 NFC-profil és NDEF szoftverteszt.

- [x] Állítható papírméret és térköz, rétegműveletek, vágókontúr és NFC-szöveg ellenőrzése.

## Ellenőrizendő

- [ ] A 400 háttér nagy felbontású cseréje külön kiadásban.

- [ ] Fizikai nyomat, kétoldalas illesztés, kínai betűk, telefonos beolvasás.
- [ ] Valódi NFC-írás és visszaolvasás. Web NFC hiányában az NDEF fájl használható.
- [ ] Valódi Android és iOS, Safari, Firefox, érintéses vászon.

## További ötletek

- [x] Több családtag egy projektben, vCard import/export és telepíthető webalkalmazás.
- [ ] Opcionális frissítési emlékeztető.
- [x] Külön nyomtatási mezőválasztás, saját logó, szabad matricaméret és Code 128 méretvizsgálat.

## NFC kisüzem
- [ ] ACR122U PC/SC hardver próba + NTAG216 CC ellenőrzés.
- [ ] JSON job import, NDEF/TLV írás és visszaolvasás; config/lock oldalak érintetlenek.
- [ ] 100 db gyártási log, hibás kártya jelölése, telefonos ellenőrzés.
- [ ] DESFire Type 4 külön driver, csak igazolt igény esetén.

## Opcionális jövő
- [ ] Online PHP profil biztonsági felülvizsgálata, adatvédelem, valódi szerver; SMITH hitelesített API integráció.
- [ ] Wallet integráció külön megvalósíthatósági vizsgálattal.

A QR nem függ ezektől. Ne tárolj személyes vészadatot GitHub Pages-en.

## v1.4 — új checkpoint
- [x] Pet és csomagbiléta, hét kereskedelmi névleges méret, gravír és nyomtatási SVG/PNG, külön QR, 4 nyelv.
- [x] 48 NFC/HF RFID logikai exportprofil, Type 4 NLEN, manuális kapacitás, régi v1 NTAG TLV/job kompatibilitás, digitális regresszió.
- [ ] Fizikai bilétaméret/furat/gravír és NFC antenna teszt. A választott ACR122U + NTAG216 első writer prototípus. Új kártyacsaládokhoz adapter és fizikai read-back, csak szükség szerint. LF/UHF nem támogatott NDEF-ként.

## v1.5 — matricakatalógus
- [x] 20 új, matrica-specifikus arculat; 40 matricaválasztás és 20 bankkártyaválasztás. Négy forma, saját háttér, négy nyelv, régi projektek betöltése.
- [x] 80 új alak/stílus digitális QR-visszaolvasás és korábbi regresszió PASS; kutatási és gyártási jegyzetek: `STICKERS.md`, `TEST_RESULTS_V1.5.md`.
- [ ] Fizikai matrica, ragasztó/anyag, QR-olvasás készüléken; továbbra is következő önálló fejlesztési egység az NFC writer.

## v1.6 — tematikus matricák
- [x] 100 új saját vektormotívum, 10 témacsoport, 140 matricastílus összesen; 20 bankkártyastílus változatlan.
- [x] 400/400 új alak-stílus teljes képes QR-visszaolvasás, v1.5 és alapregresszió PASS; részletek: `TEST_RESULTS_V1.6.md`.
- [ ] Fizikai matrica és NFC writer ellenőrzés.

## v1.7 — 500 matricastílus
- [x] 360 új eredeti vektorstílus, 18 új csoport, 90 motívum × 4 grafikai feldolgozás; 20 bankkártya változatlan.
- [x] Tematikus kereső, négy nyelv, négy forma, 40 mm QR és saját háttér támogatása.
- [x] 1440/1440 SVG ellenőrzés, 360/360 ajánlott alak visszaolvasása, 72 katalógusminta.
- [ ] Teljes új integrációs regresszió és fizikai beolvasás/nyomtatás. A korábbi NFC hardveres feladat változatlan.

## v1.8 — karakteres, formavágott matricák
- [x] 8 külön kompozíció és saját körvonal, 508 matricastílus; 40 mm QR, átlátszó SVG/PNG, helyi háttér.
- [x] Célzott 8/8 digitális QR-visszaolvasás/kontúr, .ecc és NFC tesztek.
- [ ] Teljes integrációs regresszió, fizikai nyomtatás és vágás. Következő kreatív bővítés: egyedi illusztráció, ne színvariációk szaporítása.
