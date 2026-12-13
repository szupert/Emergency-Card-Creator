# Emergency Card Creator

**Ingyenes, offline működő vészkártya-készítő.**

**Dokumentáció nyelve / README language:**
🇭🇺 **Magyar (alapértelmezett)** · 🇬🇧 [English](docs/README.en.md) · 🇩🇪 [Deutsch](docs/README.de.md) · 🇨🇳 [简体中文](docs/README.zh-CN.md)

**A weboldal alapnyelve magyar.** A jobb felső nyelvválasztóval angol, német vagy egyszerűsített kínai felületre lehet váltani. Az így készülő QR szövege és a kártyafeliratok is a kiválasztott nyelvet használják.

**Készítői jelzés:** Powered by Kisstontour.

## Mire használható?

- Bankkártyaméretű (**85,60 × 53,98 mm**) vészhelyzeti kártyák készítése.
- A QR-kód **több soros, olvasható szöveget** tartalmaz, **nem webcímet**.
- Helyben futó, külön szerver és regisztráció nélküli generátor.
- 20 bankkártya- és 140 matricaváltozat, 40 × 40 mm-es QR-kóddal.
- SVG, 600 DPI PNG, csak QR PNG, TXT export és 1:1 méretű nyomtatás.
- 10 további vészadatmező, külön QR/NFC kapcsolók, saját helyi háttérkép, négy matricaforma és 1080 × 1920 telefonháttér.
- NFC-programozási export: NDEF, Type 2 TLV, HEX és íróprogram JSON; NTAG213/215/216 pontos kapacitásfigyeléssel. Az USB-s fizikai írás külön fejlesztés.
- A generálás közben a beírt személyes adatokat nem küldjük szerverre.

- Szerkeszthető helyi `.ecc` projektfájl, beolvasott QR-szöveg ellenőrzése és visszaimportálása.
- Opcionális hátoldali figyelmeztetés, külön Facebook/YouTube/Instagram HTTPS QR-kódok, SVG/600 DPI PNG.
- A4-es többpéldányos nyomtatás vágásjelekkel, külön elő-/hátlap és nagybetűs QR-adatlap.


## Új v1.6 — 100 tematikus matrica

A Matrica kivitelben 10 új témacsoport, csoportonként 10 saját vektormotívum: játékok (STALKER, Metro 2033, Most Wanted, Fallout, Cyberpunk stb.), katonai/taktikai, rendőr/mentés, vicces/rajzfilmes, motoros/stunt, állatok, utazás/sport, ikonok és prémium/geometria. A játék- és szolgálati témák saját, nem hivatalos grafikák; a rajzfilmes szivacs eredeti figura. Összesen 140 matrica, négy forma, 40 mm QR. A bankkártyák 20 arculata és a 48 NFC exportprofil változatlan. [Tesztjegyzőkönyv](docs/TEST_RESULTS_V1.6.md).

## v1.5 — 20 további matricastílus

A **Megjelenés → Kivitel: Matrica → Új matricastílusok** csoportban 20 új, felhasználáshoz tervezett arculat (sisak, motoros, kerékpár, túrázás, vízi/repülősport, autó, munkavédelem, utazás, egészségügyi figyelmeztetés, fekete-fehér gravír). Összesen 40 matricastílus, négy alak (65 mm kör, 60 × 60, 70 × 45 és 80 × 80 mm), saját háttérkép, 40 mm QR. A bankkártyák 20 arculata és az NFC-export változatlan. Az új arculatok .ecc projektbe menthetők. [Nemzetközi inspiráció és gyártási korlátok](docs/STICKERS.md) · [v1.5 QA](docs/TEST_RESULTS_V1.5.md).

## v1.4 — kisállat- és csomagbiléta, NFC/HF RFID

A fejléc **Bilétakészítő** linkje a [tags.html](tags.html) oldalra visz. Kisállatbilétára csak gazda neve, telefonszáma, kisállat neve kerül; csomagbilétára név és telefonszám. Hét kereskedelmi névleges méret (Ø30/38, 38×25 és 50×36, 75×30/80×40/90×50 mm), méretpontos SVG/600 DPI PNG és nyomtatás, külön QR. A furat és a kontúr csak előnézeti segédvonal.

