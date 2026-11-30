# Reference benchmarks and coverage reassessment — 2026-11-29

**Repository:** `ClippyFirst/French-Grammar`  
**Baseline branch:** `main`  
**Baseline commit:** `1359e9c8a0673f2f77b13bbe416a24a2a716b04a`  
**Audit work branch:** `audit/coverage-benchmark-2026-11-29`  
**Status:** initial evidence register and reassessment checkpoint; **not** a completion certificate.

## 1. Governing reference framework

There is no single one-to-one French equivalent of PCIC that should be assumed to prescribe a complete grammar inventory. Use a triangulated benchmark:

- Council of Europe, **CEFR Companion Volume (2020)**: https://www.coe.int/en/web/common-european-framework-reference-languages — communicative competence descriptors and mediation/pragmatic context; not a canonical French grammar syllabus.
- **La Grande Grammaire du français** (2021) — comprehensive contemporary description of spoken and written French.
- **Le Bon Usage** (Grevisse/Goosse) and **Grammaire méthodique du français** (Riegel, Pellat & Rioul) — reference coverage for syntax, morphology, agreement and usage.
- **French Grammar and Usage** (2025 edition, as referenced in the repository's taxonomy audit) and **Advanced French Grammar** — learner-facing cross-checks, not sole authorities for contested linguistic claims.
- For pronunciation and variation, use dedicated phonetics/phonology and sociolinguistic descriptions; do not infer spoken usage from written-standard rules.

The repository's Undermind research workspace is a supporting research index, not a primary authority: https://app.undermind.ai/projects/80418e38-ab46-4cea-9b6c-0734cca58c2f?path=%2FFrench%20grammar%20coverage%20for%20Ukrainian%20learners

## 2. Existing repository evidence

- Current main contains 595 Markdown content files under the French content collection (re-count before later decisions).
- `docs/grammar_taxonomy_canonical.md` contains 740 canonical IDs (`FR-001`–`FR-740`).
- `docs/canonical_topic_article_matrix.md` reports 740/740 canonical topics mapped (100.0%), zero unmapped topics, zero multi-article topics and zero deprecated-file mappings. Its header says it is generated from `canonical_ids` in `src/content/fr/*.md` and the live taxonomy.
- The count 740 is a canonical coverage-unit count, not a target of 740 URLs. One article may legitimately own multiple related units.
- `docs/grammar_taxonomy_completeness_audit.md` (2026-09-25) judged the taxonomy broad enough as a scope benchmark and explicitly moved the remaining work to article mapping, depth review and content implementation.
- `docs/GRAMMAR-REFERENCE-STANDARD.md` defines article depth, Ukrainian contrast, variety/register and separate structural, linguistic, contrastive and UX QA.
- No open pull requests were returned in the live repository check on 2026-11-29. No recent main-branch Actions runs were returned in the checked workflow history; this is not evidence that the content passes CI.

## 3. Required audit distinctions

For every canonical ID, verify:
1. the mapped article exists on the baseline commit;
2. its content explicitly addresses the concept (not merely a keyword mention);
3. its depth is appropriate: core, advanced/reference, usage/variation or Ukrainian-contrastive;
4. examples, agreement, forms, exceptions and translations are correct;
5. spoken/written medium and register are distinguished;
6. regional claims (France, Québec, Belgium, Switzerland, African Francophonie, etc.) have evidence at the appropriate scope.

The 100% generated matrix is a strong structural signal, **not** proof that all 740 units are sufficiently explained or linguistically verified.

## 4. First-pass priorities

1. Validate that the generated matrix is fresh and reproducible from current `canonical_ids`; inspect the audit script and compare the live matrix with its generated output.
2. Sample and then systematically audit high-risk clusters: articles vs zero article (especially for Ukrainian L1), COD/COI and clitic order, `y/en`, participle agreement, tense/aspect, subjunctive/conditional, infinitive clauses, negation, relative constructions and valency.
3. Ensure pronunciation/prosody coverage includes liaison, enchaînement, schwa, syllabification, intonation and phrase-level prosody, not only spelling.
4. Check contemporary spoken French: ne omission, `on/nous`, dislocation, colloquial questions, fillers and repair phenomena; label register and geography carefully.
5. Inspect Ukrainian contrast explanations without inventing stereotyped learner errors.
6. Keep the canonical taxonomy stable; add units only for a demonstrated missing learner-facing phenomenon.

## 5. Completion rule

Do not call the repository grammar-complete solely because the matrix says 100%. Completion requires content-level disposition for all canonical IDs, source review for high-risk claims, reviewed examples/translations, appropriately scoped variation labels, and separate technical and user-facing QA evidence.

## 6. Audit references

- [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Canonical taxonomy](../grammar_taxonomy_canonical.md)
- [Canonical topic/article matrix](../canonical_topic_article_matrix.md)
- [Taxonomy completeness audit](../grammar_taxonomy_completeness_audit.md)
- [Grammar Reference Standard](../GRAMMAR-REFERENCE-STANDARD.md)
- [Undermind French grammar coverage research](https://app.undermind.ai/projects/80418e38-ab46-4cea-9b6c-0734cca58c2f?path=%2FFrench%20grammar%20coverage%20for%20Ukrainian%20learners)


## 7. Detailed finding — 54 content files are outside the canonical matrix

A fresh path-level reconciliation of the live main tree and `docs/canonical_topic_article_matrix.md` found:

- 740 matrix links, corresponding to 740 unique canonical IDs;
- 541 unique article paths linked by the matrix;
- all 541 linked paths exist in the current source tree;
- 595 Markdown files exist under `src/content/fr/`;
- therefore **54 content files are not referenced by the canonical matrix**.

This does not automatically mean 54 missing grammar topics: some may be legacy pages, duplicates, support material or intentionally non-canonical reference pages. But the matrix's 100% figure does not classify these files, and at least several inspected orphans are still marked `status: review` with `canonical_ids: []` (for example `questions.md`, `y-en.md`, `ne-dropping.md`, `word-order.md`). Another inspected orphan, `present-tense.md`, is explicitly deprecated. Thus the orphan set mixes different lifecycle states and cannot be ignored.

**Required disposition for each of the 54 files:**
- map it to one or more canonical IDs if it is active and contains unique learner-facing material;
- mark it deprecated and point to the replacement if it is superseded;
- classify it as a non-canonical support/reference page with an explicit reason if it should remain outside the topic matrix;
- identify duplicate or contradictory explanations and select one canonical owner.

The canonical matrix should ideally report both directions: canonical IDs without an article **and** content articles without a canonical disposition. Until then, “740/740 mapped” proves forward mapping only.

**Disposition:** confirmed reverse-mapping gap; complete 54-file classification pending. No content files were changed in this checkpoint.


## 8. Audit-script behavior — why the reverse gap can coexist with 100%

The live `scripts/lib/canonical-coverage.mjs` explicitly returns `filesWithoutCanonicalIds`, and the report prints that count. However:
- `package.json` wires `npm run audit:canonical` to `node scripts/audit-canonical-coverage.mjs` without `--strict`;
- the script's strict failure condition checks missing canonical IDs, invalid IDs, duplicate mappings, deprecated mappings and sequence gaps, but **does not include `filesWithoutCanonicalIds`**;
- `generate-canonical-matrix.mjs` builds rows only from canonical IDs and therefore omits files with an empty `canonical_ids` array.

Thus the 740/740 forward mapping and the 54-file reverse gap can coexist without a failing QA gate. The current matrix is accurate for its stated direction, but the repository's definition of coverage needs a reverse disposition for every content file.

**Recommended repair after file-by-file classification:** either assign canonical IDs to legitimate active pages, or add explicit lifecycle metadata for legacy/support pages and make the strict audit require every content file to have a non-empty canonical disposition (with a deliberate allowlist only where justified). Do not blindly make every empty `canonical_ids` array fail before the 54 files have been classified; some may be intentionally deprecated/support pages.


## 9. File-by-file frontmatter census of the 54 unmapped files

The frontmatter of all 54 reverse-mapping orphans was inspected. Every one has `canonical_ids: []`. Their current status split is:

- **49 files marked `review`** — still represented as active editorial content, despite not belonging to any canonical topic in the generated matrix;
- **5 files marked `deprecated`** — legacy content retained for migration compatibility.

This confirms that the 54-file set is not simply a harmless collection of deprecated pages. The 49 active pages need a canonical home or an explicit non-canonical support classification.

### Overlap clusters requiring editorial disposition

The orphan set contains several likely duplicate/overlap clusters that need content comparison before merging or deprecation:

- `extraction.md` / `extraction-long-distance.md`;
- `direct-speech.md`, `indirect-speech.md`, `quotation.md`, `quoting.md`, plus reported-speech subtopic pages;
- `nominal-utterances.md` / `verbless-nominal-utterances.md`;
- `perception-infinitive.md` / `perception-verbs-infinitive.md`;
- `avoir-beau.md` / the canonical concession and verbal-construction topics;
- `questions.md` / canonical question-type and interrogative topics;
- `y-en.md` / the canonical `y` and `en` topic cluster;
- `word-order.md` / canonical word-order, clitic-order and information-structure topics.

These are candidate overlap groups, not automatic merge decisions. Some pairs may represent useful levels of granularity or distinct reference tasks. Compare claims, examples, source locators, internal links and route usage before choosing one owner.

**Revised disposition:** reverse-mapping gap confirmed across all 54 files; 49 active-review pages require explicit canonical mapping or support-page status, and five deprecated files should be checked for correct redirects/retirement.


## 10. Reverse content disposition register

The 54 orphan files have now been classified individually in [REVERSE-CONTENT-DISPOSITION-2026-11-29.md](./REVERSE-CONTENT-DISPOSITION-2026-11-29.md). It records 49 `review` files and five `deprecated` files, candidate canonical owners, likely overlap clusters and safety rules for consolidation. This is a candidate disposition, not a blind mapping: every merge/deprecation still requires side-by-side content comparison and route/redirect verification.

The strongest overlap clusters include extraction, perception-verb infinitives, nominal/verbless utterances, quotation, reported speech, complex/subordinate clauses and sentence structure/word order. The register explicitly warns that in-text `FR-xxx` mentions are cross-references, not canonical ownership.


A content-level comparison has also been added for all five deprecated orphan pages. Four are explicit legacy compatibility pages whose canonical targets already exist; the fifth, clothing-vs-possessive contrast, contains material not visibly preserved in the current body-parts canonical article and should be migrated before retirement. Redirect routing is still unverified, so no file was deleted or renamed.


A route-generation check confirmed that deprecated status currently has no routing effect: the French dynamic topic route emits every content-collection entry, and astro.config.mjs has no redirects. Thus the five deprecated pages are still live static routes, not redirects. Any retirement must first migrate unique material, add explicit old→canonical redirects, then exclude deprecated entries from the route list and verify generated HTML under the GitHub Pages base path.


### Reverse-content audit update — questions, y/en and word order

A body-level comparison now covers three additional review/orphan articles:

- `questions.md` contains a broad, useful synthesis of question formation, but its distinct content belongs across canonical owners FR-424–438, with Ukrainian contrast in FR-712/728. Preserve the three question strategies, register/channel distinctions, question-type diagnostics and unique examples.
- `y-en.md` provides a substantial overview of spatial `y`, prepositional complements, quantity retention, partitive uses, clitic position and Ukrainian non-equivalence. Its canonical destinations are FR-176–179 and FR-703. Preserve its warning against mechanical `à = y` / `de = en` substitution.
- `word-order.md` synthesizes neutral SVO, grammatical functions, clitics, adverbs, negation, infinitive chains, focus and dislocation. Its content must be distributed across FR-441–450 and the information-structure/contrastive owners FR-717 and FR-700.

These articles have no canonical IDs in frontmatter. Their body-level headings and examples are evidence for migration, not proof that every destination already contains equivalent content. No content, route, redirect or taxonomy changes were made. The disposition table records the required migration boundaries.


## 11. Destination-level verification — questions, y/en and word order

A body/frontmatter comparison was completed for the legacy overview articles and their canonical destination pages.

- **Questions (FR-424–438):** the canonical destination pages exist and carry their individual IDs, but remain status: review. The legacy questions.md has no canonical IDs and still contains useful synthesis: comparison of intonation, est-ce que and inversion; register/channel selection; question-word diagnostics; and Ukrainian contrast. Preserve this decision-level overview while distributing individual rules to the focused owners.
- **Y/en (FR-176–179, FR-703):** all four focused pages exist. Their frontmatter declares contrastive_uk: none, despite body sections explicitly containing Ukrainian contrast. FR-703 is the dedicated high-depth contrastive owner, but local contrast in focused explanations may still be pedagogically necessary. Reconcile the metadata/content mismatch during migration; do not delete the body content mechanically.
- **Word order (FR-441–450):** the matrix's exact mapping includes FR-444 → nominal-predicate.md. This was omitted from the earlier candidate list and is now corrected in the reverse-disposition register. The similarly named subject-predicate-object.md is FR-009, not FR-444. The contrastive owner FR-700 and information-structure owner FR-717 remain separate from the neutral word-order pages.

The sampled destination pages remain status: review. Canonical mapping proves ownership/path existence, not reviewed linguistic closure. No article or frontmatter changes were made.


## 12. Reverse-content audit update — pronunciation and reading-rule cluster

A body-level comparison was completed for four additional orphan/review files: reading-rules.md, schwa-e-caduc.md, silent-final-consonants.md and silent-final-vowels.md.

The broad reading-rules article has a distinct integrated decoding function: it combines grapheme/phoneme recognition, vowels, nasal vowels, semivowels, /ʁ/, syllables, schwa, silent endings, morphological homophones, connected-speech processes, loanwords, Ukrainian contrast and a practical reading algorithm. It should not be deleted as a simple duplicate of short canonical pages; retain it as a concise support/overview guide if that cross-topic task remains useful.

The schwa orphan substantially overlaps the deeper canonical FR-027 article. The silent-final orphans contain some additional learner heuristics and practice, but their rules belong under FR-028/029 and the separate liaison/enchaînement/élision owners FR-030–032. The migration must preserve distinct phonological processes and correct any example that suggests a written final vowel itself creates liaison.

All inspected canonical targets remain status: review. No article, frontmatter, route, redirect or taxonomy changes were made. The remaining action is selective migration followed by explicit redirect and generated-route verification, not bulk deletion or status changes.


## 13. Reverse-content audit update — extraction and long-distance dependencies

A body-level comparison of `extraction.md`, `extraction-long-distance.md`, canonical FR-735 `extraction-constructions.md` and FR-688 `long-distance-dependencies.md` confirms that the two legacy files are not equal in value. The short `extraction-long-distance.md` largely duplicates the FR-735 synthesis; `extraction.md` contributes useful diagnostic framing (extraction vs inversion vs interrogative strategy; extraction vs dislocation/topicalisation) that should be preserved only where not already covered. FR-688 remains a separate focused owner for long-distance agreement/dependency tracking and nearest-noun errors.

**Critical content-integrity issue:** literal `§§MDEMPH<number>§§` placeholders occur throughout all four inspected bodies, including the canonical destinations. They replace examples/terms and prevent reliable learner-facing or claim-level review of affected passages. Treat this as a source-integrity blocker: verify the underlying intended examples from authoritative source material before migration or closure. Do not invent replacements. No grammar article or route was modified.


## 14. Reverse-content audit update — nominal and verbless utterances

A content-level comparison of `nominal-utterances.md`, `verbless-nominal-utterances.md`, FR-733 `phrase-enonce.md`, FR-734 `elliptical-utterances.md` and FR-458 `ellipsis.md` confirms three distinct canonical tasks: phrase/énoncé terminology (FR-733), nominal/verbless/elliptical utterances (FR-734), and recoverable structural omission (FR-458). The longer orphan is a synthesis across all three; the shorter orphan is largely a duplicate. A verbless utterance is not automatically an ellipsis: only the latter requires a recoverable unexpressed component.

**Repeated source-integrity blocker:** literal `§§MDEMPH<number>§§` placeholders appear in all five inspected bodies (50, 6, 63, 41 and 20 occurrences respectively). These markers replace examples or prose and prevent reliable claim-level comparison. The same issue was recorded in the extraction cluster. Verify and restore source material before migration, rendered-route verification or editorial closure. No article or route was modified.


## 15. Reverse-content audit update — quotation and speech punctuation

A body-level comparison of `quotation.md`, `quoting.md`, FR-620 `quotation-punctuation.md` and FR-057 `direct-indirect-speech-punctuation.md` shows that quotation is a cross-topic task, not a one-page punctuation duplicate. FR-620 owns typographic quotation rules; FR-057 owns punctuation distinctions between direct and indirect speech. The broader source also discusses literal vs embedded quotation, author framing, nested quotation and deictic/pronoun/tense shifts, which must be routed to the relevant reported-speech owners after exact destination verification. The shorter `quoting.md` is largely duplicative.

Literal `§§MDEMPH<number>§§` placeholders occur in `quotation.md` (26), `quoting.md` (6) and FR-620 (15); the inspected FR-057 body has none. This reinforces the source-integrity blocker recorded for extraction and nominal utterances. No article or route was modified.


## 16. Source-integrity recovery checkpoint — 2026-11-30

The two audited placeholder clusters now have separate historical-recovery PRs:

- [PR #7 — speech and quotation recovery](https://github.com/ClippyFirst/French-Grammar/pull/7): 14 article bodies, **431** placeholders removed.
- [PR #9 — extraction and utterance recovery](https://github.com/ClippyFirst/French-Grammar/pull/9): nine article bodies, **326** placeholders removed.

Across these two audited clusters, **23 article bodies and 757 literal placeholders** have been restored from clean historical source revisions. Read-back checks confirm zero remaining tokens in the affected branch versions and exact preservation of current `main` frontmatter. Both PRs are draft and unmerged. Their source recovery does not certify linguistic accuracy, editorial ownership, internal-link behavior or rendered routes.

The earlier findings in §§13–15 remain historically accurate descriptions of the pre-recovery `main` snapshot; their source-integrity blockers are now **remediated on draft branches, pending review and integration**. Continue claim-level review and consolidation separately. Do not raise `status: review` or mark the content publication-ready solely because placeholders were restored.



## 17. Question-cluster source recovery checkpoint — 2026-11-30

[PR #8](https://github.com/ClippyFirst/French-Grammar/pull/8) restores 16 question-related article bodies from the clean pre-placeholder revision and removes **475** literal placeholder occurrences. Read-back confirms zero remaining tokens and exact preservation of current `main` frontmatter in every changed file. The branch changes no canonical IDs, routes, redirects, taxonomy or article statuses.

With PR #7 (431 placeholders across 14 speech/quotation bodies) and PR #9 (326 across nine extraction/utterance bodies), the three recovery branches now restore **1,232 placeholders across 39 audited bodies**. All are draft and unmerged; historical recovery does not certify linguistic accuracy, coverage completeness, or publication readiness. The question overview and 15 focused owners still need claim-level review, overlap checks, and link/render verification.



## 18. Negation and subordination source recovery checkpoint — 2026-11-30

[PR #10](https://github.com/ClippyFirst/French-Grammar/pull/10) restores 21 bodies and removes **1,255** literal placeholder occurrences: 471 across 17 negation/spoken-language articles and 784 across the four remaining complex-sentence/subordination overview pages. The composite `indirect-speech.md` (193 tokens) was already restored in PR #7 and is not counted again. Read-back confirms zero tokens and exact preservation of current `main` frontmatter in all 21 PR #10 files.

Across PRs #7–#10, the recovery work now covers **60 audited article bodies and 2,487 placeholder occurrences**. All four PRs are draft and unmerged. These are source-recovery changes, not linguistic sign-off. Negation distinctions, clause-type/mood claims, stale embedded FR labels, overview-to-canonical migration, internal links and rendered routes remain open editorial/technical work.



## 18. Expanded source-integrity recovery checkpoint — 2026-11-30

The French recovery work now spans five disjoint draft PRs:

| PR | Cluster | Article bodies | Placeholders restored |
|---|---|---:|---:|
| [#7](https://github.com/ClippyFirst/French-Grammar/pull/7) | Speech and quotation | 14 | 431 |
| [#8](https://github.com/ClippyFirst/French-Grammar/pull/8) | Questions | 16 | 475 |
| [#9](https://github.com/ClippyFirst/French-Grammar/pull/9) | Extraction and utterances | 9 | 326 |
| [#10](https://github.com/ClippyFirst/French-Grammar/pull/10) | Negation, spoken French and subordination | 21 | 1,255 |
| [#11](https://github.com/ClippyFirst/French-Grammar/pull/11) | Remaining gender, word-order, pronunciation, register and reported-speech clusters | 51 | 1,959 |
| **Total** | **Disjoint file sets** | **111** | **4,446** |

These branches restore historical source text and preserve current frontmatter; they are not linguistic sign-off. All five PRs are draft and unmerged. No CI/build/render result exists on their exact heads because the repository's existing workflow does not run on pull requests. The original benchmark and content-coverage findings remain subject to claim-level review, editorial disposition, and route/link validation after the source text is restored.



## 19. Embedded canonical-label cleanup checkpoint — 2026-11-30

The source-recovery follow-ups also remove misleading legacy ID prefixes from two overview pages:

- PR #7 removes FR-485–FR-494 from the 10 reported-speech overview headings in `indirect-speech.md`.
- PR #10 removes FR-475–FR-484 from the 10 subordination overview headings in `subordination.md`.

Both sets were checked against the live canonical taxonomy and did not match the topics those IDs currently identify. Descriptive headings and frontmatter remain; no canonical ownership IDs, taxonomy rows, routes or redirects were changed. FR-505/FR-506 in `relative-clauses.md` do match the current taxonomy and remain topical references, not ownership evidence. These corrections improve source integrity but do not settle the orphan pages' final keep/merge/deprecate dispositions.

