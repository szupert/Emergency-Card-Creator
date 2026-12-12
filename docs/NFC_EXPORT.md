# NFC programozási kimenet — v1.2

Az ECC helyben állít elő szabványos NDEF Well Known TEXT (T, UTF-8, kiválasztott IANA nyelvkód), illetve opcionális URI (U, HTTP(S), prefix-tömörített) rekordokat. Az offline nyomtatott QR-ban nincs online URL. Az NFC-s URI külön, opcionális, és nem feltétele a QR használatának.

## Memóriakorlátok

| Chip | Névleges user memory | Gyári CC adatméret | Max. egyetlen HU ASCII TEXT rekord (TLV-vel) |
|---|---:|---:|---:|
| NTAG213 | 144 B | 144 B | 134 B |
| NTAG215 | 504 B | 496 B | 481 B |
| NTAG216 | 888 B | 872 B | 857 B |

A kalkulátor pontosan a létrehozott **Type 2 TLV** hosszát méri: NDEF rekordfejlécek, nyelvkód, szöveg UTF-8 byte-okban, opcionális URI, TLV hosszmező (rövid vagy kiterjesztett), FE terminátor. Az értékek gyári, üres, formázott Type 2 felhasználói területre vonatkoznak. Egyedi TLV, fenntartott terület vagy módosított CC esetén a fizikai writer a kártyáról olvassa ki a valós határt; nem módosíthatja a CC-t.

## Exportok
- `ECC_NTAG216_NDEF.bin`: tiszta NDEF üzenet; NDEF-tudatos íróprogram bemenete.
- `ECC_NTAG216_Type2_TLV_page04.bin`: NDEF Message TLV + terminátor, **a 04h adatoldaltól**, nem teljes chipdump. Nincs UID, lock byte, CC, konfiguráció, jelszó vagy gyártói terület.
- `ECC_NTAG216_NDEF_HEX.txt`: mindkét reprezentáció olvasható HEX formátumban.
- `ECC_NTAG216_writer.json`: `ecc-nfc-job/v1`, chip, kapacitás, felhasznált byte, rekordok, mindkét HEX, írási elv. Ezt a saját ACR122U/PCSC íróprogramunk később olvashatja be.

A fájl nem automatikusan kompatibilis minden gyártóprogram nyers dump importjával. A bináris exportot nem szabad vakon teljes tag-dumpként importálni. A következő mérföldkő a PC/SC writer: kártyatípus és CC felismerése, jogosultság és üres/saját adat ellenőrzése, célzott írás kizárólag az adatoldalakra, byte-pontos visszaolvasás, PASS/FAIL. Írás közbeni hibánál ne legyen érvényesnek jelölt részleges üzenet. Nincs automatikus zárolás.

## Rekordsorrend és készülékek
Szöveg első / URL első / csak szöveg. Az iPhone háttérolvasása a támogatott URI rekordot keresi; nincs garantált automatikus offline TEXT képernyő. A kártyára nyomtatott, link nélküli szöveges QR a független offline tartalék. Fizikai írás és Android/iOS kamerás próba még nincs igazolva. DESFire Type 4 tag esetén más fájlstruktúra és kapacitás-ellenőrzés szükséges; v1.2 TLV exportja nem erre való.

Az exportok személyes adatokat tartalmazhatnak: ne töltsd fel nyilvános GitHubra vagy nyilvános megosztóra. Az NFC-ben tárolt vészadatok nem titkosítottak.

## v1.4 – kibővített NFC/HF RFID exportprofilok

A két felület (index.html és tags.html) ugyanazt az NDEF motort használja. A 48 profil **exportcél**, nem 48 fizikailag tesztelt íródriver. Az első három NTAG v1 JSON/TLV változatlan. Az új profilok `ecc-nfc-job/v2` formátumúak. A v2 job NDEF rekordokat, NDEF HEX-et, családot, kapacitást és annak értelmezését tartalmazza; a drivernek ismernie kell a v2 sémát. Az új profiloknál nincs hardverírás, hitelesítés, kulcskezelés, formázás vagy automatikus zárolás.

