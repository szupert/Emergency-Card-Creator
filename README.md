# Emergency Card Creator

**Free, offline-first emergency card generator.** A printable QR card must remain usable without an internet connection, account, subscription, or dedicated scanning app.

**Project status:** initial GitHub bootstrap. The tested offline generator and historical online MVP are preserved in earlier handoff archives; this repository is being populated incrementally. Do not treat the repository as a production medical service yet.

## Product principles
- Offline QR encodes **plain readable multiline text, not an URL**.
- A scanning phone's built-in UI is device-dependent; no universal styled offline landing page can be guaranteed without an app or internet.
- Cards: ISO/IEC 7810 ID-1 size **85.60 × 53.98 mm**.
- Two baseline designs: black/yellow and black/white; customizable branding.
- Brand: **Emergency Card Creator**. Small credit: **Powered by Kisstontour**.
- Creation is free. No tracking, analytics or data uploads in the offline editor.
- Optional online profiles and NFC writer are separate modules, not requirements for scanning the QR.
- A public repository must contain **no actual medical data, TAJ, access tokens or user files**.

## Project map
See [docs/START_HERE_AI.md](docs/START_HERE_AI.md), [docs/ROADMAP.md](docs/ROADMAP.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/SECURITY.md](docs/SECURITY.md).

## Current tested source checkpoint
EmergencyCard_FREE_OFFLINE_Arculat_v1.zip (previous ChatGPT handoff archive).
The original archive has: index.html, assets/app.js, assets/style.css, assets/qrcode.min.js and testing notes. Before calling the GitHub-hosted web app working, verify those files are all present and pass the documented QR scan regression test.

## Local development (once frontend files are synchronized)
Open `index.html` in a browser, or start a local static server with `python -m http.server 8080`.

## License
No open-source license has been assigned yet. Public visibility alone **does not grant permission to reuse**. Choose a license before announcing an open-source release.
