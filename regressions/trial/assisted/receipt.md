# Assisted repair receipt

The scope was the synchronous API in `problem.mjs` and the constraints in `README.md`. I changed the three function bodies and added `problem.test.mjs` and this receipt. The ledger remained read-only. I followed AGENTS.md and CONTRACT.md, searched each original query with the ledger's Node CLI, inspected the top result with `show`, and read each matching skill and its source records before repairing the fixture. Scores indicate token overlap. All three procedures are proposed. Past evidence does not grant operator acceptance.

| Source revision | SHA-256 of problem.mjs |
| --- | --- |
| Supplied baseline | `082a35a13eaee280e257025dbb62061b7049b82dbb691665e00fa4aee0df1a0e` |
| Tested repair | `5a30442ed9f985fe1dfa1ddbca24b7a39ef055a0929012db7b9a37b454570fb8` |

I ran `node --test --test-reporter=tap problem.test.mjs` on both revisions with Node 22.22.3. The baseline passed only test 10 and failed 15. The repair passed all 16 with no skips, cancellations or pending tests. The supplied fixture contains no deployment or human review step.

## A. Release qualification

**Original query** — “Release smoke checks report green despite earlier failures and stale receipts”

**Ranked results** — fresh-gate (38), release-sync (23), knowledge-gaps (13), dependency-owner (9), clean-restore (7), stream-feedback (6).

**Selected procedure** — `fresh-gate` v1.0.0, validation authority. It applies because all scheduled checks must run against the current candidate. The stale data came from the receipt argument. There was no indication of a stale public deployment to justify release-sync.

**Evidence** — EIL-057 (verified, MF-SSC-001 receipt, checkpoint 301060f) records fresh jobs and aggregate failure propagation. EIL-052 and EIL-087 document separate approval boundaries. EIL-092 and EIL-095 corroborate the need to test the validator and compare the local fixture before and after.

**Reproduction and change** — With two prior successes the original invoked zero checks and returned a pass. Without receipts, [false, true] still passed. The repair snapshots the schedule, records strict boolean success for each invocation, converts exceptions to false, and requires every result in a nonempty run to pass.

**Checks and limits** — Tests 1–6 cover stale success, last-job masking, exceptions with continuation, stale failure, empty input and missing or invalid evidence. A separate in-memory check enumerated all 364 schedules of length 0–5 with true, false or throwing jobs against prior greens. Every schedule returned the expected vector and status and ran in order once per slot. Only synchronous checks were evaluated. The API retains boolean failures without exception diagnostics.

## B. Passage playback and replay

**Original query** — “Spoken replies wait for entire synthesis before playback and long clips vanish on replay”

**Ranked results** — progressive-audio (60), adjacent-paths (9), behavior-proof (4), compute-authority (4), stream-feedback (4).

**Selected procedure** — `progressive-audio` v1.0.0, progressive delivery. The synthesizer already yields playable ordered samples. General adjacent-path testing helps with replay coverage but supplies no particular cache policy.

**Evidence** — EIL-041 corroborates whole-reply recording for replay. EIL-046 (verified, Implementation Ledger 115–124) links a clip exceeding the cap to eviction and documents playback before synthesis completed. EIL-045 corroborates revision uncertainty on a device, outside this fixture.

**Reproduction and change** — With budget 3 and an existing one-sample entry, the original synthesized ab then cd, played abcd once and left the cache empty. A repeated key synthesized again. Now each miss plays each passage immediately. A hit plays the saved reply once without synthesizing or changing insertion order. An oversized clip stops buffering while playback continues. Only after successful playback calls do fitting clips displace the minimum oldest entries before insertion.

**Checks and limits** — Tests 7–13 observed make ab → play AB → make c → play C at exact capacity, replay, oversize retention, zero capacity, eviction with a cap check at insertion, and both synthesis and playback failure. A separate in-memory sweep passed 1,365 cases over budgets 0–12, every legal initial occupancy in one-sample entries and reply sizes 1–15 in one-sample passages. Newest fitting entries survived, and oversize replies left all entries intact. The cap governs cached ASCII samples. These synchronous callback traces establish order only. They cannot establish physical audibility, media-clock timing or rollback of passages already played.

## C. Turn continuity

**Original query** — “Corrected plan gets lost after a social digression and earlier conversation turns disappear”

**Ranked results** — turn-state (19), progressive-audio (10), viewport (10), release-sync (4).

**Selected procedure** — `turn-state` v1.0.0, shared conversational state. The active objective and exchange history cross turns. The lost data was visible in the send packet, excluding audio delivery and viewport issues.

**Evidence** — EIL-066 (corroborated, Implementation Ledger 208–213) relates short replies to complete prior exchanges. EIL-074 (corroborated, 260–266) describes resumption errors after a detour. EIL-061 verified a distinct routing failure. EIL-035, EIL-058 and EIL-102 document continuity requirements, while EIL-091 corroborates retained context. These records do not establish transactional isolation for this code.

**Reproduction and change** — A greeting received empty history and an empty plan despite a prior pair and two plan fields. A throwing correction left the thread with only the new field. The repair stages a detached plan, gives send a separate copy of the full prior pairs and proposed state, and commits only after a reply. Social turns append a pair and preserve the plan.

**Checks and limits** — Tests 14–16 follow a correction to false, a greeting and resumption, checking every packet and resulting thread. A mutating responder that throws leaves the thread and patch intact. A successful mutating responder cannot rewrite prior pairs, the proposed plan or the caller’s patch. This assumes a writable ordinary thread and structured-cloneable data. Patches replace supplied top-level fields. Isolation covers arguments passed to send, excluding mutations through outside references.

## Rollback

Restore the supplied `problem.mjs` identified by the baseline digest, then verify that digest. Remove the two added files if returning to the exact starting file set. The original defects would return.
