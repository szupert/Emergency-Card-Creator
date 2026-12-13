# START HERE — Emergency Card Creator

Repo: `szupert/Emergency-Card-Creator` · v1.7 / 2026-12-13. v1.1 alap: `a496973a54b8`.

## Lezárt alapelvek
Ingyenes, statikus, offline generátor. Nincs regisztráció, adatküldés, tracker. HU alapnyelv, EN, DE, zh-CN. Nyomtatott QR = olvasható többsoros szöveg, online URL nélkül. M  hibajavítás, 40 mm QR védősávval, 300 UTF-8 byte felső határ. Nincs logó a kódban, nincs néma csonkolás. Valós egészségügyi adatok és más személy kártyája nem kerülhet a publikus GitHubra. Csak a korábbi Kisstontour saját illusztráció megengedett. A felhasználó által kitöltött adatok önbevallásként kezelendők.

## v1.2-ből megőrzött működés
- `index.html`, `assets/app.js`, `assets/style.css`, `assets/i18n.js`, `assets/qrcode.min.js`: v1.1 mag; 20 bankkártya + 20 matrica téma, 85.6×53.98 mm, SVG/PNG 600 DPI/TXT/1:1 print.
- `assets/extensions.js`: 10 további adatmező (2 ICE kontakt, betegségek, gyógyszerek és dózis, implantátum, nyelvek, biztosítás, jármű, megjegyzés, ellenőrzési dátum); QR/NFC mezőválasztás, a TAJ/vércsoport/allergia külön letiltható, nyomtatott mezők a QR kiválasztását követik. Üres indulás, kézi demo, törlés.
- Saját JPG/PNG/WebP háttér helyi raszterizálása 1600 px-re, képillesztés, opacity, bankkártya és matrica, 4 önálló matricaforma (65 mm kör, 60 mm négyzet, 70×45 mm, 80 mm négyzet); a QR és a szöveg alatti kontraszt védett. Telefonháttér 1080×1920 PNG.
- `assets/nfc.js`: önálló pure JS NDEF motor; 3 rekordsorrend, opcionális URI; gyári CC Type 2 TLV keret: NTAG213 144, NTAG215 496, NTAG216 872 byte. 888 B nyers user memory ≠ 872 B NDEF data area. NDEF.bin, Type2 TLV page04.bin, HEX, `ecc-nfc-job/v1` JSON. Nincs közvetlen írás vagy zárolás.
- `tests/nfc.test.js`, `test_browser.py`: digitális tesztek PASS. Részletek: [TEST_RESULTS_V1.2.md](TEST_RESULTS_V1.2.md). Kutatás: [RESEARCH.md](RESEARCH.md). Íróprogram interfész: [NFC_EXPORT.md](NFC_EXPORT.md).

## Fizikai NFC-feladat (továbbra is nyitott)
ACR122U + NTAG216 fizikai writer prototípus a JSON job interfészhez, saját üres tesztkártyán: PC/SC azonosítás → CC és chip ellenőrzés → kizárólag user area írás → byte-pontos visszaolvasás → PASS. Fizikai írás előtt a kártya tesztelendő; lock/config/UID érintetlen. Párhuzamosan a tulajdonos tesztelheti a nyomtatott QR-t, Android/iPhone és telefonháttér. GitHub Pages telepítést nem tekintjük ellenőrzöttnek. A régi PHP v3 online profil és SMITH integráció későbbi, opcionális modul.

## Korlátok / anti-loop
A GitHub-publikáció és a digitális tesztek nem fizikai vagy orvostechnikai minősítések. iPhone háttérolvasása URI-t keres. Nem garantálunk natív offline NFC szöveg UI-t. Minden sikertelen próbát dokumentálj; két célzott sikertelenség után gyökérok elemzés. Működő részeket ne auditáld újra bizonyíték nélkül; PASS után checkpoint.

