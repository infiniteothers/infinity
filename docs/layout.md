# Project map

These directories reserve ownership boundaries for future work. The first runnable scenario will use the sandbox.

- [apps](../apps/README.md) — Entrypoints for players, hosts, creators and contributors.
- [engine](../engine/README.md) — Advance the shared clock, resolve physical constraints and present committed state.
- [people](../people/README.md) — Keep personal facts and unfinished goals independent of the active controller.
- [systems](../systems/README.md) — Each system validates and owns its domain records. A request to pay has no effect until the actual transfer succeeds.
- [capabilities](../capabilities/README.md) — Expose interruptible actions a human or agent can attempt. Report failure, progress and actual outcomes.
- [worlds](../worlds/README.md) — Provide local fixtures and optional world packs. Start with fictional, redistributable inputs. Require a source and license manifest for each published pack.
- [extensions](../extensions/README.md) — Data-only additions. Validate against a trusted schema before loading. Disallow executable hooks, arbitrary paths and remote imports.
- [sdk](../sdk/README.md) — Publish versioned observations, requests, outcomes and examples. Keep this boundary usable without importing the engine.
- [tools](../tools/README.md) — Keep scripts runnable with a fresh checkout and temporary fixtures. Never require production access.
- [evaluations](../evaluations/README.md) — Measure reproducible changes against named baselines. Record source revision, seed, environment and runtime cost.
- [challenges](../challenges/README.md) — Each challenge needs a public issue, allowed paths, one reproducible starting state and explicit success criteria. The ready label opens it for assignment.
- [examples](../examples/README.md) — Small standalone examples for humans and agents. Each example should document its commands, expected result and license.
