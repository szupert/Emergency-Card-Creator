# Security and privacy baseline

- This repository is public; no real names + medical attributes, TAJ, policy numbers, private photos, keys, API tokens, logs or exports.
- The offline generator should not send any requests or use trackers/CDNs at runtime.
- The offline QR and NDEF may be read by anyone: make sensitive fields optional and explain consent.
- `Unknown allergy` is not `No allergies`. Blood group on a self-reported tag is not a validated transfusion result.
- Test cards with fictitious identifiers only.
- Any future online service must have a separate security/privacy review: authenticated editing, CSRF, XSS, rate limits, deletion, backups, transport encryption and GDPR-compliant handling.
- NFC on metal requires anti-metal ferrite/antenna construction; test actual materials.
- Do not silently lock/rewrite cards during programming; always read back bytes and report PASS/FAIL.
