# Source provenance — first public snapshot

Published on 2026-12-27 from the OMAC MASTER research project. The following original files were copied from the internal source's main branch without modifications; every blob was verified against its exact Git SHA-1 locally before publication. The separate public repository deliberately does not inherit the internal history.

| Public path (original path retained) | Original Git blob SHA-1 |
| --- | --- |
| `memory/navigation/omac_memory_core_v2.mjs` | `77b3d1b40669836c455c63888b0a63d89277cae0` |
| `memory/navigation/omac_memory_capsule_v2.mjs` | `1a72900f0badc8dc867aa3bd890afb156a69793a` |
| `memory/navigation/omac_memory_delta_v3.mjs` | `44276fe07e61391764f78056352d5c33d64139bb` |
| `memory/navigation/omac_memory_delta_session_v31.mjs` | `a00f973331ab54ff68cd26c37725ae3c8b4d7591` |
| `omac/validation/g8_numeric_evidence_v1.py` | `2d401ae05b08217f095d7ea9f1c4e782a5cc8eca` |
| `omac/validation/g8_numeric_equivalence_v2.py` | `6a7c353a155049f1f154f1066eafe34dbbf05beb` |
| `omac/validation/test_g8_numeric_evidence_v1.py` | `27fa9471e7a4de7fbb70445b4baf2e532a303535` |
| `omac/validation/test_g8_numeric_equivalence_v2.py` | `1f12305a2419b4a97f7f436de7634da1d6ac7b1c` |
| `memory/language/omac_agent_language_l1.mjs` | `715855dba1e0a45a2c50ee9c586e8ad4acd303ab` |
| `memory/language/omac_agent_language_u2.mjs` | `a0a36e9aac9110c8a47250c5b39b9c78b3e98c96` |
| `memory/language/omac_agent_language_l2.mjs` | `7b8f49143b0a11393e49e06d8b0ea4ddb2b2f742` |
| `memory/language/omac_agent_language_l1_baseline_v1.mjs` | `a4bb9f0de1d20a69c83bbb744d026c5949d28e52` |
| `memory/language/OMAC_AGENT_LEXICON_L1_V1.json` | `d4eecf0badd472a0b2d40e7846bc4a411f428be8` |
| `memory/language/OMAC_AGENT_LEXICON_L1_V1_1.json` | `77f2f2a3f7e680505cfadbdf790d086b2e4ad54e` |
| `memory/language/OMAC_AGENT_LANGUAGE_L2_FACTORED_RULES_V1.json` | `a7ddce68f0cde98319c48e9f0bab8ef2fd5e2e24` |

New public documentation (README, TIMELINE, PROVENANCE) and the synthetic language smoke example are newly authored for this snapshot, not historical artifacts.

## Publication verification

- 15 original files: byte-identical to the fetched source blob fingerprints.
- Eight JavaScript modules: Node syntax checks passed.
- L1: 300 atomic terms validated; L2: 3,000 defined terms (300 atomic + 2,700 compositional) validated; U3 synthetic-reference round-trip and malformed packet rejection passed.
- Python: 23/23 numerical evidence/equivalence unit tests passed in isolated Linux.
- Memory V2/M3/M3.1: source and syntax verified; original private history fixtures omitted, no claim of independent end-to-end memory recovery or performance.
- No external actions, device attestation, authenticated execution or model-token measurements claimed.
