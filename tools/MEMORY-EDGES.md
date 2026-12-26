# Additional story checks

Use these 26 synthetic memories when testing how a plan becomes a game. They include missed catches, photos that came out blurry, a meal split into unequal quarters, video calls and searches that ended empty-handed.

From the project root with Node 24, run

```sh
node build-stories.mjs
node --test tools/test-memory-edges.mjs
node tools/audit-memory-edges.mjs
node tools/audit-memory-edges.mjs --json
```

Each case contains a human-written proposal and a separate expectation. Only the proposal goes through the existing local Worker harness. Its mock validates each response against the requested schema and uses an in-memory SQLite database. The player runs the resulting plan and original text through the built game with automated controls and a drawing stub. No network access, customer records, credentials, or provider calls are needed.

Read an observation as evidence about one detail. A retained outcome can still have poor artwork or other missing context. These controls cannot measure model performance, visual appeal, live conversion, or how easily a person can play.

| Result | Meaning |
| --- | --- |
| retained | The named detail was present in the observed fields or actions. |
| changed | A measured fact conflicts with the memory. |
| repeated | The game repeated a limited action, such as serving or taking a picture. |
| partial | Some of the intended behavior has no supporting observation. |
| unverified | No count could be established. |
| execution-error | The Worker, review, forwarding, validation, or playthrough failed. |

The report keeps the Worker and built-player fingerprints. Exact event counts can vary with replay order. Use the full case order when comparing builds. The process exits unsuccessfully for a broken observer or execution error. This diagnostic command leaves the existing 100-case suite and scoring thresholds unchanged.

Use `--strict` to fail on any changed, missing or unverified observation. The main memory test command runs this check.
