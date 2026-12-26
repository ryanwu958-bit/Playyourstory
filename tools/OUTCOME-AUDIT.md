# Offline story outcome checks

Run from the repository root with Node 24. This uses the synthetic stories in `tools/memory-cases.mjs`. It needs no API keys, browser, images or extra dependencies.

```sh
node tools/audit-outcomes.mjs --worker
node build-stories.mjs
node --test tools/test-outcome-audit.mjs
node tools/audit-outcomes.mjs --strict
```

The first command works before building. The player checks load the locally generated `.wrangler/story/dist/pixel-flight.js`. Rebuild after editing the game. Use only your own trusted local build. The probe executes this bundle in memory with its network function blocked.

To run all Worker checks and replay just the two search cases, use `node tools/audit-outcomes.mjs --play=11a,16b`. Add `--json` for machine-readable observations, issues and build fingerprints on standard output. Without a selector the command replays all playable proposals. A regression, missing probe or invalid fixture returns a nonzero exit status. `--strict` also rejects unresolved coverage gaps.

## What this verifies

- A real Worker receives handwritten synthetic responses for each planning operation. An in-process stub intercepts every provider call and checks each reply against the requested schema. The database exists in memory only.
- The proposals are deliberately aligned with the story labels. The audit checks whether structured events, actions, items, roles, questions and quoted details survive the Worker. The number of accepted proposals says nothing about a live model’s ability to invent them.
- The offline player builds actual cards, runs the built-in play tester and uses keyboard controls for split popcorn. A drawing stub lets each game run through its normal logic. Read-only observers record interactions such as dish selection, searches and successful exposures. Camera checks independently compare each subject’s bounds with the final crop.
- Special checks include reversed chases, negative outcomes, helpers, ordered sequences, explicit food exclusions, the identity of a burnt dish and unwanted scoring. A dish missing from the remembered menu is reported even if it appears only at serving time. Unrecognized item slots are reported separately.
- Configured facts such as a transit ending are identified separately from actions observed in play. The guard epilogue is explicitly drawn after a successful run. The drawing stub records rendering decisions, with no claims about pixels, legibility, motion quality or human difficulty. Some scenes only have plan, validation and completion checks.

## Maintenance

Keep these controls out of model prompts, customer data and shipped browser code. Add new proposals to `outcome-fixtures.mjs` independently of scoring. If a player refactor moves a probe, update the matching location in `outcome-player.mjs` and run the tests. The tests also mutate successful traces so a swapped recipient, a lost ring turned into a win, an extra dish or a cropped subject cannot silently pass.
