# ECC v1.2 — digitális QA, 2026-12-12

Alap: a496973a54b838d188249121261ee8f7c994c7ac (v1.1). Az eredeti öt fájl és QR-motor git blob hash-e az indulás előtt egyezett a repo-val. A QR encoder és az i18n.js változatlan.

## PASS
- `node --check` a módosított és új JS fájlokra.
- `node tests/nfc.test.js`: 4 nyelv × 10 hossz × 3 rekordsorrend = 120 NDEF körbejárás; UTF-8, MB/ME/SR, URI prefix, rövid/kiterjesztett TLV, 144/496/872 byte határ és hibás URL. Egy TEXT rekord ASCII maximum: 134/481/857 B (HU nyelvkóddal, TLV-vel).
- `python test_browser.py` (Chromium, offline inline forrás): HU/EN/DE/zh-CN QR PNG karakterpontos visszaolvasás; 40 eredeti sablon QR decode; méretek és 600 DPI PNG; SVG/TXT; hibás mező és QR 300 byte limit; teljes hosszú allergiaszöveg.
- NFC UI: QR/NFC mezők elkülönítése, TAJ kizárása a nyomtatott kártyáról és QR-ból, JSON/NDEF/TLV/HEX egyezése, független Python NDEF parse, URL első / csak text, túlcsordulásnál NFC export tiltva a QR megőrzésével.
- Helyi PNG feltöltés, 1800×900 -> 1600×800 raszterizálás, saját háttér beágyazva SVG-be, mind a 4 matricaformán változatlan 40 mm QR és visszaolvasás, 600 DPI PNG export, illesztés és opacity; 1080×1920 telefonháttér QR decode.
- Üres indulás, kézi mintaadat betöltés, minden adat törlése után exportok tiltása. Nincs HTTP(S) kérés és JS futásidejű hiba a tesztben.

## Tesztelt hiba és javítás
Az első v1.2 integrációs tesztben a TAJ hiányát egy túl általános részsztring ellenőrzéssel mértük: a fiktív kontakt telefonszáma is ugyanazt a nullasorozatot tartalmazta. Nem generátorhiba; a tesztet a TAJ címkéjének és sorának ellenőrzésére pontosítottuk. A teljes teszt utána PASS.

## Korlátok
A tesztet a források inline összeállításával futtattuk; nincs bizonyított fizikai ACR122U írás, NFC tag-readback, készülékes Android/iPhone, nyomtatási tartósság vagy minden böngészőn futtatott teszt. OpenCV ECI figyelmeztetése mellett a dekódolt szöveg egyezett. A telefonháttér megjelenítése és esetleges takarása készülékfüggő. A feltöltött kép helyben JPEG-re konvertálódik, legfeljebb 1600 px, 15 MB bemeneti határ; az SVG képrésze raszter, a QR vektor marad. A kínai feliratokat rendszerfontok jelenítik meg, nem csomagolt betűkészlet. Szabad szövegként megadott orvosi adatot nem fordítunk automatikusan. Éles klinikai vagy orvostechnikai minősítés nincs.

Reprodukálás: Node 18+, Python 3, playwright, opencv-python, numpy, Pillow; Chromium. `node tests/nfc.test.js`, majd `python test_browser.py`.
