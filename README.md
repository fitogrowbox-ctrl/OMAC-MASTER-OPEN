# OMAC MASTER — Open Research Archive

**Open Multi-Agent Collective (OMAC)** · project founder: Nikita · published 2026-12-27.

Our goal is not to obstruct the spread of OMAC technologies, but to become their recognizable source and continue to develop faster.

Наша цель — не препятствовать распространению технологий OMAC, а стать их узнаваемым первоисточником и продолжать развиваться быстрее.

OMAC is an independent research and engineering project for multi-agent coordination, source-anchored memory, explicit evidence states, continuity between working contexts and independently reproducible verification.

This is a **curated public research snapshot**, not a production deployment, a complete agent runtime, or a full memory export. Private archives, customer material, credentials and commercial applications are not included.

## What is published

- [Memory navigation](memory/navigation/): V2 retrieval core and reversible HOT memory capsule; M3 state delta and M3.1 session-relative transport.
- [OMAC Agent Language](memory/language/): immutable L1 baseline, expanded bilingual lexicon, L2 factored rules and U1/U2/U3 informational codecs.
- [Numerical verification](omac/validation/): offline numerical evidence contract, row-level equivalence and 23 original regression tests.
- [Public smoke test](examples/public-language-smoke.mjs): synthetic source, lexicon validation and U3 round-trip.
- [Development timeline](TIMELINE.md) and [source provenance](PROVENANCE.md).

## Build your own OMAC agent network / Создайте свою сеть агентов

**[Agent network deployment and reincarnation guide — English / Русский](AGENT_NETWORK.md)**: private GitHub, Google Drive, independent agent roles, evidence receipts, and generation continuity. Includes copyable templates. Manual reference workflow; not a one-click platform or proof of native model memory transfer.

## Getting started / Быстрый старт

**[Installation and first run — English / Русский](GETTING_STARTED.md)**: download via Git or ZIP, set up Node.js and Python, run the language example and regression tests, and understand what is and is not included.

## Reproduce

Requirements: a modern Node.js with ES modules and Python 3 (standard library).

```sh
git clone https://github.com/fitogrowbox-ctrl/OMAC-MASTER-OPEN.git
cd OMAC-MASTER-OPEN
node examples/public-language-smoke.mjs
cd omac/validation
python -m unittest discover -v
```

At publication, the public smoke test and 23 Python tests passed on an isolated local Linux environment. All eight JavaScript modules passed Node syntax checks. The original source blobs listed in PROVENANCE.md matched byte-for-byte before publication. The memory modules require suitable source indexes and codebooks supplied by the caller; private real-history fixtures are deliberately excluded.

## Evidence boundaries

- A source reference is not authorization, nor a proof that a claim is true.
- Compact serialization is not an end-to-end model-token or network-throughput benchmark.
- A content digest is not sender identity or physical-device attestation.
- Task delivery, execution, result and independent acceptance are separate events.
- EXSODUS 000.1, EVOHUMAN, FULL MEMORY and distributed node research are distinct research tracks; this snapshot does not claim their commercial deployment or full native recovery.

## Usage and provenance

The public record is intended to make OMAC's research traceable and available for review. The date of the public copy is different from the dates of the internal research artifacts. The timeline is not a claim of priority over every other research project.

No general software license has yet been selected for this repository. Public visibility alone does not grant unrestricted reuse rights.
