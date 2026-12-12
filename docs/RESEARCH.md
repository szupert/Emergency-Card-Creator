# Nemzetközi funkciókutatás — ECC v1.2

Dátum: 2026-12-12. Célzott globális webes mintavétel, nem a teljes világpiac bizonyítottan kimerítő auditja. A funkcióötletek nyilvános leírásokon alapulnak; a versenytársak kódját nem vettük át és fizikai termékeiket nem próbáltuk ki.

| Projekt / szolgáltatás | Megfigyelt funkció | Döntés |
|---|---|---|
| [LifeCard-QR](https://github.com/urrra39/LifeCard-QR) | Többnyelvű űrlap, lokális titkosítás, bankkártya, telefonháttér, PWA | Telefonháttér átvéve ötletként. Titkosított URL/cache függő megjelenítő nem az alap offline vészkódunk. |
| [GoodWebTools – Emergency Medical Card](https://goodwebtools.com/tools/emergency-medical-card/) | Szöveges offline QR, gyógyszerek, betegségek, több vészkontakt, nyomtatás | Kiegészítő mezők és választható QR-bevétel. |
| [Setu Beacon](https://setulabs.org/beacon/) | Mezőnkénti kapcsolók, helyi adatkezelés, allergiás reakciók és véralvadásgátlók | Mezőnként QR/NFC kapcsoló; gyógyszer és dózis szabad szövegként, automatikus orvosi következtetés nélkül. |
| [Voykit ICE card](https://www.voykit.com/tools/ice-card) | Utazási biztosítás, nyelvek, két vészkontakt, nyomtatás | Biztosítás/EHIC, nyelvek és két kontakt. Automatikus helyi tárolás helyett üres indulás és kézi export. |
| [Emergency QR](https://play.google.com/store/apps/details?id=kr.co.globalbest.emergencyqr) | Telefonháttér, mezőválasztás, kapacitásjelzés, frissítési emlékeztető | Háttérkép 1080×1920, kapacitás és opcionális ellenőrzési dátum. Automatikus emlékeztető később, nem része a v1.2-nek. |
| [DevNestro Emergency Card](https://devnestro.com/tools/emergency-card) | Offline generálás, QR visszaellenőrzés, adatvédelmi figyelmeztetés | Digitális regressziós QR visszaolvasás és nyilvános adatokra figyelmeztetés. Beépített, minden böngészőben működő visszaolvasó későbbi feladat. |
| [QR-Werkbank](https://github.com/DocAtPrompt/qr-werkbank) | SVG/PNG, különböző felhasználások, helyi futás, visszaolvasás | Sablonválasztás és helyi grafika. A QR belsejét nem dekoráljuk. |
| [InterLAB NDEF generator](https://interlab.app/en/tools/nfc-tags) | NDEF rekordok sorrendje, kapacitásellenőrzés, BIN/HEX export | Saját NDEF/TLV/HEX/JSON motor, NTAG213/215/216. |
| [ICESCAN](https://icescan.eu/en/) | NFC/QR, online többnyelvű profil, választható egészségügyi mezők | Offline alap mellé választható külön URI rekord. Nem teszünk függővé szervertől. |
| [emergID](https://github.com/codefruitio/emergid) | Adatvédelmi szempontú NFC URL és opcionális szerver | Későbbi online modul mintája. Nincs új backend a v1.2-ben. |
| [Medical ID](https://medical-id.co.uk/help-center/articles/how-emergency-access-works) | Frissíthető, szerveren élő profil, értesítések | Későbbi opcionális online modul. Automatikus beolvasási követés nem kerül az ingyenes offline rendszerbe. |

## Műszaki források
- NXP: [Capability Container](https://docs.nxp.com/bundle/NTAG213_215_216/page/topics/capability_container_cc_bytes.html), [NTAG213/215/216](https://www.nxp.com/products/NTAG213_215_216). Gyári CC NDEF adatmemória: 144 / 496 / 872 B, a felhasználói memória 144 / 504 / 888 B. TLV fejléccel és lezáró byte-tal számolunk.
- [Apple Core NFC háttérolvasás](https://developer.apple.com/documentation/CoreNFC/adding-support-for-background-tag-reading): az első támogatott URI rekord feldolgozása, nem garantált natív offline TEXT megjelenítés.
- [Web NFC specifikáció](https://w3c.github.io/web-nfc/), [Android NdefRecord](https://developer.android.com/reference/android/nfc/NdefRecord), [ndeflib Text Record dokumentáció](https://github.com/nfcpy/ndeflib/blob/master/docs/records/text.rst): UTF-8 TEXT, nyelvkód, URI rekord, SR/MB/ME és hosszmezők.
- [MDN Web NFC](https://developer.mozilla.org/en-US/docs/Web/API/Web_NFC_API): nem univerzális böngészőfunkció; a PC/SC USB írás külön program.
- [DENSO WAVE QR nyomtatási méret](https://www.qrcode.com/en/howto/code.html/index.html): négy modul széles csendes zóna. A jelenlegi 40 mm QR-keret és 300 UTF-8 byte limit megmarad.

## Nem bevezetett ötletek
Online profil, szerveres jogosultság, valós idejű helyzetküldés, képfájlok feltöltése, analitika, orvosi automatikus fordítás/diagnózis és app nélküli univerzális NFC-s szövegmegjelenítés. A működő offline alapot nem bonyolítjuk ezekkel.
