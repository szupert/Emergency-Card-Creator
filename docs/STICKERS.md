# Matrica-arculatok — v1.5

2026-12-13. A korábbi 20 közös arculat mellett 20 új, csak matricához választható eredeti SVG-stílus készült. A 20 bankkártyasablon változatlan. Az új arculatok nem külső gyártók grafikáinak vagy védjegyeinek másolatai.

## Nemzetközi funkcionális inspiráció

| Forrás | Megfigyelés | Saját megoldás |
|---|---|---|
| [KINTAG](https://kintag.co/) | Látható sisakcímke, nagy ICE-jelzés, időjárásálló matt hordozó ajánlása | Motoros/sisak grafika, nagy kontraszt, ténylegesen offline QR. |
| [MyRiderID](https://myriderid.com/) | Sisak- és kerékpáros felhasználás, kültéri matrica | Motoros, városi/országúti és MTB arculatok. |
| [Taggisar](https://www.taggisar.co.uk/products/single-ice-sticker) | Kerékpár, gyerek- és munkavédelmi sisak | Jól észrevehető, külön sport- és munkavédelmi arculatok. |
| [OneLife iD](https://onelifeid.com/news/view/emergency-ID-sticker) | Hegymászás, síelés, vízi sport, két élénk színkombináció | Sísisak, hegyi túra, vízi és repülősport grafika. |
| [iHELP SOS Tag](https://www.ihelptag.com/sos-tag/) | Kerek kis matrica, otthoni tábla, fekete-piros és sárga megjelenés | Kerek, négyzetes, hosszúkás, nagy formák; otthoni és egészségügyi arculat. |
| [ICESCAN](https://icescan.eu/en/product/sos-stickers-nfc-qr-2-pack/) | Kisméretű, NFC-t is tartalmazó címkék | NFC export külön marad. A 20 mm-es online QR-méretet nem vesszük át a nagyobb offline payloadra. |
| [SOSTICKER](https://sosticker.com/en/sos-qr/) | Látható elhelyezés futáshoz, túrához és kerékpározáshoz | Felhasználás szerint megkülönböztetett sablonok. |
| [DENSO WAVE](https://www.qrcode.com/en/howto/code.html/index.html) | Négy modul széles kötelező üres védősáv | Az eredeti QR-generátor, fehér háttér, fekete modulok; 40 × 40 mm teljes QR-terület. |

Ez célzott nemzetközi mintavétel, nem a teljes világpiac auditja vagy termékek fizikai minősítése. A forrásokban szereplő online profilokat, felhőfüggőséget, beolvasáskövetést és fizikai anyagtulajdonságokat nem vettük át.

## Új arculatok

Sisak ICE, narancs motoros, láthatósági citromsárga, túramotor iránytű, vintage motoros, motocross, városi kerékpár, mountain bike, országúti kerékpár, sísisak, túrázó topográfia, futó, vízi sport, repülősport, autós, munkavédelmi sisak, utazó, egészségügyi figyelmeztető, otthoni nagybetűs, fekete-fehér gravír.

Mind a 20 új stílus használható a 65 mm kör, 60 × 60 mm, 70 × 45 mm és 80 × 80 mm alakokkal. Az automatikus mód az arculathoz rendelt ajánlott formát választja. Az összes matrica: 40 arculat; az új 20 arculat 80 explicit alak-kombinációt ad. A saját háttérkép, az átlátszóság és illesztés továbbra is használható. A szövegek és QR védett, átlátszatlan felületre kerülnek. A képen nincs valótlan NFC-jelölés vagy egészségügyi állítás.

## Használat / gyártási korlátok

`index.html` → Megjelenés → Kivitel: Matrica → Új matricastílusok. A sablon és a forma együtt menthető az `.ecc` projektbe. A régebbi projektek változatlanul visszatölthetők. SVG, 600 DPI PNG, 1:1 nyomtatás, A4 elrendezés.

A névleges méret nyomtatási méret, nem a képernyőn látható fizikai méret. A grafika nem teszi a matricát automatikusan fényvisszaverővé, UV-/vízállóvá vagy sisakra alkalmassá; megfelelő hordozó, tinta, laminálás és a sisak gyártójának jóváhagyott ragasztója szükséges. A QR környezetében kerülendő a tükröződés, erős görbület és a fedő grafika. A nyitott QR-t bárki leolvashatja, ezért látható matricán csak tudatosan kiválasztott vészadatokat használjunk. A fekete-fehér stílus gravírozáshoz is exportálható, de fizikai lézeres próba szükséges. Nem helyettesíti a kötelező jelöléseket.

## v1.6 — 100 tematikus motívum
10 csoport: posztapokaliptikus/sci-fi játékok, akció/versenyjátékok, katonai/taktikai, rendőr/mentés/szolgálat, vicces/rajzfilmes, motoros/stunt, állatok, utazás/sport/outdoor, ikonok/pop, prémium/geometria/gravír. Csoportonként 10 eredeti vektorgrafika. A STALKER, Metro 2033, Most Wanted, Fallout, Cyberpunk és egyéb játékok csak inspirációként szerepelnek. Nincsenek átvett játéktextúrák, hivatalos jelvények vagy licencelt karaktergrafikák. A rajzfilmes szivacs saját figura. Minden motívum négy alakban választható, az eredeti 40 matricastílus is megmaradt. Lásd [v1.6 teszt](TEST_RESULTS_V1.6.md).
