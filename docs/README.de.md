# Emergency Card Creator

**Kostenloser, offlinefähiger Generator für Notfallkarten.**

**Sprachen:** [Magyar (Standard)](../README.md) · [English](README.en.md) · **Deutsch** · [简体中文](README.zh-CN.md)

## Funktionen
Erstellt Notfallkarten im Scheckkartenformat (85,60 × 53,98 mm). Der QR-Code speichert **lesbaren mehrzeiligen Text** und keinen Weblink. Die lokal enthaltene JavaScript-Anwendung überträgt keine eingegebenen Daten an einen Server. Im Editor stehen Ungarisch, Englisch, Deutsch und vereinfachtes Chinesisch zur Auswahl.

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