| Család | Választható profilok | Kapacitás és kimenet |
|---|---|---|
| Type 2 | NTAG203, 210, 212, 213/215/216, 213F/216F, 213 TagTamper, I²C plus 1K/2K; Ultralight, EV1 48/128, C; ST25TN; generic | Régi három: gyári CC TLV-terület, raw page04 TLV; mások: a már formázott, írható tag tényleges maximális NDEF-üzenetmérete megadandó. Csak logikai NDEF, nem page dump. |
| Type 4 | DESFire EV1 2/4/8K, EV2 2/4/8/16/32K, EV3 2/4/8/16K; NTAG424 DNA/TT; ST25TA; generic NLEN16 | NDEF-fájl mérete **NLEN-nel együtt** a tényleges CC szerint. NTAG424 gyári fájl 256 B (254 B üzenet); többi manuális. `Type4_NLEN.bin` = 2-byte nagy endian hossz + NDEF, nem teljes kártyadump. |
| Type 5 | ICODE SLIX/SLIX2/DNA, ST25TV512C/02KC, ST25DV04/16/64Kbit, NTAG 5, generic | Megmért maximális NDEF-üzenetméret a formázott tagon; logikai NDEF/HEX/JSON, CC és reserved blokkok nem kerülnek exportba. |
| HF RFID | MIFARE Classic 1K/4K, Plus | Kizárólag NDEF-re formázott saját, írható kártyához logikai üzenet. Nincs szektordump/kulcs, nem garantált a telefonos kompatibilitás. |
| Type 3 / Type 1 | FeliCa, legacy Topaz | Formázott és támogatott taghoz, mért kapacitással logikai NDEF. Nincs blokk-/memóriadump. |

A manuális kapacitás üresen hagyása letiltja az exportot. A megadott gyári maximális memória csak felső korlát, nem ígért NDEF-kapacitás. A valós NDEF terület a formázás, CC, fenntartott régiók és hozzáférési jogok függvénye. A generátor a választott reprezentáció **tényleges bájthosszát** számolja; a Type 4-nél a két NLEN bájtot is, a logikai profiloknál az NDEF-üzenet hosszát (a chip-specifikus tárolási overheadet a mért maximális üzenetméret már figyelembe veszi). A régi v1 raw exportot is csak saját, megfelelően formázott tagon és a CC/reserved/lock adatok ellenőrzése után használhatja a későbbi writer. ACR122U: az ACS szerint ISO14443 A/B, FeliCa, NFC (13,56 MHz), nem ISO15693. A klón kompatibilitását külön teszteljük. ISO15693 Type 5-höz NFC-V olvasó szükséges. A 125 kHz (EM410x, T5577), 134,2 kHz állatimplantátum, UHF EPC Gen2 860–960 MHz **nem NDEF/NFC kompatibilis**, nem támogatott írásra; külön hardver és protokoll kell, nem része a vészadat-tárolásnak. Nem exportálunk UID/EPC írást. Az ACR122U + NTAG216 teszt marad az első gyártási cél.

Források: [NXP NTAG213/215/216 CC](https://docs.nxp.com/bundle/NTAG213_215_216/page/topics/capability_container_cc_bytes.html), [NTAG210/212](https://www.nxp.com/products/NTAG210_NTAG212), [Ultralight EV1](https://www.nxp.com/products/rfid-nfc/mifare-hf/mifare-ultralight/mifare-ultralight-ev1:MF0ULX1), [DESFire EV3/EV2/EV1 kapacitások](https://www.nxp.com/products/MF3DHx3?tab=Buy_Parametric_Tab), [NTAG424](https://www.nxp.com/products/NTAG424DNA), [ICODE SLIX2](https://www.nxp.com/products/SL2S2602), [ST25 NFC RFID család](https://www.st.com/en/nfc/st25-nfc-rfid-tags.html), [ACS ACR122U](https://www.acs.com.hk/en/products/3/acr122u-nfc-reader/). A fizikai teszt hiánya miatt egyik új chiphez sem ígérünk igazolt programozhatóságot.
