# Repair receipt

Ran `node --test --test-reporter=spec problem.test.mjs` with Node v22.22.3. On the original fixture, 8 of 9 tests failed across all three cases. Ordinary oldest-first eviction passed. After repair, the same 9 passed. Two further tests covered the budget at insertion, replay order and independent threads. The final run passed all 11 with no skips.

## Findings and changes

- **Release checks.** Old receipts displaced scheduled checks, exceptions stopped the run and only the last result decided approval. Every job now runs once in order. Throws produce false and approval requires at least one check and all results true.
- **Playback.** Joining before playback delayed the first passage. Cache hits synthesized again, and oversized replies flushed the cache. Each passage now plays before synthesis of the next. A hit plays the whole cached reply once. A completed reply that fits evicts only enough oldest entries to make room before insertion. Oversized clips still play. Zero budget, exact fits and interrupted synthesis or playback are covered.
- **Chat.** Replacing the plan before sending dropped earlier fields and left failed changes behind. An empty history hid prior turns. The sender now receives a snapshot of the full history and proposed plan. Only a successful send updates the caller's thread. Tests include a false correction, social turns and a throwing sender that mutates its request.

## Scope and limitations

These checks apply to the synchronous Node fixture. They use callback traces and in-memory state. They do not measure real audio latency, network behavior or production release performance. Playback already started cannot be recalled after a later failure. Cache age follows insertion order, so replay leaves age unchanged. The budget counts ASCII samples held by the cache and assumes an initially compliant cache. Plans use shallow field updates and request data must support structured cloning.
