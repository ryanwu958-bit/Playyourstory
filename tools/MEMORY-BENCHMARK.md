# Does the game follow the memory?

This benchmark covers 100 original stories in 50 pairs. For each pair, one change in the memory should make an observable difference to play. A helper changes sides, a snack is saved instead of stolen, a different item burns, or a chase takes four laps instead of two. The corpus includes 58 English, 24 Chinese, 10 Spanish, 6 French and 2 mixed Chinese-English cases.

Keep the corpus, labels and answers out of game prompts and published client code. Use synthetic test data only. The offline scorer and tests use local data only. The optional generator requires an explicit paid opt-in. Use Node 24 from the repository root.

## Quick checks

```sh
node tools/memory-bench.mjs check
node --test tools/test-memory-bench.mjs
node tools/memory-bench.mjs prompts > prompts.jsonl
```

The test suite checks the scorer with controlled responses and runs selected checks against the actual game engine. It includes a negative control that deliberately supplies the quiet fallback for every story. Those figures measure whether the evaluator catches a wrong answer. They do not measure generation quality.

The separate pet chase test calls the local recognizer on every memory. It checks nine relevant stories for direction, lap count, landmark, carried object and ending. It also checks that the other 91 stories never enter the chase. The result applies only to recognition. If the repository contains pet-circuit.mjs or the engine exports the recognizer, run the first command. Otherwise point the second command to a trusted local module exporting the same function.

```sh
node tools/memory-bench.mjs circuit
node tools/memory-bench.mjs circuit ./pet-circuit.mjs
```

## Optional generation through the local Worker

Preview a selection without a key, network request or file write.

```sh
node tools/memory-generate.mjs --range 01a-02b --limit 2
```

The following commands incur API charges. Set `PYS_OPENAI_KEY` in the process environment through a secret manager. The runner takes the model preference from `wrangler.jsonc`. A paid run requires `--allow-paid`, `--max-calls` and a new JSON report path. A case can use several model requests, including retries and model substitutions. The ceiling counts individual requests per invocation. Charges depend on which models answer and the tokens used.

```sh
node tools/memory-generate.mjs --allow-paid --range 01a-02b --limit 2 --max-calls 16 --delay-ms 2000 --out run.json
node tools/memory-generate.mjs --allow-paid --range 01a-02b --limit 2 --max-calls 16 --out run.json --resume
```

The runner calls the actual local `design` function with only a synthetic memory and consent. An in-memory SQLite database implements the Worker's D1 operations. The only permitted generation endpoint is the OpenAI Responses API. This measures the text-to-plan pipeline. Images, gameplay, Cloudflare production data and billing configuration remain untouched. The report records plan checks, HTTP status, elapsed time and request counts. It omits credentials, raw memory text, model output, and artwork.

Case IDs range from 01a to 50b. The default limit is two new cases. For all cases use `--limit 100` and a deliberate request ceiling. Each case runs sequentially with at least one second between cases. A checkpoint is written after each finished case. Resume skips completed IDs, including failures, and requires unchanged code and corpus. A case interrupted by the call cap may need to start again on resume. An unexpected process termination can leave a .lock file. Remove it only after confirming that no generator is running against that report.

Compare two saved generation reports with `node tools/memory-bench.mjs compare before.json after.json`. This compares the original checks preserved in the files. Use matching corpus and scoring rules.

## Grade saved results

Each line of `prompts.jsonl` contains a case ID and the story. Keep IDs outside the model input and give the generator only the memory text with its normal settings. The deterministic ordering separates paired inputs. Run each story with a fresh game state. For repeat trials, use a separate answers file per trial.

Save one object per line in `answers.jsonl`. Use `{id, ...response}` for a decoded scene response containing a plan or a clarification question. Keep the numeric game ID inside `plan`. Record an unsuccessful response as `{"id":"07a","reason":"unavailable"}`. Do not silently discard failures. A JSON array of the same objects is also accepted.

A short example of the input format uses a clarification question.

```json
{"id":"47a","question":"What did the two of you do that afternoon?","seen":{"end":"question"}}
```

For playable results, append up to three independent fields alongside the returned plan.

| Field | Source | Meaning |
|---|---|---|
| `seen` | A tester watching the game or recorded game events | Enter what happened, for example `{"lead":"dog","laps":2,"landmark":"chair","end":"laugh"}`. Omit unobserved values. |
| `review` | An aggregate frame review | For example `{"status":"pass","score":90,"contradiction":false}`. A pass needs a score of at least 85 and no contradiction. Use `{"status":"unknown"}` when no useful visual verdict is available. |
| `circuit` | The engine's petCircuitFacts return value | Pass the whole result or explicit null when the recognizer abstained. Omit the field when the recognizer was not run. |

Use `memories.mjs` as the grading key. Each `seen` object defines the required evidence and vocabulary for its case. Have the tester describe what they observed before consulting the key. Keep a watch on the first playable frame, the player's actual action and the outcome. A caption mentioning a blue plate does not verify the plate's color. The plan's count controls difficulty and cannot stand in for a visible lap count. A passing frame review does not establish that a series of interactions occurred in the right order.

```sh
node tools/memory-bench.mjs score answers.jsonl > report.json
node tools/memory-bench.mjs score answers.jsonl --full > full-report.json
node tools/memory-bench.mjs compare before.jsonl after.jsonl > delta.json
```

Use `--partial` with `score` to run a subset, keeping all 100 rows and their missing evidence visible in the report. Use `-` as the input filename to read standard input. Default scoring requires all 100 responses and valid plans or appropriate questions. It fails on any explicitly wrong observation or review. The stricter `--full` also requires playback evidence for each case and a passing frame review for every playable game. The four clarification cases require evidence that the question appeared, and skip visual grading.

## Read the report

- **plan** checks the engine's own schema and exact fields. It checks the selected mechanic, game ID where meaningful, participant roles, ingredients including exclusions, and ordered gestures. A word in the title or a decorative sprite cannot satisfy these checks.
- **seen** checks observable behavior separately. Missing evidence stays unknown. **review** records the visual verdict. **circuit** keeps the recognizer's predictions separate.
- **contrast** counts a pair as correct when both plans pass and the distinguishing field changes correctly. Nine pairs require playback observations to establish that change. A pair can pass its contrast while a different aspect of the scene still needs review.
- **complete** combines the plan, observed facts, visual verdict and any supplied circuit result. The report breaks down counts by topic and language. No raw memories, answers or frames are copied into it.
- **compare** identifies regressions, improvements and changes in evidence coverage. Both sets of saved answers are checked with the installed validator. Use the same benchmark version, validator and generation settings for both runs.

Exit codes are 0 for a successful run, 1 for a failed or incomplete check, and 2 for an invalid command or input. A comparison also returns 1 if it finds regressions, loss of previously known evidence, or no comparable evidence.
