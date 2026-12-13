# v1.8 — célzott digitális tesztjegyzőkönyv

Dátum: 2026-12-13. Csak fiktív adatok.

| Új sablon | Névleges teljes méret (mm) | Teljes képből QR + körvonal |
|---|---:|---|
| Robot tartja a QR-t | 105 × 79 | PASS |
| Matrózkacsa ül a QR-táblán | 66 × 107 | PASS |
| Tengeri szivacs öleli a QR-t | 79,5 × 92 | PASS |
| Egykerekező motoros | 121 × 76 | PASS |
| Zóna-túlélő gázmaszk | 95 × 100 | PASS |
| Pszichedelikus bakelit | 109 × 75,5 | PASS |
| Képregénycsillag | 92 × 91 | PASS |
| UFO | 102 × 93 | PASS |

- 8/8 teljes, 1600 px széles renderelt PNG-ből OpenCV QR-visszaolvasás, az eredeti szöveg pontos egyezésével. Mind a nyolc QR 400 × 400 SVG-egység (40 mm), fekete/fehér, négy modulnyi csendes zónával, a négy sarok és 0,3 mm külső ráhagyás a vágási körvonalon belül.
- Nyolc eltérő méret és körvonal. Átlátszó sarok a renderelt PNG-ben; valódi letöltött robot PNG 600 DPI, mérethelyes, alpha-csatorna és QR-visszaolvasás PASS. SVG export és kontúr-azonosító PASS.
- Saját helyi háttér 100% erősséggel: QR változatlan; .ecc mentés/visszatöltés háttérrel; 4 nyelv; korábbi sablonra visszaváltás és alakválasztó feloldása PASS. A kódolók és biléta modul érintetlenek.
- Node NFC regresszió (48 profil), nincs JS futásidejű hiba és HTTP(S) kérés a célzott Chromium-munkamenetben.
- Helyi tesztben az elérhető v1.5/v1.7 forrásfájlokat használtuk, az app.js és index.html alapállapota a v1.7 Git blob SHA-jával egyezett. A változatlan v1.6 sticker-collection.js nem volt helyben hozzáférhető (közvetlen letöltés DNS-hibája); ezért a tesztben az egyetlen régi 100 sablonos modul kihagyásával, 408 helyi választással futott a célzott QA. A GitHub fában ez a modul megmarad, így 508 a teljes választék. Nem állítjuk, hogy a teljes 508-as integrációs regresszió lefutott. A GitHubon megmarad a teljes tesztszkript, alapértelmezésben minden modul szükséges; ECC_SCOPED_QA=1 csak a helyi célzott módhoz.
- Az OpenCV ECI figyelmeztetése mellett a dekódolt szövegek pontosan egyeztek. Nem helyettesíti a készülékes ellenőrzést.
- Nyitott: teljes korábbi integrációs regresszió, fizikai nyomtatás, vágás, Android/iPhone és NFC írás. A nagyobb egyedi méretek szándékosak a 40 mm QR és karakter számára. Az SVG-kontúr nem gyártóspecifikus plotter-job.

Reprodukálás a teljes repóban: `python tests/test_diecut.py`, valamint `node tests/nfc.test.js` és `node tests/nfc-profiles.test.js`.
