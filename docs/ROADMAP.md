# Emergency Card Creator · Ütemterv

**v2.9.5 · 2026. december 17.** · [Használati útmutató](../README.md) · [Képes bemutató](Frakciok.md) · [Tesztjegyzőkönyv](TEST_RESULTS_V2.9.md)

## A v2.9.5 újdonságai

- [x] A fotómatricák QR-mérete és pozíciója állítható. A mérettartomány 40–220%, a projektfájl megőrzi a beállításokat.
- [x] A kör alakú automatikus QR-motívumok teljesebb kitöltése, a tényleges adatmodulok levágása nélkül.
- [x] A képpár- és bemutatóminták méretének finomhangolása, visszaolvasási tesztek.

## A v2.9.4 újdonságai

- [x] 10 további képbe illesztett QR-motívum, összesen 48 fotófigurával.
- [x] Hat témakör a matrica- és kártyaválasztóban, külön Rick és Morty ihletésű csoporttal.
- [x] Az új minták digitális QR-visszaolvasási próbája mindkét formátumban.

## A v2.9.2 és a v2.9.3 újdonságai

- [x] Az első öt, majd a további 33 fotómatricán a kód a felszerelésbe vagy a figura által tartott tárgyba kerül.
- [x] Automatikus és kézi megjelenés, valamint korábbi grafika a régi mentésekhez.
- [x] Az új képek csoportonként töltődnek be. A teljes letöltött mappa internet nélkül is használható.
- [ ] Nyomtatott matricák tesztelése több telefonnal és különböző felületű matricapapírokon.

## A v2.9.1-ben elkészült

- [x] Egyoldalas A4-es PDF 1–5 visszahajtható kártyával, vágójelekkel, hajtásjelöléssel és 50 mm-es ellenőrző vonallal.
- [x] Öt összeillő elő- és hátlap, a jelenetbe illesztett QR-kóddal. [Bemutatóív fiktív adatokkal](v291-fold.jpg)
- [x] Az előlapi QR helyi ellenőrzése hozzáadáskor. A bemutató PDF mind az öt kódjának szövege 200, 300 és 600 dpi-s digitális próbán egyezett.
- [ ] Fizikai nyomtatási próba és a visszahajtott kártyák ellenőrzése több telefonnal.

## A v2.9-ben elkészült

- [x] Az elő- és hátlapi vásznon görgővel és két ujjal is méretezhetők az elemek. A mágneses igazítást középvonalak segítik.
- [x] Külön választható QR-szín, háttér és átlátszóság mindkét oldalon. Az automatikus kontrasztjavítás kikapcsolható. A színválasztó a matricákhoz is elérhető.
- [x] A kedvencek és legfeljebb 20 előlapi elrendezés külön mintatárba menthető. A JSON-fájlba nem kerülnek személyes adatmezők, saját képek vagy logók.
- [x] Kalibrálható nyomtatási előnézet a kétoldalas kártyához és a matricákhoz. A saját képek felbontásjelzése követi a nagyítást.
- [x] 17 frakcióhoz 29 előlap. A három új jelenet az Őszi Kordon, a Hajnali köd és a Jantar labor.
- [x] Az adatok frissítéséhez letölthető naptáremlékeztető (`.ics`).

## Képgaléria

- [x] A korábbi 400 hátteres feladat elkészült. A galéria 28 témájában témánként 20, összesen 560 különböző képfájl található. Mindegyik legalább 1558 képpont széles és 994 képpont magas. A 2022 × 1275 képpontos PNG az export mérete.

## Digitális próbák

| Ellenőrzés | Eredmény |
|---|---|
| Teljes frakciókártyák QR-tartalma | 29/29 egyezés |
| Hatnyelvű mintaszövegek | 84/84 egyezés |
| Független visszaolvasás ZXing-C++ használatával | A fenti próbákból kiválasztott 24/24 PNG egyezett |
| Szerkesztés és mentés | Egy v2.8-as projekt betöltése, v2.9-es mentés és visszatöltés, mintatárimport és szimulált kétujjas nagyítás sikerült |

## Következő ellenőrzések

- [ ] Kétoldalas nyomtatás 100%-os méretben, az oldalak illesztése, kínai betűk, ívelt matricák, telefonos beolvasás gyenge fényben.
- [ ] Android és iPhone érintőképernyős próba, Safari és Firefox ellenőrzése.
- [ ] Fizikai NFC-címke írása és visszaolvasása.
- [ ] Micro QR és rMQR olvasókompatibilitása, további kép-, méret- és átlátszóság-kombinációk.

## Korábban elkészült funkciók

- [x] Hat nyelv, 28 × 20 tematikus jelenet, 6 kiemelt jelenet és 38 figurás minta.
- [x] Elő- és hátlapi vászon, átlátszó hátlap, 0–3 gyorslink. QR-méret frissítése és hosszú adat jelzése.
- [x] Offline QR-képbeolvasás a csomagolt jsQR-rel, NDEF szövegfájl, választható mezőimport a meglévő elrendezés megtartásával.
- [x] Opcionális jelszavas .ecc projekt, külön ellenőrzött téves jelszóval.
- [x] Közvetlen PDF-export képalapú A4 oldalakkal, hosszú vagy rövid él szerinti fordítás és kétirányú eltolás.
- [x] 48 NFC-profil és NDEF szoftverteszt.
- [x] Állítható papírméret és térköz, rétegműveletek, vágókontúr és NFC-szöveg ellenőrzése.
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