## v1.3 checkpoint (2026-12-12)
- Új modul: `assets/project-tools.js`. Explicit `.ecc` JSON mentés/betöltés, háttérkép és csatornabeállításokkal; bemásolt QR-szöveg összevetése és importja (HU/EN/DE/zh-CN és legacy ICE1); natív képbeolvasás csak támogatott böngészőn.
- Nyomdai eszközök: A4 többpéldányos nyomtatás vágásjelekkel, A4 QR-adatlap, külön hátoldal kritikus felirattal és három HTTPS közösségi QR-ral; hátlap SVG/600 DPI PNG, külön A4 nyomtatás.
- Minden v1.2 regresszió és v1.3 új digitális teszt PASS; lásd `TEST_RESULTS_V1.3.md`. Fizikai validálás továbbra is függőben. A `.ecc` mentés jelenleg titkosítatlan.
- A QR képfeltöltés natív API-ja a teszt-Chromiumban hiányzik. Nincs hálózati függőség, a bemásolási út működik.
- Következő: a felhasználó tényleges eszközén nyomtatott QR és NFC ellenőrzés; ACR122U writer prototípus, valamint univerzális offline QR dekóder külön modulban. A további roadmap nem tekinthető megvalósítottnak.

## v1.4 checkpoint — biléták és NFC/HF RFID exportprofilok
- Új `tags.html`, `assets/tags.js`, `assets/tags.css`: különálló pet/luggage generátor, csak gazda neve, telefon, pet név (luggage két mező), 7 kereskedelmi névleges méret, négy arculat, SVG/600 DPI PNG/1:1 print, külön valódi QR. Szöveg nem csonkolható; nincs automatikus QR a kis felületre. Furat/contour csak előnézeti guide. Nincs személyes adat mentése. HU/EN/DE/zh-CN. Lásd `TAGS.md`.
- `assets/nfc-ui.js` és kibővített `assets/nfc.js`: 48 exportprofil. A régi 3 NTAG `ecc-nfc-job/v1` raw TLV változatlan. Új `v2`: Type 4 NLEN16, Type 1/2/3/5/Classic logikai NDEF, manuális mért kapacitás (kivéve gyári 424 NDEF-fájl). Nincs hardverdriver, UID/EPC/config/lock írás. A 125/134 kHz és UHF nem NDEF. Type 5 külön ISO15693 olvasó. NTAG216 + ACR122U lezárt alap hardverdöntés. A `.ecc` v1 schema új opcionális `nfc-size` mező, régi fájlokat üres értékkel migráljuk. A v1.3 app.js/QR motor/i18n blobok érintetlenek.
- Regresszió: `node tests/nfc.test.js`, `node tests/nfc-profiles.test.js`, `python test_browser.py`, `python tests/test_tags.py` PASS. Lásd `TEST_RESULTS_V1.4.md`. Digitális eredmény, nem hardver- vagy orvostechnikai tanúsítás.
- Következő: a kiválasztott ACR122U + NTAG216 PC/SC writer saját üres kártyán; NFC export v1 olvasása, CC és jogosultság ellenőrzése, célzott írás/visszaolvasás. v2 profilokhoz külön adapter a fizikai kártya/protokoll ismeretében. Egy konkrét bilétanyomat fizikai méret- és telefonos próba. GitHub Pages, fizikai NFC, univerzális offline QR-képdekóder továbbra is nyitott.

## v1.5 checkpoint — 20 új matricastílus (2026-12-13)
- `assets/sticker-templates.js`: 20 eredeti, csak matricához választható SVG-minta; a korábbi 20 matrica és 20 bankkártya megmaradt. Új stílusok: 40 matricaválasztás, 20 bankkártyaválasztás. 4 fizikai forma (65 mm kör, 60×60, 70×45, 80×80); automatikus ajánlott forma. 40 mm QR teljes védősávval, fehér/fekete, max 300 UTF-8 byte. Saját háttér lokális, a feliratok és QR kontrasztja védett.
- `assets/app.js`: formátumtól függő stíluslista, külön renderadapter; meglévő kártya- és régi matrica-renderelők érintetlenek. `project-tools.js`: új, matrica-specifikus stílus visszatöltése a formátum előzetes beállításával; nincs új .ecc schema. A QR- és NFC-motor, az i18n forrás, a biléta és a régi háttérkezelő változatlan.
- Célzott globális inspiráció és méretek: `STICKERS.md`. Digitális tesztek: `TEST_RESULTS_V1.5.md`: 80/80 új alak-stílus QR és teljes matrica; teljes korábbi Chromium regresszió, 48 NFC profil PASS. Fizikai tesztek továbbra is nyitottak. Katalógus a felhasználónak helyi, fiktív adatokkal, nem személyes példa a repóban.
- Következő: a kiválasztott NTAG216/ACR122U writer prototípus és fizikai read-back (valós hardveren); kinyomtatott kártya és matrica beolvasása külön készülékeken. Az új stílusok miatt a hardver nem változik. Kérdés nélkül ne módosítsd a működő renderelőket.

