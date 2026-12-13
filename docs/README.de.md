# Emergency Card Creator

**Kostenloser, offlinefähiger Generator für Notfallkarten.**

**Sprachen:** [Magyar (Standard)](../README.md) · [English](README.en.md) · **Deutsch** · [简体中文](README.zh-CN.md)

## Funktionen
Erstellt Notfallkarten im Scheckkartenformat (85,60 × 53,98 mm). Der QR-Code speichert **lesbaren mehrzeiligen Text** und keinen Weblink. Die lokal enthaltene JavaScript-Anwendung überträgt keine eingegebenen Daten an einen Server. Im Editor stehen Ungarisch, Englisch, Deutsch und vereinfachtes Chinesisch zur Auswahl.


### Funktionen in v1.2
20 Karten- und 20 Aufkleberdesigns; unabhängige Aufkleberform, lokal verarbeitetes eigenes Hintergrundbild, getrennte QR-/NFC-Feldauswahl, 10 zusätzliche Notfallfelder und Handy-Hintergrund (1080 × 1920). NFC-Export: NDEF, Type-2-TLV, HEX und Schreiber-JSON mit Kapazitätsprüfung für NTAG213/215/216. Der gedruckte QR enthält Text ohne URL; NFC-URI optional.

[Recherche](RESEARCH.md) · [NFC-Export](NFC_EXPORT.md) · [v1.2 QA](TEST_RESULTS_V1.2.md)

## Erste Schritte
1. Repository herunterladen.
2. `index.html` im Browser öffnen.
3. Sprache auswählen und zunächst **fiktive Testdaten** eingeben.
4. Karte als SVG/PNG oder den QR-Code als PNG/Text exportieren; alternativ bei 100 % drucken.
5. Mit einem zweiten Smartphone ohne mobile Datenverbindung scannen.

## Wichtige Hinweise
Die Darstellung von Text-QR-Codes variiert je nach Smartphone. QR-/NFC-Daten sind öffentlich lesbar; medizinische Identifikationsnummern nur bewusst eintragen. Angaben zur Blutgruppe ersetzen keinen medizinischen Nachweis.

Als Bildbeispiel ist ausschließlich die eigene Kisstontour-Motorradkarte in `examples/Kisstontour_own_card.svg` enthalten; der dargestellte QR-Code ist nicht als produktiver Notfallcode verifiziert.

## Entwicklung
[AI-Übergabe](START_HERE_AI.md) · [Roadmap](ROADMAP.md) · [Architektur](ARCHITECTURE.md) · [Sicherheit](SECURITY.md) · [Sprachen](I18N.md)

```bash
node --check assets/app.js
node --check assets/i18n.js
```

**Status:** Quellcode synchronisiert; praktische Geräte- und Drucktests stehen noch aus. NFC-Schreiber und Online-Profile sind spätere Module. Für den Projektcode wurde noch keine Open-Source-Lizenz festgelegt.

## v1.3 Druck- und Projektfunktionen
Lokaler Import/Export bearbeitbarer `.ecc`-Dateien (unverschlüsselt; privat aufbewahren), QR-Textvergleich und -import, optionaler nativer QR-Bilddecoder, separate Rückseite mit bis zu drei HTTPS-QR-Codes und sichtbarem Hinweis, SVG/600-DPI-PNG, A4-Mehrfachdruck mit Schnittmarken und QR-Datenblatt. Physischer Druck, NFC-Schreiben und universelle Bilddekodierung sind noch nicht verifiziert. [Testbericht](TEST_RESULTS_V1.3.md).

## v1.4: Tier- und Gepäckanhänger

Öffne [tags.html](../tags.html). Sieben Nennmaße, Haltername/Telefon und Tiername (nur Tiermarke), separater QR, SVG/PNG mit 600 DPI, Druck 1:1. 48 NFC/HF-RFID-Exportprofile, keine Hardwaretreiber; tatsächliche Kapazität bei anderen Tags angeben. Type-4-NLEN/logisches NDEF. LF/UHF/Tierimplantate werden nicht unterstützt. [NFC](NFC_EXPORT.md) · [QA](TEST_RESULTS_V1.4.md).

## v1.5: 20 zusätzliche Aufkleberdesigns
Unter Gestaltung → Aufkleber → Neue Aufkleberdesigns stehen jetzt insgesamt 40 Aufkleberdesigns zur Verfügung. 20 Kartendesigns bleiben unverändert. Die neuen Vorlagen unterstützen vier Formen, lokale Hintergrundbilder und einen 40-mm-QR-Bereich. .ecc bleibt kompatibel. 80/80 Kombinationen digital ausgelesen; physische Druck- und Handytests stehen aus. [Recherche](STICKERS.md) · [QA](TEST_RESULTS_V1.5.md).

## v1.6: 100 zusätzliche thematische Aufkleber
Insgesamt 140 Aufkleberdesigns in Themengruppen: Spiele, Militär, Dienst, Cartoon, Motorrad, Tiere, Reisen, Symbole und Premium. Eigene inoffizielle Vektormotive, vier Formen, 40-mm-QR. Karten- und NFC-Funktionen unverändert. 400/400 digitale QR-Tests bestanden; physische Tests stehen aus. [QA](TEST_RESULTS_V1.6.md).

## v1.7: 500 Aufkleberdesigns
360 neue eigene Vektordesigns in 18 Gruppen: 90 Motive mit vier Gestaltungen (Cover/Poster, Comic, Neon, Schwarzweiß-Gravur). Musik, Cover-Konzepte, Animation, Film, Serien, Fantasy, Spiele, Motorsport, Taktik und Surrealismus. 500 Aufkleber-, 20 Kartendesigns, vier Formen, 40-mm-QR, lokale Suche und eigene Hintergrundbilder. Keine offiziellen Cover oder lizenzierten Bilder enthalten. 1.440 SVG-Struktur-/Maßprüfungen und 360 QR-Rücklesetests in der empfohlenen Form; vollständige Integration und physische Tests ausstehend. [QA](TEST_RESULTS_V1.7.md).

## v1.8: Figuren und Konturaufkleber
Acht neue eigenständige Illustrationen mit individuellen Konturen und festen Maßen, insgesamt 508 Aufkleberdesigns; 20 Karten unverändert. Auswahl unter Figuren & Konturaufkleber. 40-mm-QR, transparenter Außenbereich im SVG/600-DPI-PNG, lokale Hintergründe und Projektdateien. Eigene inoffizielle Grafiken, keine Schneidemaschinendatei. Gezielte 8/8 QR-Tests bestanden; vollständige Regression und physische Prüfung offen. [QA](TEST_RESULTS_V1.8.md).
