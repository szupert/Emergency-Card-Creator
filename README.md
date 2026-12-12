# Emergency Card Creator

**Ingyenes, offline működő vészkártya-készítő.**

**Dokumentáció nyelve / README language:**
🇭🇺 **Magyar (alapértelmezett)** · 🇬🇧 [English](docs/README.en.md) · 🇩🇪 [Deutsch](docs/README.de.md) · 🇨🇳 [简体中文](docs/README.zh-CN.md)

**A weboldal alapnyelve magyar.** A jobb felső nyelvválasztóval angol, német vagy egyszerűsített kínai felületre lehet váltani. Az így készülő QR szövege és a kártyafeliratok is a kiválasztott nyelvet használják.

**Készítői jelzés:** Powered by Kisstontour.

## Mire használható?

- Bankkártyaméretű (**85,60 × 53,98 mm**) vészhelyzeti kártyák készítése.
- A QR-kód **több soros, olvasható szöveget** tartalmaz, **nem webcímet**.
- Helyben futó, külön szerver és regisztráció nélküli generátor.
- 20 bankkártya- és 20 matricaváltozat, 40 × 40 mm-es QR-kóddal.
- SVG, PNG, csak QR PNG, TXT export és 1:1 méretű nyomtatás.
- A generálás közben a beírt személyes adatokat nem küldjük szerverre.

## Gyors indítás

1. Töltsd le a GitHub-projektet.
2. Nyisd meg az `index.html` fájlt böngészőben.
3. Válassz nyelvet, és elsőként **kitalált tesztadatokkal** próbáld ki.
4. Generáld le, majd töltsd le SVG/PNG formátumban vagy nyomtasd ki 100%-os méretben.
5. A QR-kódot ellenőrizd egy másik telefonnal, kikapcsolt internetkapcsolat mellett.

Az összes szükséges statikus összetevő helyben található: `index.html`, `assets/app.js`, `assets/i18n.js`, `assets/style.css`, `assets/qrcode.min.js`.

## Adatvédelem és biztonság

A QR-kódban található adatok **bárki számára kiolvashatók**, így a TAJ és az egészségügyi információk megadása opcionális. A saját megadású vércsoport nem helyettesíti az orvosi ellenőrzést. A natív telefonos QR-olvasók eltérően jeleníthetik meg a szöveges tartalmat, ezért minden kész kártyát fizikailag is tesztelni kell.

## Minta

A GitHubon csak a tulajdonos **Kisstontour** motoros mintakártyája szerepel: `examples/Kisstontour_own_card.svg` (a korábban nyilvánosan megadott UPM-831 rendszámmal). A látványterven lévő QR nem ellenőrzött, éles vészhelyzeti QR-kód. Valódi más személy egészségügyi adatait nem tároljuk a nyilvános repositoryban.

## Fejlesztői dokumentáció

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
```

**Projektállapot:** v1.1 — digitális QR- és böngészős ellenőrzések PASS; részletek a [tesztjegyzőkönyvben](docs/TEST_RESULTS.md). Fizikai nyomtatás, készülékes beolvasás, NFC és élő Pages telepítés még ellenőrizendő.

**Licenc:** a QRCode.js MIT-licencű; a saját projekt forráskódjához még nincs kiválasztott nyílt forrású licenc.
