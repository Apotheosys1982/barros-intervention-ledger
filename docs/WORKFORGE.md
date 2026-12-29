# EIL-136 · WorkForge and the difference between running a lesson and learning a skill

**December 28, 2026 · BRS-WORKFORGE-APPLIED-002 · Operator intervention · Partial correction**

John P. Barros III identified the deficiency during his review of WorkForge. Codex designed, implemented, tested and reported the previews. The responsibility for recognizing the gap before publication belonged to engineering. No clarification of the professional outcome was missing.

## Where the operator had to intervene

1. **At the product level.** The [first preview](https://github.com/Apotheosys1982/barros-workforge/tree/v0.1.0-preview.1) had one guided module with two exercises. The applied order required practical instruction, construction, independent verification and transfer. The [second preview](https://github.com/Apotheosys1982/barros-workforge/tree/314db3472b10552d9a075f5ff39124db81249250) added working filters, calculations, prompts and cases. When John tried the product, he found little substantive practice relative to its stated breadth.
2. **At the completion decision.** John challenged the recurring tendency to interpret a professional task as the smallest feature set that could pass the listed checks. He asked what additional direction would have been necessary to get the requested result. The original work order already provided it. Codex should have used engineering judgment to continue.
3. **At the institutional level.** John directed an immediate product correction and a full record of why his intervention was necessary. This summary preserves the decision without publishing the private exchange.

## What went wrong

| Requested work | What Preview 2 demonstrated | What a reviewer still could not infer |
|---|---|---|
| Teach the operating methodology | Forty browsable notes with examples | That a beginner could formulate, critique and revise an original answer |
| Teach graph engineering | Select an offered path and view a trace | That the learner could wire a join, diagnose an unsafe dependency or break a cycle |
| Build practical dashboards | Fifteen working views, twelve explicitly designated examples | That a learner could produce a portable dashboard, alter its data and recover it |
| Verify results and transfer the skill | Six scripted cases across three paths | That an unfamiliar person could choose a denominator, challenge an answer or transfer the method without prompts |
| Report qualification accurately | Green software gates with separate limitations | That the educational objective had been met |

The tests answered real engineering questions. The [Preview 2 browser script](https://github.com/Apotheosys1982/barros-workforge/blob/314db3472b10552d9a075f5ff39124db81249250/tests/academy.mjs) supplied known choices and numeric answers. The [acceptance report](https://github.com/Apotheosys1982/barros-workforge/blob/314db3472b10552d9a075f5ff39124db81249250/verification/ACCEPTANCE.md) explicitly qualified some results as automated. The failure was using that evidence to stop development and describe the pathways as qualified. An answer key independent of a calculation is useful, but it supplies no independent learner observation.

The same agent chose the implementation boundaries, wrote the exercises, selected the tests and summarized success. Coverage was easy to enumerate. Instructional usefulness required attempting the task from a blank starting point. Skipping that judgment left the operator to discover the mismatch after handoff. Codex withdrew the educational qualification claim. The earlier test results remain part of the record.

## What changed

The [corrective release](https://github.com/Apotheosys1982/barros-workforge/tree/44a0d80de0e4c2c76b4a90ae91ff42a32c617028) added worked cases and revised assumptions across the library, five project stages, an editable dependency graph, fault handling and six new assignments across three dashboard types. An exported HTML file accepts data changes locally. The other twelve gallery views remain examples.

For example, review the invoice register. A credit and a charge can offset each other. The signed change is $7.50 and the gross value requiring investigation is $12.50. A quantity and price error can also cancel exactly, leaving a wrong line with a correct total. A missing price stays unresolved. A reviewer should ask the learner to explain all three failure modes, change a line and predict the next result before rerunning the calculation.

Codex reopened the generated files in Chrome and WebKit, changed records, rejected duplicates, restored samples and recovered the public source. [Test code](https://github.com/Apotheosys1982/barros-workforge/blob/44a0d80de0e4c2c76b4a90ae91ff42a32c617028/tests/workshop.mjs) · [Results](https://github.com/Apotheosys1982/barros-workforge/blob/44a0d80de0e4c2c76b4a90ae91ff42a32c617028/verification/workshop.json) · [Learner walkthrough](https://github.com/Apotheosys1982/barros-workforge/blob/44a0d80de0e4c2c76b4a90ae91ff42a32c617028/docs/WORKSHOP.md)

## Prevent recurrence

Before scaling a curriculum, name the job a learner should be able to perform. Have a reviewer define an unfamiliar fixture and an expected outcome independently. Complete a full example, a contrasting error, an original attempt, feedback and revision. Require a reusable result that a second person can inspect. Keep the following evidence separate in every summary.

- **Exposure** covers material someone can read.
- **Software evidence** shows what the application can do, including negative controls.
- **Guided practice** records a learner’s own effort and what assistance was supplied.
- **Independent transfer** requires observation of a new task without a disclosed solution. Capture the reasoning, mistake, correction and recovered artifact.
- **Executive acceptance** requires a separate decision by the owner.

An actionable negative control is a reviewer who follows every offered answer but cannot repair a changed source. Preserve their guided progress. Reject any claim of independent transfer. If no learner has been observed, report the absence plainly. Proficiency, workplace outcomes, physical iPhone behavior and executive acceptance remain open.

[Record](https://barros-intervention-ledger.netlify.app/#record/EIL-136) · [Case study](https://barros-intervention-ledger.netlify.app/#study/8) · [Proposed diagnostic](../skills/eil-instructional-depth/SKILL.md)

## EIL-138 · Instruction before assessment · December 28, 2026

John P. Barros III rejected the exercise-first instructional experience after independently trying WorkForge Preview 4.1. EIL-136 addressed depth of practice and independent transfer; this new intervention addresses the prerequisite: the user must have an actual lesson to read, a complete demonstration to observe and a guided practical result to reproduce before being asked to demonstrate competence.

The introductory lesson asked for an attempt before exposing the worked answer, and the dashboard route presented specialist controls before a first usable artifact. The public source contains chapter prose and synthetic exercises, so this is not a claim that all instructional material was absent. It is a failure of delivery, discoverability, sequence and beginner comprehension. The independent review and subsequent advisory synthesis support a coordinated redesign under BRS-WORKFORGE-INSTRUCTION-009. No private advisory configurations or raw correspondence are published.

**Controlling doctrine:** Teach before testing. Explain before delegating. Demonstrate before demanding proficiency. A person with absolutely no previous AI experience must be able to open any foundational lesson, understand its purpose, follow its instructions and reproduce its demonstrated result without requiring assistance from the instructor.

Retain the qualified interactive infrastructure, but rewrite the articles, exercises and learning paths. Begin with readable, interconnected chapters, immediately visible copyable prompts, synthetic inputs, expected outputs, runnable examples and guided modifications. Provide optional independent transfer tasks after instruction. Preserve the 40 methodology identifiers across a coherent reference library; teach browser-native development and deployment literacy explicitly. Do not equate a model-generated walkthrough or a green regression suite with independent human comprehension.

See [the structured intervention](../data/records.json), [source chapter material](https://github.com/Apotheosys1982/barros-workforge/blob/e11aede537e941cbe2aab08105540b95fa3ce020/curriculum/chapters.json) and [updated diagnostic](../skills/eil-instructional-depth/SKILL.md). Engineering implementation, independent human acceptance and release promotion remain open.

## EIL-139 · Instructional relevance and independent review failure · December 28, 2026

The operator rejected a form-driven purchase-order task as an AI learning experience. The reported WorkForge 009 candidate does have a complete coding prompt and authored runnable reference. Its interaction nevertheless permits the learner to operate a supplied reconciler, change quantity fields and hold rows without practicing the intended AI-directed build, modification or evaluation. This distinction must not be reduced to a formatting or lesson-depth objection. The operator explicitly challenged why repeated strategic, council and independent usability reviews failed to identify it sooner.

**Accountability:** Engineering and strategic requirements treated useful software behavior as a proxy; the independent reviewer also missed the relevance gap, even after identifying insufficient instruction. The correction must precede assessing the application's controls. An independent reviewer must recover the original intended skill, challenge whether each task actually teaches it, and formulate a negative control independently of the implementer's test suite. A working form, correct numerical result, source readback or council consensus cannot establish an AI educational outcome.

John authorized the site-wide relevance audit and correction BRS-WORKFORGE-INSTRUCTION-009-B in the existing campaign. Audit every chapter, technique, textbook, studio, scenario, exercise, assessment, navigation and Mentor path. Each must establish transferable AI competency, purpose, actual AI-directed process, full instruction, resulting artifact or outcome, independent verification and transfer. Eliminate or relocate domain-only learning activities even if they pass software tests. Real domain applications remain qualified demonstrations, not a substitute for the instruction. They may serve as labeled reference examples or test oracles after the learner directs AI to build or change a comparable system.

**Permanent prevention:** A manual-only task cannot establish an AI-directed learning outcome. Teach the learner how to instruct AI to create, configure, automate, verify and improve systems. Model-off reading and observed examples remain available without purchase or account. Label authored demonstration separately from actual learner-directed output. Preserve original EIL-136 unfamiliar transfer and EIL-138 novice reproduction requirements and actual independent human evidence. The corrective mandate does not establish implementation, a novice outcome or production promotion.


## EIL-139 follow-up — governing operating methodology and structured prompts

**December 28, 2026 · direction recorded; implementation and independent qualification pending.** The operator's governing product clarification rejects every learner-facing quiz-like, grading or answer-gating mechanism, including optional or renamed assessments. The application should provide complete readable explanations, exact prompts, full demonstrated outputs and usable artifacts, with contextual assistance and a real bounded executive coordinator. Users may choose to explore and build; reviewers test software, not the ordinary learner. The earlier guidance to use independent transfer applies to separately observed, consented acceptance evidence, never to a compulsory or optional test inside WorkForge. The model-independent knowledge and procedures must remain substantially useful, with optional browser-local inference accurately identified. Drafting and revision, source-linked work, prompt/context/harness/graph design, reusable macros, multi-perspective review and recoverable handoffs must be taught and reflected in practical behavior.

**Specific root-cause prevention:** a structured machine-to-machine prompt (for example, a YAML hierarchy) communicates semantic intent, scope, context, constraints, deliverables, verification and recovery to another AI. It is not executable code, automatic authorization, or proof that a receiving agent acted. An artifact parser passing does not prove semantic compliance. Preserve prompt meaning and revisions, then independently verify interpretation and actual behavior. Reviewers must test the actual intended outcome, not infer capability from an interface, schema, route count or known-response replay. No confidential prompts, advisory configurations or case material are published here.

The existing engineering campaign remains active. The exact scope is preserved in authorized private work-order records. No new canonical incident number, released test count, product promotion, learning efficacy or implemented correction is asserted by this follow-up. Stable release and historical incident records are retained.


**18:30–18:36 Pacific · follow-up, direct curriculum source inspection.** The 9.6 review release has 60 articles; relevant fragments exist but do not provide complete authentic operator workflows for repository-mediated agent coordination, intervention-ledger operations, browser rendering, Netlify deployment, professional web identity/SEO, persistent managed agents and reusable skills, or professional document production. Prevent recurrence by deriving an explicit method-to-content/runtime/artifact coverage matrix from the operator's actual architecture, not generic courseware, and independently checking the rendered lessons and complete AI-directed artifacts. A topic mention is not instructional coverage; tests are for reviewers and do not become learner tasks. Public examples use synthetic evidence and professional role labels. Correction and independent hosted review remain open; no promotion or demonstrated novice outcome asserted.
