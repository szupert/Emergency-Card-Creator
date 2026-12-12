# START HERE — Emergency Card Creator

Repo: `szupert/Emergency-Card-Creator` · v1.2 / 2026-12-12. v1.1 alap: `a496973a54b8`.

## Lezárt alapelvek
Ingyenes, statikus, offline generátor. Nincs regisztráció, adatküldés, tracker. HU alapnyelv, EN, DE, zh-CN. Nyomtatott QR = olvasható többsoros szöveg, online URL nélkül. M  hibajavítás, 40 mm QR védősávval, 300 UTF-8 byte felső határ. Nincs logó a kódban, nincs néma csonkolás. Valós egészségügyi adatok és más személy kártyája nem kerülhet a publikus GitHubra. Csak a korábbi Kisstontour saját illusztráció megengedett. A felhasználó által kitöltött adatok önbevallásként kezelendők.

## Aktuális működés
- `index.html`, `assets/app.js`, `assets/style.css`, `assets/i18n.js`, `assets/qrcode.min.js`: v1.1 mag; 20 bankkártya + 20 matrica téma, 85.6×53.98 mm, SVG/PNG 600 DPI/TXT/1:1 print.
- `assets/extensions.js`: 10 további adatmező (2 ICE kontakt, betegségek, gyógyszerek és dózis, implantátum, nyelvek, biztosítás, jármű, megjegyzés, ellenőrzési dátum); QR/NFC mezőválasztás, a TAJ/vércsoport/allergia külön letiltható, nyomtatott mezők a QR kiválasztását követik. Üres indulás, kézi demo, törlés.
- Saját JPG/PNG/WebP háttér helyi raszterizálása 1600 px-re, képillesztés, opacity, bankkártya és matrica, 4 önálló matricaforma (65 mm kör, 60 mm négyzet, 70×45 mm, 80 mm négyzet); a QR és a szöveg alatti kontraszt védett. Telefonháttér 1080×1920 PNG.
- `assets/nfc.js`: önálló pure JS NDEF motor; 3 rekordsorrend, opcionális URI; gyári CC Type 2 TLV keret: NTAG213 144, NTAG215 496, NTAG216 872 byte. 888 B nyers user memory ≠ 872 B NDEF data area. NDEF.bin, Type2 TLV page04.bin, HEX, `ecc-nfc-job/v1` JSON. Nincs közvetlen írás vagy zárolás.
- `tests/nfc.test.js`, `test_browser.py`: digitális tesztek PASS. Részletek: [TEST_RESULTS_V1.2.md](TEST_RESULTS_V1.2.md). Kutatás: [RESEARCH.md](RESEARCH.md). Íróprogram interfész: [NFC_EXPORT.md](NFC_EXPORT.md).

## Következő egyetlen feladat
ACR122U + NTAG216 fizikai writer prototípus a JSON job interfészhez, saját üres tesztkártyán: PC/SC azonosítás → CC és chip ellenőrzés → kizárólag user area írás → byte-pontos visszaolvasás → PASS. Fizikai írás előtt a kártya tesztelendő; lock/config/UID érintetlen. Párhuzamosan a tulajdonos tesztelheti a nyomtatott QR-t, Android/iPhone és telefonháttér. GitHub Pages telepítést nem tekintjük ellenőrzöttnek. A régi PHP v3 online profil és SMITH integráció későbbi, opcionális modul.

## Korlátok / anti-loop
A GitHub-publikáció és a digitális tesztek nem fizikai vagy orvostechnikai minősítések. iPhone háttérolvasása URI-t keres. Nem garantálunk natív offline NFC szöveg UI-t. Minden sikertelen próbát dokumentálj; két célzott sikertelenség után gyökérok elemzés. Működő részeket ne auditáld újra bizonyíték nélkül; PASS után checkpoint.
