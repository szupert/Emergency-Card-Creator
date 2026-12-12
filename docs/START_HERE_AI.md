# START HERE — AI development handoff

Project: **Emergency Card Creator** · GitHub: `szupert/Emergency-Card-Creator`.

## Current state
- Existing separate offline QR web generator handoff: `EmergencyCard_FREE_OFFLINE_Arculat_v1.zip`.
- Existing separate server-side prototype: `emergency-profile-mvp-v3-qr-generator.zip`.
- Previous complete handoff archive: `EmergencyCard_AI_HANDOFF_2026-09-10.zip`.
- **This repository is the new canonical version-control home, but is not yet a full verified import.** Never infer features from prose without reviewing code.
- Repo was observed as **public**. Keep secrets and personal data out, including test personas resembling real people.

## Closed decisions
1. Product: Emergency Card Creator; discrete Kisstontour branding.
2. Free offline QR creation is the guaranteed base functionality.
3. QR stores multiline human-readable emergency data, not a URL.
4. Two card themes: black/yellow, black/white. ISO ID-1 card size.
5. Planned hardware: NTAG216 (888 bytes user memory) + ACR122U-compatible USB PC/SC reader.
6. NFC text + URL in NDEF is an experiment; **app-free offline text display is NOT uniform on iPhone/Android**.
7. The QR should only contain data consented to be public; TAJ is optional.
8. Online server and SMITH integration must be separate, optional and secured.

## Verified earlier vs not verified here
The archived standalone generator had a reported machine QR decode PASS for Hungarian UTF-8 data; physical printing, iOS/Android native-camera UX and NFC batch writing remain **unverified**. This GitHub repo import is not yet verified.

## Next single task
Import the complete standalone offline generator (HTML/CSS/JS plus locally bundled QR library) from the offline v1 ZIP **without bringing in generated personal cards or real IDs**. Run JS syntax check, QR decode smoke test and visually verify SVG/PNG export. Commit a working checkpoint before integrating the online app.

## Anti-loop
Make one scoped change at a time; don't repeat a failed operation without new evidence. Maintain CHANGELOG and tested checkpoints. Do not re-research fixed hardware without new evidence.
