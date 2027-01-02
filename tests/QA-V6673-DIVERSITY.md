# V6.67.3 — diversity and adaptive-difficulty QA (2 January 2027)

**Release block remains in force.** Tests run against actual test branch in Chromium with isolated profiles, all external traffic blocked, no private student files/state. No implementation or production changes in this audit.

## Coverage

All 157 topics in eight subjects; five first-score profiles (40, 60, 80, 90, 100), four sequential test plans each = 3,140 plans. Candidate selection reproduced and Test 1 compared to actual planner for every topic. Answer positions tested using current balancing hook, with deterministic random for the balancing step (original candidate option positions can vary); actual UI adaptive cases also exercised. 6,742 distinct normalized stems from 9,932 candidate rows (overlap across bank providers is deduplicated). No exact stem repeats in the simulated sequential test plans.

| Subject | Topics | Unique stems | Easy | Medium | Hard | Ungraded |
|---|---:|---:|---:|---:|---:|---:|
| Matematik |23|1883|123|222|214|1324|
| Türkçe |22|816|100|222|83|411|
| Fen Bilimleri |21|1023|209|228|169|417|
| Sosyal Bilgiler |19|740|190|204|156|190|
| Din Kültürü |18|571|—|—|72|0|
| Almanca |18|566|—|—|72|0|
| İngilizce |24|748|—|—|96|0|
| Peygamberimizin Hayatı |12|395|—|—|48|0|
| Total |157|6742|1330|2160|910|2342|

All hard labels are provisional (726 author-reviewed, 184 rule-reviewed); these are not empirical difficulty measurements or an individual verification of every answer.

## Adaptive difficulty

Real browser: first-attempt score 40%, all incorrect answers corrected in review, actual stored first score stayed 40%; Test 2 target and actual 4 easy/5 medium/1 hard. First-attempt 90% case: Test 2 target and actual 1/4/5. Both then scored 90% on Test 2 and Test 3 requested 0/3/7. In the 90→90 case, actual became 0/3/1 plus 6 ungraded. Thus adaptive target logic is functional; fulfillment fails due to bank supply. Compare counterfactual 80 vs 90 at identical prior exposure: Test 2 hard count increases in 63 of 157 topics, unchanged in 94; Test 3 and Extra increase in 0 of 157 topics.

90→90 sequential aggregate:
| Test | Full tests /157 | Hard target | Hard delivered | Ungraded |
|---|---:|---:|---:|---:|
| 1 |157|314|314|7|
| 2 |157|785|498|65|
| 3 |148|1099|98|561|
| Extra |51|1099|0|626|

## Diversity and quality

- Exact normalized-stem duplicates removed, but semantic equivalents remain. Exact reversible concept/definition template detector found 189 paired items across all 19 Social Studies topics; 95 such pairs appear in the first three tests in the 90% sequence. In Gruplar ve Rollerimiz alone there are 10 reversible pairs in the bank, 5 appearing in mandatory tests. Example: definition→“Grup”, then “Grup”→same definition.
- 1,495 questions share a number-only template with another item; such variants may be useful in mathematics but should be reviewed for genuine variation in reasoning. 517 questions have same normalized answer and >=0.75 stem token Jaccard overlap with another; these heuristic flags are not proof of duplicates.
- 368 questions flagged where correct option is at least 20 characters and >1.6x the longest distractor; manual review needed, as length alone is not evidence of an invalid question.
- The generated subset was balanced in all 3,140 simulated plans; 2,512 of 2,565 complete tests were globally balanced in final run. Fixed/unidentified/protected options are not arbitrarily reshuffled. Numbers can vary across runs where candidate options are randomized.
- Exact question correctness, source completeness on individual devices and semantic similarity beyond the defined heuristics are not established by this audit.

## Release acceptance
Expand bank with genuine varied, reviewed problems; identify near-identical/reciprocal templates with semantic families; grade unlabeled questions rather than treating them as hard; ensure actual difficulty meets requested adaptive levels with enough distinct items for continuing extra tests. No fake labels, no forced repeats, no alteration of fixed source answer keys. Re-run all audit and real browser flows after changes.

Reproduce: `node tests/staged-adaptive-browser-v6673.cjs`; `DURU_DIVERSITY_OUT=/tmp/diversity.json node tests/staged-diversity-audit-v6673.cjs` (Playwright/Chromium required). The existing staged-bank release gate still fails until shortages are resolved.
