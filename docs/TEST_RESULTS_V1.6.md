# v1.6 digitális tesztjegyzőkönyv — 2026-12-13

Alap: `d04c9f0d6172531e2c56d9e49634a20ccc3bac74` (v1.5). Külön matrica-renderadapter, 100 egyedi motívum, tíz optgroup; a régi QR- és NFC motor, 20 kártyastílus és biléta érintetlen. Csak fiktív adatok.

| Teszt | Eredmény |
|---|---|
| `node --check assets/sticker-collection.js` és `assets/app.js` | PASS |
| `ECC_GROUPS=1,2,3,4` | 160/160 teljes PNG QR-visszaolvasás |
| `ECC_GROUPS=5,6,7,8` | 160/160 |
| `ECC_GROUPS=9,10` | 80/80 |
| Összes új kombináció | **400/400 PASS**, felbontásnövelő ismétlés nélkül |
| 140 matrica / 20 bankkártya; egyedi ikonok, négy nyelv | PASS |
| Háttér, SVG, 600 DPI PNG, .ecc mentés/visszatöltés | PASS |
| `python tests/test_stickers.py` | 80/80 v1.5 teljes matrica, korábbi projekt és export PASS |
| `python test_browser.py` | teljes korábbi alapregresszió PASS |
| `node tests/nfc.test.js`, `node tests/nfc-profiles.test.js` | PASS; 48 profil |
| Új teszt offline Chromium | nincs HTTP(S) kérés, nincs JS futásidejű hiba |

## Reprodukálás
Python: playwright, Pillow, numpy, opencv-python; Chromium. Futás: `python tests/test_collection.py` vagy az időkorlát miatt három részletben `ECC_GROUPS=1,2,3,4`, `ECC_GROUPS=5,6,7,8`, `ECC_GROUPS=9,10` környezeti változóval. Opcionális `ECC_CATALOGUE` könyvtár a tíz katalóguslaphoz. Az első hosszú futás időkorlát miatt megszakadt; kisebb csoportokra bontva minden kombináció átment. Egy OpenCV naplóbeállítás eltérő API-ja miatt a tesztben feltételes ellenőrzés került be; a QR motor nem változott.

## Korlátok
Digitális, egy böngészőben végzett teszt. Fizikai nyomtatás, tartósság, matricaragasztó, gravír és különböző telefonok beolvasása, fizikai NFC-írás, élő Pages telepítés nem igazolt. A játékihletésű nevek és saját vektoros illusztrációk nem hivatalos termékek, nincs jogosultság- vagy együttműködési állítás. A rajzfilmes szivacs saját figura, nem eredeti SpongyaBob-grafika. A rendőrös/katonai motívumok nem hivatalos jelvények.
