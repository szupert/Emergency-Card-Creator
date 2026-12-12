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
