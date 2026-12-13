# v1.7 — 500 matricastílus: ellenőrzési jegyzőkönyv

2026-12-13. Minden próba fiktív adatokkal történt.

## Újdonság
- 360 új, saját SVG-alapú dizájn: 90 külön rajzolt motívum, egyenként 4 grafikai feldolgozás (borító/poszter, képregény, neon/éjszakai, fekete-fehér metszet).
- 18 új csoport, csoportonként 20 választás. A korábbi 140 matrica és 20 bankkártya megmarad.
- Zene, albumborító-koncepció, mese, animáció, anime, sci-fi, horror, sorozatok, fantasy, játék, tuning, motoros stunt, katonai és rendvédelmi hangulat, kozmikus, vicces, retró és szürrealista motívumok.
- Nincs hivatalos albumborító, filmkocka vagy letöltött márkagrafika. Saját, jogosultan használt kép továbbra is helyben feltölthető.
- Négy nyelvű témanevek, tematikus csoportok, új keresőmező. A keresés nem része a mentett személyes adatoknak.
- Az eredeti QR és NFC kódoló, a biléta és a kártyarenderelők változatlanok.

## Ténylegesen lefuttatott tesztek
- Node szintaktikai ellenőrzés és katalógusszám: 360 egyedi új azonosító, 90 külön vektorútvonal.
- Független offline Chromium renderpróba az eredeti QR-könyvtárral: 1440/1440 SVG méret- és szerkezeti ellenőrzés (360 × 4 forma).
- Teljes raszter QR-visszaolvasás: 360/360 az ajánlott formában, több részletben. Egy neon napmandala téglalapnál az első OpenCV-visszaolvasás nem sikerült. Csak az adott stílus QR-oldalát változtattuk; az érintett 20 elemes csoport újratesztje 20/20 PASS. A QR-adat és a QR-motor változatlan.
- A 72 mintás katalógus: 72/72 visszaolvasás. Négy feliratozási nyelv és négy alak, 100%-os saját háttérrel: 4/4 PASS.
- Az első hosszú futás időkorlátba ütközött. Az elkészült 280 sikeres tesztet nem futtattuk újra feleslegesen; a fennmaradó négy csoportot és a célzott javítást külön futtattuk.
- A GitHub-integráció módosított app.js fájlja szintaktikailag ellenőrizve. A korábbi integrációs tesztek betöltési listája és 500 darabos elvárása frissült.

## Még nem igazolt
A teljes v1.7 webes integráció minden böngészőben, a korábbi teljes böngészős regresszió újrafuttatása, a 1440 kombináció mindegyikének teljes képes dekódolása, fizikai nyomtatás, NFC-írás, gravír és Pages.

## Reprodukálás
```bash
node --check assets/sticker-extreme.js
node --check assets/app.js
ECC_START=0 ECC_END=9 python tests/test_extreme.py
ECC_START=9 ECC_END=18 python tests/test_extreme.py
```
Az `ECC_ALL_SHAPES=1` az összes alak raszteres ellenőrzését kéri. A `ECC_SAMPLE=1` reprezentatív mintavétel; `ECC_CATALOGUE=/path.png` mintakatalógust ment. A teljes integrációhoz a `test_browser.py` és a korábbi `tests/test_stickers.py`, `tests/test_collection.py` futtatandó.
