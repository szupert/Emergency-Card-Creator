# v2.9 · Digitális tesztjegyzőkönyv

A futtatás helyi fájlokból, Windows alatt, Microsoft Edge-ben történt. A böngészős próbák fiktív adatokkal futottak, a tesztoldal HTTP- és HTTPS-kéréseit letiltottuk.

| Próba | Eredmény |
|---|---|
| 17 frakció, 29 előlapi kép | Mind a 29 teljes, 2022 × 1275 pixeles képen egyezett a visszaolvasott szöveg. |
| Formák és mintázatok | 4 × 4 előlapi kombináció és 4 csíkos hátlapi változat sikeres. |
| Többnyelvű adatok | 6 nyelven 12 forma rövid, 2 forma hosszabb szöveggel. Mind a 84 eredmény egyezett. A Micro QR és az rMQR külön formátum, ezekre ez a próba nem terjedt ki. |
| Független visszaolvasás | ZXing-C++ használatával 24 PNG-ből 24 egyezés. Ez a fenti 84 eset részhalmaza. |
| Szerkesztés | Görgő, szimulált kétujjas nagyítás, visszavonás, középvonalak, saját képek, felbontásjelzés, rétegek, színes QR mindkét oldalon és automatikus javítás. |
| Fájlok | Egy v2.8-ban létrehozott projekt betöltése, új projekt visszatöltése, mintatár egyesítése, ismételt és hibás import próbája. |
| Nyomtatás | Kalibrálás, kétoldalas előnézet, matricanézet, kétoldalas PDF, kifutó, vágási körvonal és kötegelt kivitel. |
| További próbák | NFC-adatfájl visszaolvasása, vCard, családi profilok, nyilvános mód, hat nyelv 375 képpont szélességen. |
| Offline csomag | A gyorsítótár listáján lévő 84 fájl megvan, a főoldal 43 helyi JavaScript- és CSS-hivatkozása szerepel a listán. |

## A próbák megismétlése

A GitHub-munkapéldányban a böngészős próbákhoz Node.js, Playwright, Microsoft Edge és a PDF-próbához pdf-lib szükséges. A futtatható program ezek nélkül használható.

```sh
node tests/unified.cjs
node tests/studio.cjs
node tests/pro.cjs
node tests/release29.cjs
node tests/matrix.cjs
```

A korábbi mentés próbájához az ECC_PREVIOUS környezeti változó a v2.8 kicsomagolt mappájára mutasson. Az ECC_SAMPLES beállításával a többnyelvű teszt a kiválasztott 24 képet és a várt szöveget egy már létező könyvtárba menti.

## Még szükséges eszközpróbák

A képernyőn és fájlból mért eredmények mellett a valós nyomatot is ellenőrizni kell. Nyitott a kétoldalas nyomtató illesztése, az ívelt matrica, a gyenge fény, az Android és az iPhone kamerája, a Safari és Firefox, valamint a tényleges NFC-írás és visszaolvasás. A színjavítás a választott két színt értékeli. Az áttetsző háttér mögötti fénykép ronthatja az eredményt.
