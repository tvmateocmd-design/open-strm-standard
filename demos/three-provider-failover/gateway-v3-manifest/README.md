# RelayStream v3 manifest gateway

This is the current local VOD gateway prototype, imported from `relaystream-v3-source-20261123-101252.zip`. Runtime files are unchanged from that November 23 snapshot. The earlier [v2 gateway](../gateway-v2-lighthouse/) and its historical evidence remain available.

## What changed from v2

- `asset.open-strm.json` supplies the asset ID, three provider locations, provider order, playlist information, object names, byte lengths, and SHA-256 hashes.
- The gateway loads and validates that manifest on startup. Provider locations and supported segment names can change without editing gateway code.
- Validation rejects duplicate or unsafe object paths, invalid hashes and sizes, invalid provider order, embedded URL credentials, and a Sia credential destination outside `http://127.0.0.1:9980`.
- Four manifest tests extend the 16 gateway tests. They include a second synthetic asset with different segment names routed across all three providers.
- The snapshot's browser player sets the fragment time-to-first-byte limit to 65 seconds, with a 30-second target forward buffer, 60-second maximum forward buffer, and no back buffer. This accommodates full-object verification before the gateway sends bytes; it does not guarantee uninterrupted playback.

`v3` identifies this gateway implementation. The draft configuration schema remains `relaystream.gateway-manifest/v1`; the root package version belongs to the existing repository experiments. Neither is a claim that the Open-STRM standard has reached version 3.

## Run automated tests

Requires Node.js 24 or newer. No credentials, npm install, or real-provider downloads are needed.

From this directory:

```powershell
node --test .\gateway.test.mjs .\manifest.test.mjs
```

Or run both the v2 and v3 suites from the repository root:

```powershell
npm test
```

## Run on Windows

Prerequisites: Node.js 24+, PowerShell, a local renterd worker at port 9980, its API password, and the matching media objects in bucket `relay-vault` under `this-is-relaystream-extended-hls/`. A clone does not upload or provision media. The configured Storj share and Lighthouse CID are public playback locations inherited from the earlier demo; availability is not guaranteed.

1. Stop any other gateway using port 3088. Leave renterd running.
2. From the repository root, launch v3:

   ```powershell
   cd demos/three-provider-failover/gateway-v3-manifest
   powershell -NoProfile -ExecutionPolicy Bypass -File .\Start-Gateway.ps1
   ```

   The execution-policy override applies only to that process. Enter the local renterd API password at the hidden prompt. The launcher restores its prior environment value on exit. Do not put a password in the manifest or commit private credentials.
3. Open `http://127.0.0.1:3088`, hard-refresh, and start video. The stable playback URL is `http://127.0.0.1:3088/play/index.m3u8`.
4. After playback begins, simulate a Sia outage. Once Storj is serving segments, simulate a Storj outage to exercise Lighthouse fallback.
5. Export run evidence before resetting. Retrieval timings and browser playback observations measure different things.

Each full playback transfers approximately 183.56 MB upstream, plus retries; provider bandwidth charges may apply. Outage controls cancel or block requests only inside this gateway, leaving upstream services running.

## Configure another asset

Edit the trusted local `asset.open-strm.json`, then restart the gateway. Keep `entrypoint` as `index.m3u8`; list it first in `objects`, followed by `.ts` segments in playlist order. Supply exact byte lengths and SHA-256 hashes from trusted source files. Each provider must host matching original objects. The gateway verifies the upstream playlist before rewriting its segment paths to local `/play/` routes.

The profile requires exactly Sia, Storj, and Lighthouse, in a configurable order. Provider base URLs must end with `/`; query parameters belong in the separate `query` object. Public providers require HTTPS; Sia is restricted to the local renterd origin. The launcher currently requires a Sia password even if another provider is first in the order.

Supported media is a flat, unencrypted VOD playlist with `#EXT-X-ENDLIST`. Nested paths, adaptive master playlists, encryption keys, initialization maps, byte ranges, and live playlists are unsupported. Playlist size is capped at 64 KiB, each segment at 16 MiB, and inventory at 10,001 objects. Playlist count and duration fields describe the asset; they are not fresh playback measurements.

## Scope and validation

This is a single-process, single-asset prototype bound to loopback, with at most three concurrent media requests and full-object buffering. Configuration is trusted and unsigned. It is not a public registration endpoint, peer-discovery node, multi-user service, live-channel failover engine, or production deployment. Do not accept untrusted manifests or expose the server through a public tunnel as if it were hardened for public use.

After a successful segment fallback, that provider stays preferred until failure or reset; automatic recovery to the original provider is not implemented. Upstream failures can still cause playback stalls. The internal `verifiedProviders` compatibility field represents configured providers, not a fresh verification of their availability.

See [VALIDATION.md](VALIDATION.md) for source hashes, checks performed, and untested environments. The [existing playback evidence](../evidence/README.md) belongs to v2 and is not relabeled as v3 evidence. Vendored HLS.js retains its [license](public/vendor/HLS-LICENSE).
