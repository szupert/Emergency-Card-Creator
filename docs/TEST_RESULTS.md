# ECC v1.1 — ellenőrzési jegyzőkönyv / QA

2026-12-12 · Minden teszt fiktív adatokkal történt.

## Digitális tesztek — PASS
- Az offline QR-motor UTF-8/ECI 26 kódolása: magyar ékezetek, angol, német, egyszerűsített kínai, vegyes Unicode, határhosszok és 300 byte teszt.
- A valódi, generált QR-tartalom PNG-ből karakterpontosan visszaolvasható volt mind a négy nyelven.
- 20 bankkártya + 20 matrica: mindegyik stílus QR-részét a renderelt előnézetből kivágva visszaolvastuk, a tartalom egyezett.
- SVG/TXT letöltés; 600 DPI PNG: bankkártya 2022 × 1275 pixel, 600 DPI metaadat.
- Hiányzó név és 300 byte feletti payload: hibajelzés, előnézet törlése, exportok letiltása.
- Hosszú allergia nem csonkolódik a QR-ban; a nyomtatott mező szükség esetén a teljes QR-adatra irányít.
- Chromium/Playwright teszt: az öt statikus forrásból helyben összeállított oldal hálózat nélkül futott, nem történt HTTP(S) kérés és nem volt JS futásidejű hiba.
- A tesztkörnyezet a file:// navigációt adminisztrátori házirenddel blokkolta; ezért ugyanazon források inline összeállítását teszteltük. Az önálló file:// és a többi böngésző teljes felületét külön ellenőrizni kell.
- Az OpenCV dekóder ECI-támogatására figyelmeztetett, de az ellenőrzött szövegek karakterpontosan egyeztek.

## Függőben
- Fizikai bankkártya- és matricanyomat, telefonos kameraolvasás Android/iOS, anyagállóság, CJK betűkészlet-teszt.
- GitHub Pages élő telepítés ellenőrzése.
- ACR122U / NTAG216 NFC-írás, NDEF-méret és fizikai read-back.
- Opcionális online profil és SMITH híd.

## Reprodukálás
Python függőségek: playwright, opencv-python, numpy, Pillow; Chromium telepítve. A repo gyökérből: `python test_browser.py`. A `CHROMIUM_PATH` környezeti változóval adható meg a Chromium útvonala. A teszt előnézeti PNG-t és próbanyomtatási PDF-et hoz létre; ezek nem gyártási jóváhagyások.
