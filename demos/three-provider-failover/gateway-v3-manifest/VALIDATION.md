# v3 repository synchronization — December 3, 2026

## Source provenance

Imported from the founder-uploaded `relaystream-v3-source-20261123-101252.zip` snapshot dated November 23, 2026 (215,787 bytes).

Archive SHA-256: `8f8dea6712163471db34809f9d71f91c921209a2780be375160fc86cc6cfd9a9`.

All 11 source files below match the snapshot byte for byte. Windows ZIP path separators were normalized to repository directories. The stale `public/app.js.backup-20261123-095359-116` was excluded. README and validation documentation were added separately; gateway runtime behavior was not changed during this synchronization.

The manifest's `evidenceSource` names the historical `verified-media.json`; that file remains in `../gateway-v2-lighthouse/verified-media.json`, rather than being duplicated here. The two inventories match exactly: 15 objects totaling 183,560,419 bytes. Public provider URLs match the already-published v2 configuration. No media recordings or private credentials were added.

This snapshot is the source used for the update. Changes made on a separate local computer after the snapshot are not established by this comparison.

## Checks performed

- Node.js v24.22.3 on Linux.
- All 30 pre-update repository files matched their GitHub blob hashes at commit `e4bc7994588c9e05ece47b11207fe6ba6d6da16b`.
- All 20 v3 tests passed: 16 gateway checks plus 4 manifest checks.
- Root `npm test` passed all 36 tests across the retained v2 and imported v3 suites, with zero failures or skipped tests.
- JavaScript syntax checks passed for all imported `.mjs` and `.js` files, including the vendored player.
- Byte-for-byte source comparison and manifest inventory consistency checks passed.

Tests use synthetic media and local/injected transports. They cover playlist rewriting, byte integrity, authorization failure, redirect rejection, request cancellation, timeout fallback, two sequential outages, total failure returning 503, control authorization, reset, local dashboard assets, credential isolation, manifest validation, provider-order configuration, and a second asset with distinct segment names.

## Not verified by this update

No real-provider media downloads, storage uploads, Windows/PowerShell execution, browser video decoding, or full playback continuity were performed in this environment. Existing v2 recordings remain historical evidence, not fresh v3 results. No production readiness, network-wide outage resilience, Filecoin deal/durability, or onchain rights claim is made.

## Imported source SHA-256 hashes

| File | SHA-256 |
| --- | --- |
| `Start-Gateway.ps1` | `b401347974c6635402a7e22ca580e793abb0778142b8d4bc95a9abef935b7dc5` |
| `asset.open-strm.json` | `8234877dee45ac413624f37b3084de271f65363a0036ca243ef76d35049592b8` |
| `gateway.test.mjs` | `0641342f3f1e5810eb39e265d10a75fb028f8ecbcfdd0ca147fdf08714246ff1` |
| `manifest.test.mjs` | `4d798e9257c8b79760c23d8693a3a8146ed361ca846c643334a54c3fe9509731` |
| `media.mjs` | `18007e9b79f5aa55f87512524aac755d5efc2b467053c526a560f0c2285ea5a3` |
| `public/app.js` | `a6bd0730d22eb9a6e63d36ab044d274c920f9f1f7ed4e31711b5e5f1cb607eec` |
| `public/index.html` | `11e6a0e196e6478287c980686ea0dda53b645685db0e77504b88190305eaaa69` |
| `public/style.css` | `95abf015acdc133df76ab732d62e8383bedb4a76fb2693c2f920c4169b640dbc` |
| `public/vendor/HLS-LICENSE` | `ca8773cf798c7ed997d4dd7c8e23c348699f8d5b7462636694cc14de6cda12db` |
| `public/vendor/hls.min.js` | `cfc70cc9e9fc63d071919e087670abc760c8fd1bc889b88588026e4d22193bbe` |
| `server.mjs` | `9ab307339cdabc6e18bced59ca7920a8a226ca7558619dd2494d7cbce8626569` |