## v1.6 checkpoint — 100 új motívum
- `assets/sticker-collection.js`: 100 új eredeti vektormotívum 10 témacsoportban, összesen 140 matrica, 20 bankkártya. Mind a négy forma, saját háttér és négy nyelv. Nem hivatalos játék- vagy szolgálati grafika. A QR/NFC motor, a biléta és a korábbi renderelők változatlanok.
- PASS: 400/400 teljes matricaképből QR-visszaolvasás (100 × 4), 80/80 korábbi v1.5 kombináció, teljes böngészős alapregresszió, 48 NFC exportprofil, SVG/PNG 600 DPI és .ecc visszatöltés. Lásd `TEST_RESULTS_V1.6.md`.
- Az első hosszú teszt a futtatási időkorlátba ütközött; három kisebb csoportban befejezve. A fizikai QR/nyomtatás és NFC-írás nem igazolt. Következő: a kiválasztott ACR122U + NTAG216 writer, valódi read-back.

## v1.7 checkpoint — 500 matricastílus
- `assets/sticker-extreme.js`: 90 eredeti, külön SVG-motívum, négy grafikai kezelés, 18 témacsoport, 360 új azonosító. 500 matrica + 20 kártya; négy forma, 40 mm QR, helyi saját háttér. Kereső külön segédvezérlő, nem része az .ecc sémának. Régi azonosítók és QR/NFC-kódolók változatlanok.
- Tényleges QA: 1440/1440 SVG szerkezet/méret, 360/360 teljes ajánlott alak QR (egy konkrét neon mandala téglalap QR-oldal javítása után), 72/72 minta, 4/4 háttér/nyelvi felirat. Az első hosszú teszt időkorlátba ütközött, ezért a fennmaradó csoportok külön futottak. Teljes app integrációs regressziót még futtatni kell; nem tekintjük fizikai tesztnek. Lásd `TEST_RESULTS_V1.7.md`.
- Következő: a kiválasztott ACR122U + NTAG216 writer, valós kártyán visszaolvasás, nyomtatott QR fizikai teszt. Meglévő motorokat ne módosítsd új bizonyíték nélkül.

## v1.8 checkpoint — karakteres, formavágott kompozíciók
- A felhasználó túl ismétlődőnek találta a v1.7 négy grafikai kezelését. Ne növeld a darabszámot pusztán színezéssel. Nyolc saját, teljes alakos illusztráció külön modulként: `assets/sticker-characters.js`, dc- azonosítók. Robot táblát tart, matrózkacsa ráül, szivacs ölel, stunt motor, zóna maszk, bakelit, csillag, UFO. A teljes választék 508 matrica, 20 kártya, a régi azonosítók megtartva. Négy nyelv, saját háttér, .ecc schema változatlan. Új körvonal, rögzített saját méret, az alakválasztó csak ezeknél letiltott. QR 40 mm, utolsóként kirajzolva; SVG/PNG átlátszó külső rész. Nincs vágógép-driver.
- Célzott QA 8/8 teljes kép + kontúr, PNG/SVG, kép és .ecc, 4 nyelv, NFC PASS. A teljes 508-as integrációs teszt nincs lefuttatva: a változatlan 100-as v1.6 modul helyi letöltése DNS-hiba miatt elmaradt. Lásd `TEST_RESULTS_V1.8.md`. A teljes GitHub-fa megtartja azt. Következő: a teljes repo integrációs regresszió és egy valós nyomat/vágás; további illusztráció csak egyedi kompozícióval. NFC writer feladat változatlan.