A két generátor 48 választható NFC/HF RFID **exportprofilt** kezel (NTAG, Ultralight, DESFire, ICODE, ST25, Classic, FeliCa, generic). A régi NTAG213/215/216 v1 TLV-job változatlan; a többi chipnél logikai NDEF vagy Type4 NLEN + NDEF, ellenőrzött kapacitással. Nem közvetlen írás, nincs UID/EPC export. ISO15693-hoz megfelelő NFC-V olvasó szükséges; LF/UHF/állati implantátum nem támogatott NDEF-ként. [Biléták és méretek](docs/TAGS.md) · [NFC](docs/NFC_EXPORT.md) · [v1.4 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.4.md).

## Gyors indítás

1. Töltsd le a GitHub-projektet.
2. Nyisd meg az `index.html` fájlt böngészőben.
3. Válassz nyelvet, és elsőként **kitalált tesztadatokkal** próbáld ki.
4. Generáld le, majd töltsd le SVG/PNG formátumban vagy nyomtasd ki 100%-os méretben.
5. A QR-kódot ellenőrizd egy másik telefonnal, kikapcsolt internetkapcsolat mellett.

Az összes szükséges statikus összetevő helyben található: `index.html`, `assets/app.js`, `assets/i18n.js`, `assets/style.css`, `assets/qrcode.min.js`, `assets/nfc.js`, `assets/extensions.js`, `assets/project-tools.js`, `assets/sticker-templates.js`, `assets/sticker-collection.js`, `assets/nfc-ui.js`.

## Adatvédelem és biztonság

A QR-kódban található adatok **bárki számára kiolvashatók**, így a TAJ és az egészségügyi információk megadása opcionális. A saját megadású vércsoport nem helyettesíti az orvosi ellenőrzést. A natív telefonos QR-olvasók eltérően jeleníthetik meg a szöveges tartalmat, ezért minden kész kártyát fizikailag is tesztelni kell.

## Minta

A GitHubon csak a tulajdonos **Kisstontour** motoros mintakártyája szerepel: `examples/Kisstontour_own_card.svg` (a korábban nyilvánosan megadott UPM-831 rendszámmal). A látványterven lévő QR nem ellenőrzött, éles vészhelyzeti QR-kód. Valódi más személy egészségügyi adatait nem tároljuk a nyilvános repositoryban.

## Fejlesztői dokumentáció

- [v1.6 matrica tesztjegyzőkönyv](docs/TEST_RESULTS_V1.6.md)

- [v1.5 matrica tesztjegyzőkönyv](docs/TEST_RESULTS_V1.5.md)
- [Matricák és nemzetközi inspiráció](docs/STICKERS.md)

- [v1.3 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.3.md)

- [v1.2 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.2.md)
- [Nemzetközi funkciókutatás](docs/RESEARCH.md)
- [NFC-export és writer interfész](docs/NFC_EXPORT.md)
- [v1.1 tesztjegyzőkönyv](docs/TEST_RESULTS.md)

- [AI-átadás / START_HERE_AI](docs/START_HERE_AI.md)
- [Fejlesztési terv](docs/ROADMAP.md)
- [Architektúra](docs/ARCHITECTURE.md)
- [Biztonság és adatvédelem](docs/SECURITY.md)
- [Nyelvek / i18n](docs/I18N.md)
- [Külső könyvtárak](THIRD_PARTY_NOTICES.md)

JavaScript-szintaktikai ellenőrzés:

```bash
node --check assets/app.js
node --check assets/i18n.js
node tests/nfc.test.js
node tests/nfc-profiles.test.js
python test_browser.py
python tests/test_tags.py
python tests/test_stickers.py
python tests/test_collection.py
```

**Projektállapot:** v1.6 — 20 bankkártya, 140 matricastílus, 7 bilétaméret, 48 NFC exportprofil. 400/400 új alak-stílus és korábbi regresszió PASS. Fizikai NFC-írás, nyomtatás, készülékes QR, gravír és Pages még nem igazolt.

**Licenc:** a QRCode.js MIT-licencű; a saját projekt forráskódjához még nincs kiválasztott nyílt forrású licenc.
