# Roadmap

## Phase 0 — repository bootstrap
- [x] Establish GitHub repository and project decisions.
- [ ] Import offline generator + vendor QR library from tested archive.
- [ ] Verify deterministic QR payload and UTF-8 round trip.
- [ ] CI JavaScript validation, QR smoke test, publish a stable release.

## Phase 1 — free offline creator
- [ ] Browser QA: desktop Chrome/Firefox/Edge, Android Chrome, iOS Safari.
- [ ] Card template print QA: 85.60 × 53.98 mm / correct QR quiet zone.
- [ ] SVG/PNG download QA; accessibility review.
- [ ] Add independent QR layouts only after decode tests.
- [ ] GitHub Pages when source is complete and verified.

## Phase 2 — NFC production
- [ ] Implement versioned compact data schema and precise NDEF byte counter.
- [ ] ACR122U PC/SC read, write, read-back verify.
- [ ] NTAG216 tests on physical cards; 100-card batch log.
- [ ] Experimental DESFire interoperability after basic workflow passes.

## Phase 3 — optional online engine
- [ ] Review and import separately the PHP v3 prototype.
- [ ] Auth, field visibility, GDPR privacy, deletion, backups, rate limiting, Turnstile tests.
- [ ] SMITH bridge: authenticated API; no public/raw medical-data access.

Do not deploy online personal health records on GitHub Pages.
