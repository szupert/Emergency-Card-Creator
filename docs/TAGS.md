# Bilétakészítő — v1.4

A külön `tags.html` oldal az eredeti vészkártya-generátor mellett fut. HU az alapnyelv, EN/DE/zh-CN választható. Nincs adatküldés, helyi tárolás vagy regisztráció. Kisállat: gazda neve, nemzetközi telefonszáma, kisállat neve. Csomag: gazda neve és telefonszáma. Nem kerül rá cím, TAJ, egészségügyi adat, logó vagy márkajelzés; a készítő megjelölése a felületen marad. Az opcionális külön QR és NDEF TEXT rekord ugyanazokat az adatokat tartalmazza, nincs URL. Telefonszám: `+` és 7–15 számjegy (formátumellenőrzés, nem létezés-ellenőrzés).

| Kivitel | Névleges méret (mm) | Tervezett szövegterület (mm) |
|---|---:|---:|
| Kisállat, kör | Ø30 | 22 × 15 |
| Kisállat, kör | Ø38 | 28 × 21 |
| Kisállat, csont | 38 × 25 | 23 × 10 |
| Kisállat, nagy csont | 50 × 36 | 31 × 16 |
| Csomag | 75 × 30 | 59 × 24 |
| Csomag | 80 × 40 | 50 × 26 |
| Csomag | 90 × 50 | 74 × 40 |

A méretek kereskedelmi blankok névleges méretei. Források: [Gravierbedarf kör és csont biléták](https://www.gravierbedarf.de/epages/63201300.sf/en_GB/?ObjectPath=%2FShops%2F63201300%2FCategories%2FFr%C3%A4sGravurmaterial%2FHundemarken), [38 × 25 mm csont](https://www.gravierbedarf.de/DT-011BLK/en), [75 × 30 és 90 × 50 mm csomagbiléta](https://voyagiq.eu/catalogue/luggage-tags/anodised-aluminium-luggage-tag-wire/), [80 × 40 mm csomagbiléta, eltérő gravírozható ablakok](https://deonet.com/en_GB/shop/luggage-tag-aluminium-18447). Az adott beszállító furata/íve/gravírablaka eltérhet. A kontúr csak illusztratív, nem mérnöki vágási sablon. A gravír exportból a furat és kontúr kimarad. A 2,2 mm minimális SVG betűméret tervezési határ (az adott betű tényleges magassága kisebb is lehet), a név szükség esetén tördelhető, nem csonkolódik; túl hosszú feliratnál a gravír/nyomtatás letiltott. A kisebb bilétán a nyomtatott telefonszám fontosabb a QR-nál. A külön QR ajánlott méretét a mátrixból (négy modul védősáv, legalább 0,55 mm tervezett modulméret) számítjuk; ha a kiválasztott méretre nem ajánlott, figyelmeztetünk. A méretjavaslat nem nyomdai garancia.

## Export
- Gravír: fekete SVG szerkeszthető szöveggel, átlátszó hátterű 600 DPI PNG. Nyomtatáshoz fekete–arany, kék–fehér, fehér–fekete is választható. Lézerprogramban a szöveg szükség esetén alakítandó görbévé, a polaritás és a háttér kezelése az anyagtól függ. A gravír kontúrját/furatát az adott blank gyártói sablonjából add meg, ha vágási feladat is szükséges.
- 1:1 böngészős nyomtatás (100%, oldalhoz igazítás nélkül). Minden bilétát és QR-t fizikai méretben ellenőrizni kell.
- Opcionális QR külön SVG/PNG kimenet, nem kerül automatikusan a gravírozott szöveg mellé.
- NFC: 48 választható NDEF-export profil, lásd [NFC_EXPORT.md](NFC_EXPORT.md). NTAG213/215/216 gyári adatkerete használható, a többi chipnél a megfelelő formázott kapacitás megadása szükséges (kivétel: gyári NTAG424 NDEF-fájl). NFC chip nem feltétele a nyomtatott bilétának. Fémhez anti-metal/ferrites tag, amelyet nem szabad lézerrel megsérteni.

A kisállatnak készült NFC nyakörvbiléta nem állati beültetett FDX-B/HDX azonosító, nem helyettesíti a jogszabályban előírt megjelölést. A bilétán közzétett telefonszám és név nyilvános; a célország esetleges egyéb kötelező feliratait a tulajdonosnak kell ellenőriznie. iOS natív NFC szövegmegjelenítés nem garantált.
