# Emergency Card Creator · v2.9.5

Készíts vészkártyát a pénztárcádba vagy QR-matricát a felszerelésedre. Az előlapi QR-kód magát a kiválasztott szöveget tartalmazza. A beolvasásához internetkapcsolat nélkül is használható QR-olvasó elegendő.

**[A teljes program letöltése ZIP-ben](https://github.com/szupert/Emergency-Card-Creator/archive/refs/heads/main.zip)** · [Teljes képernyőkép](docs/v29-web.jpg) · [Képes útmutató](docs/Frakciok.md) · [Ellenőrzések](docs/TEST_RESULTS_V2.9.md) · [Ütemterv](docs/ROADMAP.md)

Magyar · [English](https://github.com/szupert/Emergency-Card-Creator/blob/main/docs/README.en.md) · [Deutsch](https://github.com/szupert/Emergency-Card-Creator/blob/main/docs/README.de.md) · [简体中文](https://github.com/szupert/Emergency-Card-Creator/blob/main/docs/README.zh-CN.md)

![A kétoldalas előnézet fiktív adatokkal](docs/v29-proof.jpg)

## Hogyan működik?

1. Csomagold ki a teljes mappát, majd nyisd meg az `index.html` fájlt a böngésződben. Hagyd az alkönyvtárakat a helyükön. Így a program és a képek helyben elérhetők. A webes változat képeket tölthet le.
2. Válassz nyelvet és szerkesztési módot. Az **Alap** végigvezet a kitöltésen. A **Haladó** módban elérhető a vászon, az **Advanced** módban az NFC-eszközök is. A felület magyarul, angolul, németül, egyszerűsített kínaiul, oroszul és ukránul használható.
3. Próbáld ki a mintaadatokat. Saját kártyán csak olyan adatokat jelölj be, amelyeket a kártya megtalálójával is megosztanál. **A QR-kódot bárki elolvashatja, aki látja.** Nézd meg a kódolt szöveget is, mert eltérhet a kártyára írt soroktól.
4. Válassz kártyát vagy matricát, majd képet. A kártyagaléria 28 témában 560 hátteret kínál. A frakciókártyákat a **S.T.A.L.K.E.R. · Frakciók** gombbal éred el. A hátlapra saját fotót, feliratot vagy legfeljebb három HTTPS-gyorslinket tehetsz. A belinkelt oldalak megnyitásához internet kellhet.
5. Ellenőrizd a nyomtatási előnézetet és a QR-kód tartalmát. Exportálj PNG-t vagy PDF-et. Nyomtass 100%-os méretben, az oldalhoz igazítást kapcsold ki. Próbáld ki a kész nyomatot telefonnal is.

## 48 képbe illesztett QR-matrica

A matrica- és kártyaválasztó külön témakörök szerint csoportosítja a 48 fotófigurát. A Rick és Morty világából ihletet merítő multiverzum-motívumok önálló csoportot alkotnak, a motoros, játékos sci-fi, sport-, fantasy- és mentős motívumok mellett.

1. Válaszd a **Matrica** formátumot, majd keress egy figurát. Próbáld ki például a sarki expedíció iránytűjét, a motor fényszóróját vagy a mentőkutya táskáját.
2. A **Matrica és QR-kód** mezőben a **Képbe illesztett QR** automatikusan a tárgyhoz igazítja a kód helyét, méretét, színét és alakját. A program az általad kiválasztott adatokat kódolja. Az alábbi bemutatóképeken a GitHub-oldal címe szerepel.
3. A **QR mérete, helye és színei** az Előlap/Matricához tartozó beállítások között módosíthatók. A QR méretét a kiinduló minta 40–220%-ára állíthatod, vízszintesen és függőlegesen is eltolhatod. A fényképes kör alakú motívumok automatikus módja a rendelkezésre álló felületet nagyobb mértékben tölti ki.

4. Az **Új kép · saját QR-stílus** módban te állíthatod a kód megjelenését. A **Korábbi változat** visszahozza a régi grafikát. A korábbi projektfájlok megnyitásakor az eredeti elrendezés marad meg.
5. Állítsd be a nyomtatási méretet, exportálj, majd olvasd be a kódot a kész nyomatról is. Sűrű kódhoz válassz nagyobb matricát. Vágás előtt ellenőrizd a körvonalat.

[![Kalandok és fantasztikus lények, 1–18. matrica](docs/v293-stickers-1.jpg)](docs/v293-stickers-1.jpg)

[![Úton, munka közben és otthon, 19–38. matrica](docs/v293-stickers-2.jpg)](docs/v293-stickers-2.jpg)

[![Multiverzum, 39–43. matrica](docs/v294-stickers-1.jpg)](docs/v294-stickers-1.jpg)

[![További kalandok, 44–48. matrica](docs/v294-stickers-2.jpg)](docs/v294-stickers-2.jpg)

## Visszahajtható kártyák egyoldalas nyomtatóval

1. Válaszd a **Bankkártya** formátumot. A nyomtatási előnézet alatt nyisd le a **Visszahajtható kártyák · A4** részt.
2. Válassz képpárt, vagy állítsd össze a két oldalt a szerkesztőben. A Zónaőr, a Moto KLND, a Hegyi túra, a TRON és a Star Wars képpárhoz a program a képhez igazítja az előlapi QR helyét, méretét és színeit. A hátlapra kerülő saját szövegeket és linkeket külön ellenőrizd.
3. Kattints az **Aktuális pár hozzáadása** gombra. A program az előlapi QR-kódot visszaolvassa és összehasonlítja a kódolt szöveggel. A listára a két oldal pillanatnyi képe kerül. Változtatás után a régi sort a × gombbal veheted ki. Legfeljebb öt pár fér egy lapra. Több azonos példányhoz add hozzá a párt többször.
4. Válaszd az **Egyoldalas PDF letöltése** gombot. Nyomtass álló A4-es papírra, 100%-os méretben, oldalhoz igazítás nélkül. Az alsó ellenőrző vonal 50 mm hosszú.
5. A két oldalt egyben vágd körbe, majd a középső jeleknél hajtsd a bal felét a jobb mögé. A kártya így **85,6 × 53,98 mm**. Próbáld ki a kész nyomatot a telefonoddal, a hátlapi linkeket is.

Az ív csak a megnyitott lapon él. A projektfájl az aktuális kártyát menti. Új projekt betöltése, törlés vagy mintaadatok betöltése előtt töltsd le a kész PDF-et. A PDF olvasható személyes adatokat tartalmazhat.

[![Öt visszahajtható kártya fiktív adatokkal, balra a hátlapokkal](docs/v291-fold.jpg)](docs/v291-fold.jpg)

## Mi változott a v2.9-ben?

- **Vászon** – jelölj ki egy elemet, majd görgővel vagy két ujjal állítsd a méretét. A mágneses igazítás középvonalai csak a szerkesztőben látszanak.
- **QR-színek** – válassz külön előtér- és háttérszínt a két oldalon. Az automatikus javítás gyenge kontrasztnál sötétíti a kódot, szükség esetén kivilágosítja a hátteret. Az átlátszóságot te állítod.
- **Mintatár** – a kedvenceket és legfeljebb húsz mentett előlapi elrendezést külön JSON-fájlba viheted át. Ebbe a saját fotók, logók és kitöltött adatmezők nem kerülnek bele. A teljes projekthez az `.ecc` mentést használd, és kezeld bizalmasan.
- **Méretpróba** – az 50 mm-es referencia megmérésével külön kalibrálható a képernyő. A kártya mérete 85,6 × 53,98 mm.
- **S.T.A.L.K.E.R.** – 17 frakció, 29 előlap. Új jelenet az Őszi Kordon, a Hajnali köd és a Jantar labor.

![Tiszta Égbolt a Hajnali köd jelenetben](docs/v29-front.jpg)

[Frakciók és matricás hátlapok](docs/Frakciok.md) · [Korábbi képes bemutató](docs/Prohardver.html) · [Bilétakészítő](tags.html) · [Felhasznált összetevők](THIRD_PARTY_NOTICES.md)

## A teljes webfelület

[![A v2.9 teljes felülete mintaadatokkal](docs/v29-web.jpg)](docs/v29-web.jpg)

## Fejlesztés

A [tesztjegyzőkönyv](docs/TEST_RESULTS_V2.9.md) leírja a helyi ellenőrzéseket és a nyitott eszközpróbákat. A [korábbi útmutató és verziótörténet](https://github.com/szupert/Emergency-Card-Creator/blob/d6ad759aaf86d09963eb974587154aaa86ecf696/README.md) továbbra is elérhető.

A QRCode.js MIT-licencű. A saját projekt forráskódjához még nincs kiválasztott nyílt forrású licenc.
