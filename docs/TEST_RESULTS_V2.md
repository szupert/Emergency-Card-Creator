# ECC v2.0 · szoftveres ellenőrzés

A kiadás a v1.9 galériáját tartalmazza. A nagy felbontású galériacsere külön munkafázis.

## Helyi próbák

- Edge, helyi fájlok, fiktív adatok. 444 bankkártya és 38 matrica 300 ppi raszterizálása. Minden négyzetes QR tartalma egyezett a várt szöveggel.
- Két profil mentése jelszóval, törlés, majd betöltés. A profilok, nyomtatási beállítások, eltolás és a rétegmásolat megmaradtak. Külön nyomatmező kikapcsolásakor a QR szövege nem változott.
- NDEF fájl visszaolvasása és szövegének összehasonlítása, vCard 3.0 név és születésnap export/import, logós QR-visszaolvasás, kétoldalas 216 × 279 mm PDF és 63 mm széles matricához SVG-kontúr.
- ZXing-C++ külön ellenőrzés. A logós QR, valamint a Code 128, Code 39 és EAN-13 próbaazonosítók olvashatók voltak.
- 375 px széles ablak, hat nyelv. Helyi webkiszolgálón a service worker 66 statikus erőforrást tárolt. A szerkesztő offline újratöltés után a 20. téma utolsó képével működött.

## Újrafuttatás

A tároló gyökeréből a `node tests/studio.cjs` parancs indítja a profil-, elrendezés-, NDEF-, vCard-, QR-, PDF-, vonalkód- és matricapróbát. Node, Playwright, Microsoft Edge és pdf-lib szükséges. A teszt ideiglenes mappában hoz létre fiktív adatokat. A teljes galéria és a külön ZXing-ellenőrzés további kiadási próba.

## Nyitott eszközpróbák

Fizikai NFC-címke és telefon, papíros kétoldalas nyomtatás, vágógép, iOS/Safari, Firefox és az alkalmazás tényleges telepítése mobileszközre még helyszíni ellenőrzést igényel. A készen kapott .ecc fájlokból jelszó nélkül olvashatók az adatok, ha a mentés nem volt titkosított.
