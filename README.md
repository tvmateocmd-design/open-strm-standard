# RelayStream Open-STRM Standard

RelayStream is an open-source framework for decentralized media coordination, storage orchestration, metadata indexing, and media discovery.

## Current gateway: v3 manifest prototype

The [v3 manifest gateway](demos/three-provider-failover/gateway-v3-manifest/README.md) is the latest gateway implementation in this repository, synchronized from the November 23, 2026 source snapshot on December 3, 2026. It loads asset identity, provider locations, retrieval order, and the object integrity inventory from `asset.open-strm.json`.

- One playback URL routes VOD retrieval across **Sia → Storj → Lighthouse**.
- Every upstream media object is checked against its configured byte length and SHA-256 hash before delivery.
- Manifest validation restricts object paths and keeps Sia credentials at the local renterd origin. A second synthetic asset demonstrates different segment names and provider locations without changing gateway code.
- The v3 suite has 20 local automated tests; the retained v2 baseline has 16. Run both from the repository root with `npm test` on Node.js 24+, without installing dependencies.
- This remains a local, single-asset VOD prototype using a draft gateway manifest profile. It is not a production service or a finalized Open-STRM standard. Solana rights integration remains separate development work; the gateway performs no blockchain transactions.

The [v2 baseline](demos/three-provider-failover/README.md#v2-baseline) and its [historical playback evidence](demos/three-provider-failover/evidence/README.md) are retained. Two recorded Windows runs completed sequential gateway-simulated outages with no browser-recorded stalls; those records describe v2, not new v3 playback verification. The separate live HLS pipeline previously demonstrated on desktop and Android Chrome is not this VOD gateway.

See the [v3 validation record](demos/three-provider-failover/gateway-v3-manifest/VALIDATION.md) for source provenance and the limits of the December 3 checks.

## Overview

The Open-STRM Standard is being developed to explore how decentralized storage networks, metadata systems, and media applications can work together through a unified coordination layer.

RelayStream focuses on:

* Media ingestion workflows
* Metadata management
* Storage orchestration
* Decentralized media discovery
* NFT-linked media assets
* Open infrastructure standards

## Current Development Areas

### Storage Research

RelayStream is actively evaluating decentralized storage technologies including:

* Sia Storage
* Storj
* Filecoin
* 0G

### Media Ingestion

Current prototype development includes:

* FFmpeg-based media ingestion
* HLS packaging workflows
* Media asset organization
* Metadata generation

### Media Coordination

Research is focused on:

* Asset indexing
* Storage mapping
* Retrieval coordination
* Open metadata standards

## Repository Contents

This repository contains prototype code, architecture experiments, metadata workflows, and development materials related to the RelayStream project.

Current files include:

* Metadata generation tools
* Asset registration experiments
* Stream registration workflows
* Open-STRM prototype components

## Review Materials

### Sia Storage Proof Demo

Documentation related to the RelayStream Sia Storage proof-of-work demonstration can be found here:

- demos/sia-storage-proof/README.md

This material documents hands-on evaluation of Sia Storage including contracts, buckets, object uploads, storage organization, and review of Sia developer tooling.

### HLS Ingestion Workflow

Example ingestion workflow documentation can be found here:

- demos/hls-ingestion-proof/ffmpeg-hls-example.ps1

This example demonstrates the type of FFmpeg-based processing used to generate HLS manifests and segmented media output.

### Sia Integration Notes

Architecture notes regarding Sia evaluation and integration can be found here:

- docs/sia-integration-notes.md

These notes describe how decentralized storage is being evaluated within the RelayStream Open Ingestion Engine architecture.


## Project Status

Active Development

## Website

https://relaystream.org

## GitHub Owner

Michael Lipson
VAL IT Tech Solutions

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) for the full terms.

Copyright 2026 Val IT Tech Solutions, LLC, subject to confirmation of the ownership of individual contributions. The Apache 2.0 license does not grant trademark rights to the RelayStream or Open-STRM brands.

