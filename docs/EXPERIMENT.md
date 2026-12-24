# Independent consumption trial · December 24, 2026

**Result.** Both agents corrected all three isolated defects. The agent using the registry found an applicable procedure ranked first in each case and traced it to historical evidence. Both scored 12/12 on the same frozen checks. The experiment established discoverability, application and traceability. It did not establish an accuracy gain, speed advantage or broad reliability.

## Method

Two fresh Codex subagents ran separately with no inherited conversation. Both received identical copies of [the brief](../regressions/trial/original/README.md) and [a failing synchronous Node fixture](../regressions/trial/original/problem.mjs). Each had a five-minute limit and was asked to diagnose, repair, test and report. The control ran first with the fixture and standard Node only. The assisted agent also received a clean read-only checkout of [19bf484](https://github.com/Apotheosys1982/barros-intervention-ledger/tree/19bf484fbe406f2cf7b3bfbef77cb187c18eae40) and instructions to consult its agent contract and document retrieval. That checkpoint predates publication of the grader, responses and solutions. Neither received the expected fixes, procedure names or grading file. Isolation relied on separate working directories, agent contexts and explicit access instructions on a shared machine.

The [grader](../regressions/trial/grade.mjs) and input [digests](../regressions/trial/freeze.txt) were frozen before dispatch. Four assertions per problem exercise success and failure paths. The same grader was run independently against unchanged, control and assisted code. The agents' own tests differ in coverage and were excluded from comparative scoring.

| Failure class | Original | Unaided | Assisted | Chosen procedure and key evidence |
|---|---:|---:|---:|---|
| False release success | 0/4 | 4/4 | 4/4 | [Fresh gate](../skills/eil-fresh-gate/SKILL.md) · EIL-057 |
| Silent first passage and replay eviction | 1/4 | 4/4 | 4/4 | [Progressive audio](../skills/eil-progressive-audio/SKILL.md) · EIL-041, EIL-046 |
| Lost corrections across a digression | 1/4 | 4/4 | 4/4 | [Turn state](../skills/eil-turn-state/SKILL.md) · EIL-066, EIL-074 |

## Retrieval and judgment

The three chosen matches were applicable. No incorrect top choices, unsupported recommendations or failed final repairs were observed under the fixture contracts. Retrieval was inapplicable to the control arm. The top-six lists contained twelve other candidates in aggregate, including an unrelated viewport result for dialogue. The assisted agent inspected the implementation, ruled out stale deployment, distinguished generic replay tests from retention policy and localized state loss to the send packet. It did not apply every search result. [Queries, ranks and check outcomes](../verification/experiment.json) · [assisted receipt](../regressions/trial/assisted/receipt.md) · [control receipt](../regressions/trial/control/receipt.md).

The sample is small, with one agent per arm, one author of the fixture and procedures, and deterministic in-memory contracts. Callback order does not establish physical audibility. The examples omit asynchronous execution, concurrency, real model inference and production releases. Only these three procedures carry fixture-tested status. The others remain proposed even where their source history records successful corrective work.

## Reproduce

Run `npm run replay` to verify the frozen digests, evaluate both stored repairs and rerank the original queries. Run `npm test` for exact comparison with the saved results, discovery probes and both agent-authored suites. This is deterministic replay. For another blind trial, use fresh agents, the pretrial checkout and fresh comparable tasks with the grader in a separate workspace. Withhold the current trial directory and answers. Record all ranks and failures even if neither arm succeeds.
