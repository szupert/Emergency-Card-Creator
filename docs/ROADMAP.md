# Roadmap — v1.2

## Offline generátor
- [x] 20 kártya + 20 matrica sablon, 40 mm QR, 4 nyelv, SVG/PNG/TXT/print.
- [x] Mezőnként QR/NFC választás, 10 további adatmező.
- [x] Egyedi helyi háttérkép, külön matricaforma és telefonháttér.
- [x] NDEF/TLV/HEX/JSON export, 3 NTAG kapacitás, digitális regressziós teszt.
- [ ] Fizikai nyomat és telefonos QR olvasás, CJK glyph, több böngésző, GitHub Pages live QA.
- [ ] In-app decoder és saját szerkeszthető projektfájl, ha indokolt. Nincs automatikus adatmentés.

## NFC kisüzem — következő fejlesztés
- [ ] ACR122U PC/SC hardver próba + NTAG216 CC ellenőrzés.
- [ ] JSON job import, NDEF/TLV írás és visszaolvasás; veszélyes config/lock oldalak érintetlenek.
- [ ] 100 db gyártási log, hibás kártya jelölése, telefonos ellenőrzés.
- [ ] DESFire Type 4 külön driver, csak igazolt igény esetén.

## Opcionális jövő
- [ ] Online PHP profil biztonsági felülvizsgálata, adatvédelem, valódi szerver; SMITH hitelesített API integráció.
- [ ] Felhasználó által kezdeményezett adatfrissítés, nyomtatható adatlap, hozzáférhetőségi teszt.

A QR nem függ ezektől. Ne tárolj személyes vészadatot GitHub Pages-en.
