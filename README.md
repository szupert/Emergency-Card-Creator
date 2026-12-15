# Emergency Card Creator

**Készíts vészkártyát a pénztárcádba vagy QR-kódos matricát a felszerelésedre.** A program ingyenes, regisztráció nélkül fut a böngésződben. Az előlapi QR-kód közvetlenül a kiválasztott szöveget tartalmazza, így internet nélkül is beolvasható.

**[⬇ A teljes program letöltése ZIP-ben](https://github.com/szupert/Emergency-Card-Creator/archive/refs/heads/main.zip)** · [Képes útmutató letöltése](https://github.com/szupert/Emergency-Card-Creator/raw/refs/heads/main/docs/Prohardver.html) · [A teljes felület nagyban](docs/ECC-felulet.png)

🇭🇺 **Magyar** · 🇬🇧 [English](docs/README.en.md) · 🇩🇪 [Deutsch](docs/README.de.md) · 🇨🇳 [简体中文](docs/README.zh-CN.md)

## S.T.A.L.K.E.R. – Frakciók

A kicsomagolt program főoldalán nyisd meg a **S.T.A.L.K.E.R. · Frakciók** hivatkozást, vagy indítsd el közvetlenül a `renegat/index.html` fájlt. A magyar nyelvű szerkesztőben 17 frakcióhoz 26 előlapot találsz. A tíz Renegát-jelenet mellett a többi frakció egy-egy saját képet kapott, köztük a rajongói Bűn is. Válassz önálló jelvényt, tízféle matricás elrendezést vagy skorpiós hátlapot. A frakciójelvény az előlappal együtt változik. A két oldalt külön mentheted PNG-ként (2022 × 1275 képpont, 85,6 × 53,98 mm).

A képen kitalált adatok szerepelnek. Válaszd az **Adatok törlése** gombot, majd töltsd ki a kívánt mezőket. A kódot bárki elolvashatja, aki hozzáfér a kártyához. Nyomtatás előtt olvasd be a saját telefonoddal is.

![A tizenhat új frakciókártya](docs/Frakciok.jpg)

![Renegát – tíz előlap a matricás hátlapokkal](docs/Renegat-matricak.jpg)

Rajongói összeállítás. A jelvények forrása u/WhiteWolf1010 frakciótablója (v2.0, 2025. január 14.).

## Hogyan működik?

1. **Csomagold ki** a letöltött ZIP-et. A kicsomagolt mappában nyisd meg az `index.html` fájlt a böngésződdel. Az `assets` mappát hagyd mellette. A letöltés után a program hálózat nélkül is használható.
2. **Próbáld ki az Alap módot.** Kattints a **Mintaadatok** gombra. A kártya előnézete alatt a **Telefonon ez a szöveg olvasható ki** részben látod a kód pontos tartalmát.
3. **Készíts saját kártyát.** A próba után kattints a **Minden adat törlése** gombra. Írd be a neved, a születési dátumod és a kétbetűs országkódot (Magyarországon `HU`). A **Vészkontakt 1** mezőben megadhatod az értesítendő személy nevét és telefonszámát országhívóval, a beleegyezésével. A mellette lévő **QR** jelölőnégyzettel szabályozod, hogy bekerüljön-e a kódba.
4. **Válassz megjelenést.** A **Kivitel** menüben válassz bankkártyát vagy matricát, majd nyisd meg a **Képes választót**. A képen látható példa a *Tábortűz · Esti pihenő* minta. A jobb felső nyelvválasztó a kezelőfelületet állítja át. Az **Adatvédelem és nyelvek** alatt külön nyelvet választhatsz az előlaphoz és a QR-kódhoz.
5. **Ellenőrizd a kártyát.** Nézd meg, mi látható a nyomaton, és mi szerepel a QR-szövegben. A **Nyomtatási próba és adatnézet → Előlap vizsgálata** gombbal digitális próbát futtathatsz. Ha a kód nehezen olvasható, próbáld ki a normál, négyzetes QR-t.
6. **Mentsd vagy nyomtasd ki.** A **PNG letöltése** képfájlt készít. A **Nyomtatás 1:1** használatakor válassz 100%-os méretet, oldalhoz igazítás nélkül. A bankkártya mérete 85,60 × 53,98 mm. A végleges nyomatot egy másik telefonnal is olvasd be, és ellenőrizd az adatokat.

> **A nyomtatott kódot bárki elolvashatja, aki látja vagy lefotózza.** Csak olyan adatokat adj meg, amelyeket így is megosztanál. A jelszó a mentett `.ecc` projektet védi. A program nem értesít automatikusan senkit, és a rendszer nem ment helyetted.

| Melyik módot válaszd? | Mire használhatod? |
| --- | --- |
| **Alap** | Az első kártya elkészítése, képmentés és nyomtatás. |
| **Haladó** | Saját háttér, hátlap, később szerkeszthető `.ecc` projekt és PDF. A hátlap webes linkjeinek megnyitásához internet kellhet. |
| **Advanced** | NFC-írás, chipbeállítások és kódpróbák. A közvetlen íráshoz kompatibilis eszköz, böngésző és írható címke szükséges. |

## A teljes webfelület

Az **Alap** mód magyarul, kitalált adatokkal. A képre kattintva az eredeti méretben is megnézheted.

[![Az Emergency Card Creator teljes felülete a fejléc és a lábléc között, balra az adatmezőkkel, jobbra a tábortüzes kártya előnézetével és a QR szövegével](docs/ECC-felulet.png)](docs/ECC-felulet.png)

## Mire használható?

- Bankkártyaméretű (**85,60 × 53,98 mm**) vészhelyzeti kártyák készítése.
- A QR-kód **több soros, olvasható szöveget** tartalmaz, **nem webcímet**.
- Helyben futó, külön szerver és regisztráció nélküli generátor.
- Tematikus jelenetek és 38 figurás minta kártyához vagy matricához. A QR mérete az elrendezéstől függ.
- SVG, 600 DPI PNG, csak QR PNG, TXT export és 1:1 méretű nyomtatás.
- 10 további vészadatmező, külön QR/NFC kapcsolók, saját helyi háttérkép, négy matricaforma és 1080 × 1920 telefonháttér.
- NFC-programozási export: NDEF, Type 2 TLV, HEX és íróprogram JSON; NTAG213/215/216 pontos kapacitásfigyeléssel. Az USB-s fizikai írás külön fejlesztés.
- A generálás közben a beírt személyes adatokat nem küldjük szerverre.

- Szerkeszthető helyi `.ecc` projektfájl, beolvasott QR-szöveg ellenőrzése és visszaimportálása.
- Opcionális hátoldali figyelmeztetés, külön Facebook/YouTube/Instagram HTTPS QR-kódok, SVG/600 DPI PNG.
- A4-es többpéldányos nyomtatás vágásjelekkel, külön elő-/hátlap és nagybetűs QR-adatlap.


## v2.0 · Családi profilok és nyomdai eszközök

- A letöltött mappában az index.html azonnal használható. HTTPS-en vagy localhoston a böngésző az első betöltéskor előkészíti az offline használatot. A telepítés elérhetősége a böngészőtől függ. A gyorsítótárba csak az alkalmazás rögzített fájljai kerülnek.
- A Haladó és Advanced mód **Családi profilok** paneljén legfeljebb 30 személy kezelhető. A grafika és a vászon közös. A mezők, a QR/NFC jelölések, a nyomaton szereplő adatok, a hátlapi szövegek és linkek személyenként változnak. Egynél több profil mentéséhez legalább 10 karakteres jelszó szükséges. A teljes törlés minden profilt érint.
- A névjegykezelő egyetlen VCF-ből név és születésnap vagy vészkontakt neve és telefonszáma átvételére szolgál. Az import előnézetben hagyható jóvá. A VCF fájl olvasható személyes adatot tartalmaz.
- A középső QR-logó külön visszaolvasási próbán megy át. A próba idején és sikertelen olvasáskor a program logó nélkül generál. Export előtt ellenőrizd a jelzést. A logóteszt a kódot vizsgálja, nem a teljes nyomtatott kártyát.
- A vásznon az elem 15 fokonként forgatható. A másolat az eredeti tartalmat követi. A vágókontúr a legnagyobb összefüggő alak egyszerűsített külső széle. Gépi vágás előtt ellenőrizd.
- A matricaszélesség 25–180 mm között állítható. A magasság arányosan változik. A PDF papírmérete, margója, térköze és hátlapkorrekciója a projekttel együtt menthető.
- Advanced módban külön Code 128, Code 39 és EAN-13 SVG készíthető. Az NFC összehasonlítása a szövegrekordot ellenőrzi.

[Próbák és korlátok](docs/TEST_RESULTS_V2.md)

## v1.9 · Mentés, beolvasás és nyomtatás

Nyisd meg a kicsomagolt mappa index.html fájlját. A Haladó és az Advanced nézetben a QR-képet a csomag helyben olvassa. A beolvasott szövegből csak a jóváhagyott mezőket veszi át. A hátlap és a vászon megmarad. NDEF szövegrekord fájlból vagy támogatott Web NFC böngészővel olvasható.

A mentéshez megadott jelszó az .ecc fájlt védi. A jelszó nem állítható vissza. Jelszó nélkül a projekt olvasható marad. A nyomat, a QR és az NDEF külön kimenet. A kétoldalas A4 PDF nyomtatásakor válaszd ugyanazt a lapfordítást és 100% méretet, majd egy próbalapon állítsd be az X és Y korrekciót.

A korábbi sablonok csak régi projektekhez maradtak meg.

## Korábbi változatok

### v1.8 — karakteres, formavágott matricák

A felhasználói észrevétel alapján a darabszám helyett a kompozíciók változatossága a cél. A **Megjelenés → Matrica → Karakteres, formavágott matricák** csoportban nyolc önálló, teljes alakos illusztráció: QR-t tartó retro robot, ráülő matrózkacsa, QR-t ölelő tengeri szivacs, egykerekező motoros, zóna-túlélő gázmaszk, bakelit albumborító, képregénycsillag és UFO mentőfény. Minden sablonnak saját fizikai mérete és körvonala van; a 40 mm-es QR változatlan. Az SVG és az új sablonok 600 DPI PNG-je átlátszó a körvonalon kívül. A négy régi matricaforma továbbra is rendelkezésre áll a korábbi 500 sablonnál. Az új formák egyedi mérete nem változtatható a régi alakválasztóval. A grafika saját illusztráció, nem hivatalos vagy licencelt franchise-asset. A kontúr nem gépspecifikus vágóprogram.

[Digitális tesztjegyzőkönyv](docs/TEST_RESULTS_V1.8.md).

## v1.7 — 500 matricastílus

360 új, eredeti vektorgrafikai változat, 18 új témacsoportban: rock/metal, elektronikus zene és hiphop, albumborító-koncepciók, rajzfilmes állatok, anime, fantasy, sci-fi, horror, sorozatok, játékok, utcai verseny, stunt, katonai/rendvédelmi hangulat, kozmikus és pszichedelikus művészet, vicces pop, retró és extrém szürrealizmus. 90 önálló új motívum × 4 grafikai feldolgozás (borító, képregény, neon, metszet). A 140 korábbi matrica megmarad, így összesen **500 matricastílus + 20 bankkártya-arculat**. Négy forma, 40 mm QR, többnyelvű kereső és saját, helyi háttérkép. A grafikák nem hivatalos műalkotások vagy licencelt albumborítók. [v1.7 ellenőrzési jegyzőkönyv](docs/TEST_RESULTS_V1.7.md).

## v1.6 — 100 tematikus matrica

A Matrica kivitelben 10 új témacsoport, csoportonként 10 saját vektormotívum: játékok (STALKER, Metro 2033, Most Wanted, Fallout, Cyberpunk stb.), katonai/taktikai, rendőr/mentés, vicces/rajzfilmes, motoros/stunt, állatok, utazás/sport, ikonok és prémium/geometria. A játék- és szolgálati témák saját, nem hivatalos grafikák; a rajzfilmes szivacs eredeti figura. Összesen 140 matrica, négy forma, 40 mm QR. A bankkártyák 20 arculata és a 48 NFC exportprofil változatlan. [Tesztjegyzőkönyv](docs/TEST_RESULTS_V1.6.md).

## v1.5 — 20 további matricastílus

A **Megjelenés → Kivitel: Matrica → Új matricastílusok** csoportban 20 új, felhasználáshoz tervezett arculat (sisak, motoros, kerékpár, túrázás, vízi/repülősport, autó, munkavédelem, utazás, egészségügyi figyelmeztetés, fekete-fehér gravír). Összesen 40 matricastílus, négy alak (65 mm kör, 60 × 60, 70 × 45 és 80 × 80 mm), saját háttérkép, 40 mm QR. A bankkártyák 20 arculata és az NFC-export változatlan. Az új arculatok .ecc projektbe menthetők. [Nemzetközi inspiráció és gyártási korlátok](docs/STICKERS.md) · [v1.5 QA](docs/TEST_RESULTS_V1.5.md).

## v1.4 — kisállat- és csomagbiléta, NFC/HF RFID

A fejléc **Bilétakészítő** linkje a [tags.html](tags.html) oldalra visz. Kisállatbilétára csak gazda neve, telefonszáma, kisállat neve kerül; csomagbilétára név és telefonszám. Hét kereskedelmi névleges méret (Ø30/38, 38×25 és 50×36, 75×30/80×40/90×50 mm), méretpontos SVG/600 DPI PNG és nyomtatás, külön QR. A furat és a kontúr csak előnézeti segédvonal.

A két generátor 48 választható NFC/HF RFID **exportprofilt** kezel (NTAG, Ultralight, DESFire, ICODE, ST25, Classic, FeliCa, generic). A régi NTAG213/215/216 v1 TLV-job változatlan; a többi chipnél logikai NDEF vagy Type4 NLEN + NDEF, ellenőrzött kapacitással. Nem közvetlen írás, nincs UID/EPC export. ISO15693-hoz megfelelő NFC-V olvasó szükséges; LF/UHF/állati implantátum nem támogatott NDEF-ként. [Biléták és méretek](docs/TAGS.md) · [NFC](docs/NFC_EXPORT.md) · [v1.4 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.4.md).

## Adatvédelem és biztonság

A QR-kódban található adatok **bárki számára kiolvashatók**, így a TAJ és az egészségügyi információk megadása opcionális. A saját megadású vércsoport nem helyettesíti az orvosi ellenőrzést. A natív telefonos QR-olvasók eltérően jeleníthetik meg a szöveges tartalmat, ezért minden kész kártyát fizikailag is tesztelni kell.

## Minta

A tulajdonos motoros mintakártyája itt található: `examples/Kisstontour_own_card.svg` (a korábban nyilvánosan megadott UPM-831 rendszámmal). A látványterven lévő QR nem ellenőrzött, éles vészhelyzeti QR-kód. Valódi más személy egészségügyi adatait nem tároljuk a nyilvános repositoryban.

## Fejlesztői dokumentáció

- [v1.7 matrica tesztjegyzőkönyv](docs/TEST_RESULTS_V1.7.md)
- [v1.6 matrica tesztjegyzőkönyv](docs/TEST_RESULTS_V1.6.md)

- [v1.5 matrica tesztjegyzőkönyv](docs/TEST_RESULTS_V1.5.md)
- [Matricák és nemzetközi inspiráció](docs/STICKERS.md)

- [v1.3 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.3.md)

- [v1.2 tesztjegyzőkönyv](docs/TEST_RESULTS_V1.2.md)
- [Nemzetközi funkciókutatás](docs/RESEARCH.md)
- [NFC-export és writer interfész](docs/NFC_EXPORT.md)
- [v1.1 tesztjegyzőkönyv](docs/TEST_RESULTS.md)

- [AI-átadás / START_HERE_AI](docs/START_HERE_AI.md)
- [Fejlesztési terv](docs/ROADMAP.md)
- [Architektúra](docs/ARCHITECTURE.md)
- [Biztonság és adatvédelem](docs/SECURITY.md)
- [Nyelvek / i18n](docs/I18N.md)
- [Külső könyvtárak](THIRD_PARTY_NOTICES.md)

JavaScript-szintaktikai ellenőrzés:

```bash
node --check assets/app.js
node --check assets/i18n.js
node tests/nfc.test.js
node tests/nfc-profiles.test.js
python test_browser.py
python tests/test_tags.py
python tests/test_stickers.py
python tests/test_collection.py
python tests/test_extreme.py
python tests/test_diecut.py
```

**Projektállapot** · v2.0 · [Ellenőrzések és nyitott tételek](docs/ROADMAP.md)

**Licenc:** a QRCode.js MIT-licencű; a saját projekt forráskódjához még nincs kiválasztott nyílt forrású licenc.
