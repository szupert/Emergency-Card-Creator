# v1.4 digitális QA — 2026-12-13

Stabil v1.3 alap: b4521f28079e754875a02334eccafa496fba7fde. Az `assets/app.js`, `assets/qrcode.min.js` és `assets/i18n.js` blobjai változatlanok. A bilétamodul külön HTML/CSS/JS oldal. A közös `nfc.js` az eredeti NDEF kódolót használja; a chipprofilok és az UI bővültek. Csak fiktív adatok.

## PASS (lefuttatva)
- `node tests/nfc.test.js`: 120 régi NDEF roundtrip; eredeti TLV-határok és URI-rekordsorrend.
- `node tests/nfc-profiles.test.js`: 48 exportprofil, minden profil mérethatár, overflow tiltás, logikai/Type2/Type4 reprezentáció, manuális kapacitás hiánya és hibás értéke, Type4 NLEN16 független byte-ellenőrzés, nem támogatott LF/UHF chipek elutasítása.
- `python test_browser.py`: 40 eredeti kártya/matrica QR, 4 nyelv, SVG/PNG/TXT/A4, NDEF, saját háttér, projektfájl, hátlap, hibakezelés — mind PASS. Nincs HTTP(S) kérés és JS futásidejű hiba a tesztben.
- `python tests/test_tags.py`: pet/luggage, 7 névleges méret; tényleges SVG bounding box a tervezett biztonsági szövegterületen belül; SVG a megfelelő mm méretben, furat/kontúr nélkül gravír mód; PNG méret és 600 DPI metadata; 4 nyelv QR és NDEF független visszaolvasás (HU, EN, DE, zh-CN), hibás telefon és hosszú név, kapacitástúllépés, 4. típusú NLEN fájl, 5. típus logikai export (nincs raw blokk), nyomtatási DOM mm, visszafelé kompatibilis .ecc betöltés (v1.3 új mező nélkül, v1.4 manuális kapacitással). Nincs HTTP(S) kérés és JS runtime hiba.
- QR OpenCV dekóder ECI-figyelmeztetést adott, de a vizsgált tartalom karakterpontosan egyezett.
- A sok egymást követő letöltést egy Chromium tesztmunkamenetben az automatizálás időnként nem érzékelte (download event timeout, JS hiba nélkül); az eseménykezelő közvetlen hívása sem oldotta meg. Új, méretenként izolált offline contextben az összes valódi letöltés PASS. A gyökérok nincs véglegesen igazolva; a nagy számú, gyors egymásutáni letöltés külön valós felhasználói tesztje hátravan. Nem ismételtünk változatlan buildet.

## Nem igazolt
Valódi lézergravír, nyomtató, furat/blank méret tolerancia, NFC írás és antenna fémnél, Android/iPhone gyári olvasók, Firefox/Safari natív file:// és kínai betűkészlet minden rendszerben. A Chromium teszt az egymás mellé csomagolt források inline összefűzését futtatta offline; nem állítjuk, hogy a file:// navigációt vagy GitHub Pages-t teszteltük. Az új chipprofilok digitális exportot biztosítanak; sem az ACR122U hardver, sem a többi chip nincs fizikailag jóváhagyva.
