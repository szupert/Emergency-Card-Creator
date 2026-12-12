# START HERE — Emergency Card Creator

Repo: `szupert/Emergency-Card-Creator` · aktuális fejlesztési checkpoint: **v1.1 / 2026-12-12**.

## Lezárt döntések
- Ingyenes, statikus, helyi offline generálás; nincs szerverre küldött személyes adat.
- Magyar alapnyelv, EN, DE, zh-CN. A QR emberileg olvasható, több soros szöveget hordoz, nem URL-t.
- 20 bankkártya- és 20 matricaváltozat; minden változat 40 × 40 mm QR-t foglal le, négy modul széles csendes zónával, belső logó nélkül.
- Bankkártya: 85,6 × 53,98 mm; matrica: stílustól függő 65 mm kör, 60 × 60 mm vagy 70 × 45 mm.
- Offline QR max. 300 UTF-8 byte; nincs néma csonkolás, hibás vagy túl hosszú adatnál az export tiltott. A hosszú nyomtatott érték szükség esetén a teljes QR-tartalomra utal.
- SVG, 600 DPI PNG, csak QR PNG, TXT, 1:1 nyomtatás.
- ACR122U + NTAG216 a későbbi fizikai írási teszthez; online PHP MVP és SMITH külön modul.
- Nyilvános repo: kizárólag a tulajdonos korábbi Kisstontour látványkártyája maradhat mintakép, más személy valós adata vagy kártyája nem kerülhet ide.

## Ellenőrzött állapot
Az UTF-8/ECI QR-motor és a 40 sablon digitális visszaolvasása PASS. A négynyelvű és exporttesztek sikeresek Chromiumban az azonos források helyi inline összeállításával. A file:// navigációt a tesztkörnyezet blokkolta; más böngészők, fizikai nyomatok, Android/iPhone és GitHub Pages nem igazoltak. Lásd [TEST_RESULTS.md](TEST_RESULTS.md).

## Következő feladat
Egy fizikai ID-1 kártya és egy matrica nyomtatása; 40 mm QR visszaolvasása mobilinternettel kikapcsolt Android/iPhone eszközökön. Ezután NFC NDEF generátor + valós byte-számlálás, ACR122U read-back. A valódi vészkártyákhoz a felhasználó által megadott egészségügyi adatokat nem igazoljuk; önbevallásként kezelendők.

## Anti-loop
Egy célzott módosítás / mérhető teszt egyszerre. Két sikertelen próbálkozás után új stratégia. PASS után checkpoint, működő modulok megőrzése. 
