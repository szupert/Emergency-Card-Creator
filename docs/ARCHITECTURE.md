# Architecture

```
GitHub repo
  offline creator (static HTML/JS/CSS, bundled QR)
   ├── browser-only data entry -> human-readable text QR
   ├── on-device print / SVG / PNG
   └── no personal-data upload
  nfc-writer (future PC/SC desktop tool)
   └── compact NDEF on NTAG216 -> read-back verify
  server (future optional private deployment)
   ├── public opt-in profiles, protected account management
   └── SMITH bridge behind authenticated API
```

The GitHub repository and GitHub Pages are **not** a private database. Any data inserted into a QR or public NFC NDEF tag is readable by others. All sample names and identifiers must be synthetic.

Planned architecture keeps source-sharing separate from actual operation: people can generate QR cards offline forever, independent of domain, cloud availability, or SMITH.

Avoid unauthenticated/automatic telemetry of emergency card scans or exposed medical details.
