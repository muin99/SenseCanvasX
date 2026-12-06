# Aethermind delivery and validation plan

## Round 1 rules

The local rulebook §§1, 3, 5–7 and [organizer site](https://aethermind.bracucc.org/) list team registration on December 4 and preliminary submission on December 5, 2026. Plan on a previously registered team unless the organizers explicitly confirm an exception. A team consists of 2–4 current undergraduates at recognized Bangladeshi universities, with at least one STEM student. At least two registered team members must be present at Demo Day.

Submit four public links. A Google Drive PDF (7 slides maximum, anyone with the link can view), a public or unlisted YouTube pitch (3 minutes maximum), a public GitHub repository created November 25 or later, and a publicly deployed frontend mockup. The workspace contains a local prototype, pitch PDF, and recording script. GitHub, production hosting, Drive sharing, YouTube recording, and submission are separate account actions.

Before December 11 at noon, keep the repository to the static Round 1 frontend and documentation. Functional backend logic, database schemas, API integrations, and AI implementations begin in the official window. Commit on at least 8 of the 10 build days, with every coding member committing from their account. Avoid bulk uploads of pre-written implementation. Core build ends December 20 at 11:59 PM. Demo Day is December 21. Final integration and UI polish run 10 AM–12:30 PM, with code freeze at 2 PM. Round 2 confirmation runs from December 9 at noon to December 11 at 11:59 AM. All times are Bangladesh local time. See the rulebook for fees, capacity, and team-change details.

## Proposed build sequence

| Date range | Work and exit criteria |
| --- | --- |
| Dec 11–12 | Define the bilingual pilot lesson and normalized packet. Set up deployment and write the first integration. A single original transcript, chart dataset, and source page render end to end. |
| Dec 13–14 | Implement accessible video with owned media, captions, and anchored segments. Add dataset ingest and graph validation. Compare results manually to reference values. |
| Dec 15–16 | Add scoped retrieval and citation validation. The system answers test questions with linked evidence, computes chart values deterministically, and declines questions outside the packet. |
| Dec 17–18 | Add Bangla/English reading variants and low-bandwidth behavior. Test keyboard, NVDA with Chrome or Firefox, Android TalkBack, and zoom. Fix blockers before adding more sources. |
| Dec 19–20 | Run small formative trials with consenting learners if available. Measure task completion and citation correctness, then rehearse with the owned lesson and prepare a local fallback. |

Track daily commits through the window. The roadmap assumes a team that can cover UI/accessibility, ingestion/AI, and testing/pitch work. If the schedule tightens, deliver the owned lesson, chart, captions, and evidence-linked assistant before live external search, arbitrary PDF conversion, or hardware.

## Technical design

The proposed study agent takes a learner’s question and preferred formats, chooses an approved source, retrieves anchored evidence, and runs deterministic calculations when chart data is available. It returns a source-linked answer in the selected formats. Low-confidence extracts go to a teacher or specialist for review. The preview illustrates this sequence with prepared examples. The first pilot uses one owned bilingual lesson before adding web discovery, document uploads, or external media integrations. [Reference design](https://github.com/mdshihabshahriar/SenseCanvasX)

1. Each permitted input becomes a source packet with origin, license or access terms, language, and stable evidence anchors such as timestamps, page numbers, equation IDs, or data rows.
2. Normalize text and supplied data. Retain the originals and validate extracted chart values, units, and timestamps. Annotate AI-generated descriptions and whether a human reviewed them.
3. Retrieve evidence scoped to the current packet using exact and semantic matches. Every displayed citation must resolve. Confirm numerical work with the verified source values and deterministic computation.
4. Render the same evidence in multiple user-selected formats. Offer an explicit choice to return to the original. Preferences describe presentation rather than health status.
5. Keep recordings, aids, and uploaded work out of default analytics. Provide retention and deletion controls if uploads are introduced. Scope access by account or class, and keep inference credentials on the server during the later build.

## Validation matrix

| Learner task | Measure | Proposed pilot target |
| --- | --- | --- |
| Find the graph minimum and explain the shape | Unassisted completion and answer correctness with table, audio, or visual format | Compare to the same task with the learner's current workflow. Aim for 80% unassisted completion on the first course packet. |
| Locate where the lesson explains rate of change | Correct evidence segment and time to find it | Aim for 80% correct timestamp or transcript segment. |
| Follow a research answer to the source | Link resolves and source supports the answer | Require 100% resolvable links in the evaluation set and aim for at least 90% evidence support on manually reviewed questions. |
| Change formats or navigate sign-in | Keyboard, screen reader, zoom, and touch tasks | No blocking interaction in the tested workflows. Include 200% zoom, 320 CSS px reflow, and autoplay-off checks. |

Use a counterbalanced baseline and prototype order if feasible. Record which access mode was used only with consent. A small formative sample guides fixes and does not establish population effects. Report completions and sample sizes, and ask users which known barriers still block independent study. Run automated checks alongside manual keyboard/screen-reader testing. An automated pass alone does not establish WCAG conformance.

## SDG and business

**SDG Target 4.5 (Quality Education)** calls for equal access to education and vocational training for vulnerable groups, including people with disabilities. Offer the same learning tasks across formats and compare independent completion, correctness, and time to evidence against learners’ current workflows. Collect optional feedback about barriers that remain. These are product pilot measures. The UN’s official indicator 4.5.1 tracks parity across education indicators, with disability status included as data become available. [UN SDG 4](https://sdgs.un.org/goals/goal4)

Keep learner access free in the pilot. Test institutional willingness to pay for accessible course material preparation, teacher review, and onboarding support. Partner leads may include university accessibility services, STEM departments, and education NGOs. Scale via shared open modules and institution-specific course imports. A bottom-up market estimate is eligible institutions × validated annual conversion × contract value. Establish each input through a documented outreach funnel before quoting revenue or market size.

Illustrative planning assumptions per partner per month, in BDT. Revenue 10,000. Direct costs 2,000 for inference and transcription, 1,500 for hosting and storage, and 3,000 for accessibility review and support. Contribution before overhead is 3,500 or 35%. Doubling the AI line reduces contribution to 1,500 or 15%. These are hypotheses, without vendor quotes or buyer commitments. Test support minutes and processing costs on actual course packets, and agree on usage boundaries and service levels before proposing paid terms.
