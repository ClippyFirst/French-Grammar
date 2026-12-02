# French Grammar Repository Completion Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Bring French-Grammar to a defensible, source-backed, technically verified completion state without losing historical content or changing main without approval.

**Architecture:** Preserve the 740-ID taxonomy and canonical URLs. Reconcile the 595-file content tree in both directions, migrate unique legacy material into canonical owners, and retire superseded routes only after redirect/build verification. Separate structural QA, claim-level linguistic review, and release/deployment verification.

**Tech Stack:** Astro, Markdown content collections, Node.js 24, GitHub Actions, canonical coverage scripts, Pagefind.

**Spec:** `docs/GRAMMAR-REFERENCE-STANDARD.md`, `docs/grammar_taxonomy_canonical.md`, and the reverse-disposition evidence in PR #5.

## Global Constraints

- Keep the 740 canonical topic IDs stable unless evidence requires a taxonomy change.
- Do not delete or rename content before unique material is migrated and redirects are verified.
- Do not treat in-body FR-xxx mentions as canonical ownership.
- Do not infer linguistic correctness from green CI or a generated 100% matrix.
- Preserve spoken/written, register, and regional distinctions.
- Do not merge, close, retarget, or publish PRs without explicit approval.
- Keep source claims and examples traceable to appropriate references.
- Work on PR branches; verify exact HEADs with the repository QA workflow.

## Review Focus

- A canonical ID can be mapped to the wrong page while forward coverage remains 100%.
- An orphan page can contain unique learner-facing explanations despite overlapping titles.
- Deprecated pages can remain live because the dynamic route currently emits every collection entry.
- Ukrainian contrast metadata can contradict useful content already present in the article.
- A green build can coexist with dependency vulnerabilities or a non-triggering deployment workflow.

---

### Task 1: Restore all 591 damaged article bodies and repair Markdown tooling

**Status:** complete on PR #13 branch, pending integration into main.

**Files:** `src/content/fr/*.md`, Markdown repair scripts/tests, recovery-marker audit.

- [x] Restore source text from the pre-damage snapshot and preserve later legitimate changes.
- [x] Add regression coverage for nested emphasis and temporary-marker collisions.
- [x] Verify zero unresolved recovery markers across 595 files.
- [x] Verify Markdown normalization is idempotent and requires zero repairs.
- [x] Verify exact PR HEAD CI.

**Evidence:** PR #13 recovery branch; 43/43 tests now pass after follow-up tasks; exact CI run 46518785225 succeeded.

### Task 2: Correct canonical ownership for FR-609 and FR-610

**Status:** complete on PR #13 branch.

**Files:** `src/content/fr/number-quantifier-agreement.md`, `approximate-quantity-agreement.md`, `direct-speech.md`, `quotation.md`, `docs/canonical_topic_article_matrix.md`, `test/canonical-ownership.test.mjs`.

- [x] Add a failing regression test proving FR-609/610 owners.
- [x] Verify the test fails on the incorrect frontmatter.
- [x] Move FR-609 to direct speech and FR-610 to quotation; remove them from quantity pages.
- [x] Regenerate/synchronize the canonical matrix.
- [x] Verify the full QA workflow.

**Evidence:** RED observed on run 46518065731; GREEN 42/42 tests and full QA on run 46518255812.

### Task 3: Migrate Ukrainian-L1 capitalization contrast

**Status:** content migration complete on PR #13 branch; legacy-route disposition remains in Task 8.

**Files:** `src/content/fr/capitalization.md`, `test/reverse-content-migration.test.mjs`.

- [x] Add a failing test for contrastive metadata and required examples.
- [x] Verify RED against the current canonical article.
- [x] Add an explicit Ukrainian contrast distinguishing national nouns from adjectives and correcting the false claim about weekday/month capitalization.
- [x] Set `contrastive_uk: high` and add Académie française source metadata.
- [x] Verify exact PR HEAD QA.

**Evidence:** Local RED/GREEN on the focused content test; 43/43 tests and full QA on run 46518785225. Académie française confirms lowercase weekdays/months and the noun/adjective distinction for nationalities.

### Task 4: Complete reverse disposition of 54 legacy/orphan files

**Files:** `src/content/fr/*.md`, `docs/audits/current/REVERSE-CONTENT-DISPOSITION-2026-11-29.md`.

- [x] Reconcile the 54-file baseline against the exact current PR #13 HEAD; membership changed after FR-609/610 ownership repair, while the total remains 54.
- [ ] Compare each orphan with its proposed canonical destination at body, example, source, and link level.
- [ ] Migrate unique claims/examples into the correct canonical owner; do not bulk-assign IDs.
- [ ] Classify every remaining non-canonical file explicitly as support/reference or deprecated with a reason.
- [ ] Record each disposition and source-integrity limitation.



**Progress note (2026-11-30):** The extraction cluster was compared and migrated: unique diagnostics from extraction.md are now preserved in FR-735; FR-688 remains a focused specialist article. Regression test test/extraction-content-migration.test.mjs demonstrated RED→GREEN. Exact-head PR QA run 46523261566 passed (44/44 tests and full repository QA/build). The two legacy extraction pages remain present pending safe redirect/route retirement. Task 4 as a whole remains open.

### Task 5: Consolidate reported speech, quotation, and direct-speech material

**Files:** direct/indirect speech, quotation, reporting subtopic pages, FR-057 and FR-611–FR-619 owners.

- [ ] Preserve direct-speech deixis, quotation syntax, punctuation, typography, reported tense, pronoun, time/place, and modality distinctions.
- [ ] Resolve stale in-body FR-475–494 labels without treating cross-references as ownership.
- [ ] Compare every example and source before migration.
- [ ] Add focused tests for ownership and migrated unique material.

### Task 6: Consolidate questions, y/en, word order, and pronunciation overviews

**Files:** `questions.md`, `y-en.md`, `word-order.md`, `reading-rules.md`, schwa and silent-ending pages, canonical owners FR-018–040, FR-424–450, FR-703 and related contrastive pages.

- [ ] Preserve learner diagnostics and Ukrainian contrast while splitting material by actual canonical function.
- [ ] Keep liaison, enchaînement, élision, schwa, syllable, segmental, and prosodic processes distinct.
- [ ] Resolve metadata/content mismatches such as contrastive body content paired with `contrastive_uk: none`.
- [ ] Verify examples and pronunciation claims against specialist sources.

### Task 7: Consolidate syntax, valency, morphology, and variation overlap clusters

**Files:** extraction, perception infinitives, nominal/verbless utterances, complex sentences, subordination, relatives, infinitive control, causatives, verbal periphrases, gender, number, register and variation articles.

- [ ] Split overview material across canonical owners rather than merging unrelated concepts.
- [ ] Preserve unique diagnostics, agreement patterns, examples, and regional/register boundaries.
- [ ] Validate high-risk claims against reference grammars and specialist sources.
- [ ] Keep canonical IDs unique and regenerate the matrix after each batch.

### Task 8: Retire the five deprecated legacy pages safely

**Files:** `astro.config.mjs`, `src/pages/fr/[category]/[topic].astro`, deprecated content files, route/build tests.

- [ ] Migrate unique material from `clothes-definite-contrast.md` before retirement.
- [ ] Confirm canonical destinations for definite articles, indefinite articles, partitives, present tense, and clothing/body-part contrast.
- [ ] Add explicit old-route → canonical-route redirects that respect the GitHub Pages base path.
- [ ] Exclude retired entries from generated dynamic routes only after redirect rules are in place.
- [ ] Test generated redirect HTML and confirm all target pages exist under `/French-Grammar/`.

### Task 9: Make reverse coverage enforceable

**Files:** `scripts/lib/canonical-coverage.mjs`, `scripts/audit-canonical-coverage.mjs`, `scripts/generate-canonical-matrix.mjs`, tests.

- [ ] Add explicit lifecycle disposition for canonical, support/reference, and deprecated files.
- [ ] Require every content file to have a justified disposition in strict QA.
- [ ] Report both canonical IDs without owners and files without dispositions.
- [ ] Test duplicate IDs, empty IDs, unknown dispositions, deprecated mappings, and support-page rationale.
- [ ] Rebuild the matrix from source and verify deterministic output.

### Task 10: Resolve technical release blockers

**Files:** `package.json`, lockfile, `.github/workflows/pr-qa.yml`, `.github/workflows/deploy-pages.yml`, deployment and audit docs.

- [ ] Investigate the 10 npm vulnerabilities reported by CI (including one critical); fix compatible dependencies or document a justified exception.
- [ ] Resolve the deployment workflow mismatch: repository default branch is `main`, while the deploy workflow currently listens to `master`.
- [ ] Remove self-mutating formatter commits from the deploy path; formatting must be validated before deployment.
- [ ] Keep publishing manual until the owner explicitly approves a release.
- [ ] Verify production build, Pagefind, sitemap, canonical URLs, redirects, and deployment artifact.

### Task 11: Complete linguistic and user-facing QA

**Files:** canonical content corpus, source/claim audit records, browser QA report.

- [ ] Give every canonical ID a dated content disposition: sufficient, partial, missing, duplicate, support-only, or research required.
- [ ] Review high-risk claims, examples, Ukrainian translations, and regional/register labels against cited sources.
- [ ] Verify all article status labels reflect actual review scope; do not mass-upgrade statuses.
- [ ] Test desktop/mobile, keyboard, zoom, accessible names, tables, search, navigation, Pagefind, SEO and GitHub Pages base paths.
- [ ] Record unverified claims and limitations explicitly.

### Task 12: Final integration and release readiness

- [ ] Re-check PR dependencies, base/head, changed files, review state and exact-head CI.
- [ ] Perform whole-branch review and fix Critical/Important findings with RED→GREEN tests.
- [ ] Prepare a release checklist and remaining-risk statement.
- [ ] Ask for explicit merge/publish approval; do not merge or deploy before it.


**Progress note (2026-12-01):** One bounded reported-speech migration is complete: the unique third-person referent ambiguity diagnostic from legacy `direct-speech.md` is preserved in canonical FR-611 `reported-narrative.md`. The regression test was observed RED on run 46598837055, then GREEN on exact content/test HEAD `cbd93f3248c827315c3a389b8bc9e53693f5ac0c` with 45/45 tests and canonical matrix verification passing (run 46599135629). The legacy page remains intact pending the rest of Task 5 and Task 8 route disposition. Task 5 remains open; no claim of full reported-speech consolidation is made.


**Progress note (2026-12-01):** A second bounded Task 5 migration is complete: FR-612 `indirect-question.md` now explicitly distinguishes direct `est-ce que` questions from embedded yes/no questions introduced by `si`, with the scope limited to neutral standard writing. The regression test was observed RED on exact test HEAD via QA run 46602751192 (45 passed, 1 failed); the page content and assertion were then updated. Exact content/test HEAD `1d529d2bc624c312af54a49f66e1667da4a97338` passed the full repository QA suite and canonical-matrix check in [run 46603029501](https://github.com/ClippyFirst/French-Grammar/actions/runs/46603029501). This does not complete Task 5 or retire any legacy pages.


**Progress note (2026-12-01):** A bounded Task 4 migration moved the unique clothing-vs-body-parts determiner contrast from deprecated `clothes-definite-contrast.md` into canonical FR-726 `body-parts-definite-contrast.md`. The canonical title/description/H1 and generated matrix title now reflect both body parts and clothing. The regression test was added first and observed RED on run 46607772110 (46 passed, 1 failed: missing `son manteau`); it passed on content/test/matrix HEAD `8785a1119c401794d1f9e1bcec0b0b82683b73dd` with 47/47 tests and canonical-matrix verification (run 46608212449). H1 consistency was then corrected at `0081752c803a2fd0c50280f32253f750152d7b3a`; exact-head QA is pending after this note commit. The legacy page remains present/deprecated and no redirect or route was changed. Task 4 and Task 8 remain open.


**Progress note (2026-12-01):** One bounded Task 4 migration moved the tense contrasts and Ukrainian-L1 diagnostic for `avoir beau + infinitif` from legacy `avoir-beau.md` into canonical FR-484 `concession.md`. The article now illustrates present, imperfect and future perspectives and explains that the finite form of `avoir` carries tense while the lexical verb remains infinitive; it also warns against inserting a `que`-clause. Regression test first failed on missing imperfect/future examples (run 46613869912); after migration, a test-only apostrophe normalization issue was corrected. Exact current content/test HEAD `3e4e0613dd9e39b8c571e17b8868d815dea4d32b` passed full QA and canonical matrix verification with 48/48 tests on run 46614119459. Legacy page remains intact with `status: review`; no route or redirect changes. Source metadata lacks pinpoint locators, so claim-level source validation remains open. Task 4 is still incomplete.


**Progress record (2026-12-01):** A bounded Task 4 migration preserved the missing futur antérieur → conditionnel passé backshift from legacy `conditionnel-reported.md` in canonical FR-618 `reported-speech-conditionnel.md`. The legacy page's original conditionnel-passé example was sharpened into the standard direct/indirect pair `J'aurai terminé avant midi` → `Il a dit qu'il aurait terminé avant midi`, avoiding confusion with the separate evidential function already owned by FR-608. Added an Académie française source locator (Paul D., 5 November 2015), which explicitly describes conditionnel présent and conditionnel passé (first form) as futures-in-the-past. Regression test was committed first and observed RED on test-only HEAD `6a1a6f7c8efd65144db1de3f10a92e0120d47e32` (48 passed, 1 failed); after the canonical content change, exact content/test HEAD `027e2b41e894f112f387f0448b7f672d92e48edf` passed the full QA workflow, 49/49 tests, on run 46623622187. The legacy page remains intact; no route, redirect, status or canonical ID was changed. This closes only one unique content gap, not Task 4 as a whole.


**Progress record (2026-12-01):** Completed one bounded Task 4 reverse-disposition check comparing FR-731 `concessive-avoir-beau.md` with FR-484 `concession.md`. The canonical matrix assigns distinct identities: broad concession overview vs focused `avoir beau` specialist article. FR-731 contains useful focused schema/examples and is not an orphan to merge or retire. Disposition: retain as canonical specialist owner; no content, ID, route or status changed. This corrects classification only and does not close Task 4.


**Progress record (2026-12-01):** Completed one bounded Task 4 body-level disposition for legacy `conditionnel-reported.md`. Its temporal-backshift content is covered by canonical FR-618; its journalistic/evidential distancing content belongs to FR-608. No distinct learner-facing claim remains without an owner. Recommend deprecated classification after Task 8 link/route checks; legacy file, route and status remain unchanged. Task 4 remains open.

**Progress record (2026-12-01):** Completed a bounded reverse-disposition check of legacy `indirect-speech.md` against FR-611, FR-612, FR-618 and the direct-speech/directive owners. Most core grammar is distributed across specialist canonical pages. The legacy overview still contributes a concise `discours indirect libre` introduction and integrated transformation checklist/exercises that need targeted comparison/migration. Retain it temporarily as support/reference; do not deprecate or retire its route yet. No article, metadata, ID or route changed.

## Progress record — 2026-12-01: refine indirect-speech legacy disposition

Completed a second bounded Task 4 comparison of legacy `indirect-speech.md` with canonical FR-611, FR-612 and FR-618. The transformation checklist and most exercise claims are already represented by the specialist pages; the integrated exercise sequence remains useful practice, while the clearest distinct concept is the short `discours indirect libre` introduction, not currently explained in FR-611. Retain the legacy page temporarily as support/reference until the free-indirect-discourse owner/scope and Task 8 inbound-link/route checks are resolved. No article, metadata, status, ID or route changed. Detailed comparison is in `REVERSE-CONTENT-DISPOSITION-2026-11-30.md`.

## Progress record — 2026-12-01: migrate free indirect discourse to FR-611

Moved the unique `discours indirect libre` concept from legacy `indirect-speech.md` into FR-611 `reported-narrative.md`, with a three-way contrast, original example, qualified explanation of narrative perspective and source locators (Le Robert; Sorbonne Université ÉLIS 2023). Added a regression test; RED was observed before the migration and exact-head PR QA passed afterward (run 46653671890 on `5506be8`). FR-611 stays in `review`; the legacy page remains untouched until Task 8 inbound-link and route/redirect checks support a separate disposition. No canonical IDs, review statuses, routes or pages were deleted.


**Progress record (2026-12-01):** Checked the live French dynamic article route before considering any legacy-page retirement. `src/pages/fr/[category]/[topic].astro` implements `getStaticPaths()` by returning every entry from `getCollection('fr')`; there is no current lifecycle filter or redirect branch in this route. Therefore `indirect-speech.md` continues to generate a public route while it remains in the collection, even though its role is support/reference rather than canonical ownership. This is not an inbound-link audit and does not justify deprecation or deletion. Keep the legacy file and route intact until inbound references are enumerated and a base-path-safe redirect/exclusion change can be tested together. No route, file, metadata or status changed.


## Progress record — 2026-12-01: FR-609 reverse-disposition correction

Corrected the disposition table after verifying the live canonical matrix: `direct-speech.md` owns FR-609 and is not an orphan. Keep its direct-speech perspective/deixis distinct from FR-610 citation framing, FR-611 reported narrative, FR-057 speech punctuation and FR-620 quotation punctuation. No content or route change; see `REVERSE-CONTENT-DISPOSITION-2026-11-30.md`.


## Progress record — 2026-12-01: reported-pronoun support navigation

Completed the metadata/navigation follow-up identified in the reverse-disposition audit. Added reciprocal generated related-topic links between support page `pronoun-shift-reported.md` and canonical FR-611 `reported-narrative.md`. The support page retains `canonical_ids: []`; no duplicate canonical identity was introduced. No article-body claims, routes, redirects or review statuses changed. Exact-head QA is pending.


## Progress record — 2026-12-02: complete inbound-link audit for reported-pronoun support

Added a repository regression audit that scans every Markdown article in `src/content/fr/` and checks generated-navigation metadata (`related`, `prerequisites`, `contrast`, `next`, `variant`) plus explicit Markdown/HTML links for `pronoun-shift-reported`. The test asserts the full corpus size (595), confirms the canonical owner remains the inbound source, and reports the complete hit list.

Exact-head PR QA passed on commit `7b2849cfb354c20c6b66a47cf1bc30bbd231670e` (run 46890681581). The run log records: 595 files scanned; exactly one inbound navigation link, from `reported-narrative.md` via frontmatter `related`; zero other slug mentions. This confirms the reciprocal generated-navigation relationship and finds no additional inbound links in the article corpus. The support page retains `canonical_ids: []`; no article body, canonical ID, review status, route, redirect or `main` change was made. Browser-level link testing remains separate.


## Progress record — 2026-12-02: inbound audit added for legacy indirect-speech page

Added `test/indirect-speech-inbound.test.mjs`, which scans all 595 French Markdown articles for inbound generated-navigation metadata (`related`, `prerequisites`, `contrast`, `next`, `variant`) and explicit Markdown/HTML links to the legacy `indirect-speech` page. It emits a structured audit record containing inbound links and other slug mentions. Exact-head PR QA passed on `7715cdb498471cc52caf6c5ce316860ef9442423` (run [#150](https://github.com/ClippyFirst/French-Grammar/actions/runs/46905480801)); the repository QA suite and canonical-matrix check both succeeded. The count/result still needs to be read from the run output before deciding whether any references need migration. The legacy file, public route, status and canonical IDs remain unchanged; no redirect, exclusion or deletion was made. Browser-level route verification remains separate.


## Progress record — 2026-12-02: indirect-speech inbound audit result and disposition

Read the structured output from French PR QA run [#150](https://github.com/ClippyFirst/French-Grammar/actions/runs/46905480801): **595 Markdown articles scanned; 44 inbound references** to legacy `indirect-speech`; no other slug mentions were reported. The 44 hits include generated-navigation metadata (`related`, `prerequisites`, `contrast`, `next`) and explicit links; the test output is the authoritative source for the full hit list.

The result does **not** support retiring the legacy page now. The page remains a live public route and a support/reference page; the inbound references should not be bulk-removed merely to reduce duplication. First classify each source link by whether it provides a useful learner path to the integrated reported-speech overview or should point to a specialist canonical owner (FR-611/612/618 and related owners). Keep all 44 references and the route unchanged until a per-link disposition and route/redirect plan are reviewed together. This is a migration-safety decision, not evidence that all 44 links are semantically optimal.

Exact current branch HEAD `894b92994a84b112040fc41a7d4753c73c6b458a` passed PR QA #151 (run [46905727914](https://github.com/ClippyFirst/French-Grammar/actions/runs/46905727914)). The legacy file, status, route, canonical IDs and `main` remain unchanged; no redirect, exclusion, deletion or migration was made.


## Progress record — 2026-12-02: classify all inbound indirect-speech references

The complete QA #150 log was read, not just the summary count. The 44 inbound edges across 595 Markdown articles divide by mechanism as follows:

- **7 prerequisite edges:** `quoting.md` and the six specialist pages `reported-speech-conditionnel.md`, `reported-speech-modality.md`, `reported-speech-place-markers.md`, `reported-speech-pronoun-shift.md`, `reported-speech-sequence-of-tenses.md`, and `reported-speech-time-markers.md`. These are structurally plausible: the integrated reported-speech overview is a reasonable prerequisite for focused treatment. Preserve pending a quick check that each specialist page still actually builds on the overview.
- **5 next-step edges:** `deixis.md`, `futur-dans-passe.md`, `multiple-questions.md`, `nested-complement-clauses.md`, and `questions.md`. These should be checked for sequence coherence (a true next lesson, not merely a related topic); no edge is changed in this pass.
- **2 explicit Markdown links:** `dire-lire-ecrire.md` (line 140) and `voir-croire.md` (line 139). Retain if the surrounding explanation directs readers to the integrated overview; verify the exact sentence during any future migration.
- **30 related/contrast edges:** retain as navigation candidates, not automatically as evidence of deep content coverage. They originate in the following files: `complex-sentences.md`, `conditionnel-passe.md`, `deixis.md`, `dire-lire-ecrire.md`, `exclamatives.md`, `futur-dans-passe.md`, `infinitive-after-verb.md`, `infinitive-control.md`, `infinitive-different-subjects.md`, `infinitive-shared-subject.md`, `infinitive-subordination.md`, `inversion-outside-questions.md`, `inversion.md`, `multiple-embedding.md`, `multiple-questions.md`, `ne-deletion.md`, `ne-expletif.md`, `nested-complement-clauses.md`, `passe-simple.md`, `perception-verbs-infinitive.md`, `pronouns-personal.md`, `pronouns-subject.md`, `questions.md`, `savoir.md`, `si-clauses.md`, `subordination.md`, and `voir-croire.md` (some files have more than one edge, which is why the edge count exceeds the distinct source-file count).

The 44-edge result contains **no other slug mentions** outside detected inbound navigation/link mechanisms. This audit does not prove that every edge is pedagogically optimal, but it also gives no basis for deleting or redirecting the target. Keep the legacy page, route, status, canonical IDs and all 44 inbound edges unchanged. A later migration must first inspect the actual source sentences/frontmatter for each edge, then propose an explicit old-target → new-target mapping and route/redirect test. Do not infer that the six specialist pages make the integrated overview redundant: their prerequisites point the other way.


## Progress record — 2026-12-02: source-level check of indirect-speech prerequisite edges

Read the seven source pages named in the inbound-link audit: `quoting.md` and the six reported-speech specialists (FR-614–FR-619).

- **Six specialist prerequisites are substantively justified.** Sequence-of-tenses gives tense-perspective contrasts and non-mechanical backshift; pronoun-shift explains referent tracking; time markers and place markers explicitly compare deictic centres; conditionnel distinguishes future-in-the-past from hypothetical conditionnel and includes futur antérieur → conditionnel passé; modality explains preservation of possibility/necessity and attribution of epistemic stance. Each page explicitly depends on the integrated overview and contains examples of the relevant transformation.
- **`quoting.md` is a plausible prerequisite, but its relationship is broader than a strict prerequisite.** It distinguishes full quotation, integrated quotation and indirect report, and directs readers to discours indirect for paraphrase. Its prerequisite edge is pedagogically defensible as an orientation, though not required for every learner to understand quotation punctuation.
- **Overlap is intentional, not duplication by itself.** The overview introduces the transformation system; the specialist pages deepen individual dimensions. Preserve all seven edges. Do not collapse specialists into the overview or infer that the overview is redundant.
- **Scope limitation:** this batch inspected all seven prerequisite sources, not the five next-step sources, two explicit links or thirty related/contrast edges. No conclusion is made about those other 37 edges.

**Disposition:** keep the legacy overview and all seven prerequisite edges unchanged. The remaining source-level review should inspect each of the five next-step edges and two explicit links in context before any navigation migration. No article body, metadata, canonical ID, route, status or `main` change was made.


## Progress record — 2026-12-02: verify reported-speech prerequisite targets

Inspected the six specialist pages named by the inbound-link audit, including their frontmatter and worked examples: `reported-speech-conditionnel.md` (FR-618), `reported-speech-modality.md` (FR-619), `reported-speech-place-markers.md`, `reported-speech-pronoun-shift.md` (FR-615), `reported-speech-sequence-of-tenses.md`, and `reported-speech-time-markers.md`. Each explicitly declares `prerequisites: ["indirect-speech"]`, and each body genuinely builds on the integrated overview's core change of speaker/time/deictic reference: future-in-the-past, modality/source of stance, spatial centre, referent recovery, temporal perspective, and time adverbials respectively. These six prerequisite edges are therefore pedagogically coherent on the evidence inspected.

Also inspected `quoting.md`: it explicitly contrasts verbatim quotation with indirect report and likewise declares `indirect-speech` as a prerequisite. This is a seventh inbound prerequisite edge, not one of the six specialist pages above. The quotation page is a genuine adjacent owner for direct quotation mechanics; it does not teach covert attribution or echoic mention.

**Disposition:** preserve the legacy `indirect-speech` overview and all prerequisite edges. This strengthens the case against retiring the route. It does not settle the 5 next-step or 30 related/contrast edges; those still require sentence-level review before any navigation cleanup. No route, link, canonical ID or learner-facing content changed.


## 2026-12-02 follow-up — sentence-level review of remaining inbound edges

Reviewed the five `next` edges and two explicit Markdown links targeting `indirect-speech`:

- `deixis.md` → `next: [indirect-speech]`: conceptually relevant because reported speech re-anchors person, place and time deixis, but it is an adjacent application rather than an obvious mandatory next step. Keep as a suggested continuation only if the UI presents `next` non-prescriptively; otherwise consider moving to `related` in a later navigation-specific change.
- `futur-dans-passe.md` → `next: [indirect-speech]`: strongly coherent; future-in-the-past is explicitly illustrated through reported-speech perspective.
- `multiple-questions.md` → `next: [indirect-speech]`: coherent as a transfer application for embedded/interpreted questions, though not a prerequisite for learning multiple questions.
- `nested-complement-clauses.md` → `next: [indirect-speech]`: coherent; its nested *que*-clause example uses an asserting/reporting predicate and the page explicitly discusses indirect speech among its applications.
- `questions.md` → `next: [indirect-speech]`: strongly coherent; the page contrasts direct and indirect questions and gives *Où habites-tu ?* → *Je sais où tu habites*.
- `dire-lire-ecrire.md` → explicit link: locally justified by the page's `dire que` / `dire de + infinitif` constructions, although the article is primarily a verb-government reference rather than a reported-speech lesson.
- `voir-croire.md` → explicit link: weak but defensible adjacency because the article treats *croire que* and reports the proposition believed; the body does not develop reporting transformations. Treat as optional related reading, not a pedagogical next step.

**Disposition:** the five `next` edges are not equally strong: three are clearly useful continuations (future-in-the-past, nested complements, questions), while deixis and multiple questions are optional transfer links. Both explicit links are contextually defensible but should be styled as related resources, not prerequisites. Preserve all current metadata in this audit pass; no learner-facing links or routes changed. This is a recommendation for a later, separately scoped navigation edit, not a silent bulk rewrite.


## 2026-12-02 follow-up — distinguish indirect-question transfer from reporting dependency

A second read of the two less-obvious `next` sources confirms that their edges are useful but should remain non-prescriptive:

- `multiple-questions.md` explicitly teaches an embedded interrogative (`Je me demande qui viendra`) and multi-level embedding (`Sais-tu pourquoi Marie demande qui viendra ?`). Its next link to `indirect-speech` is a valid transfer route for indirect-question structure, but the article does not depend on the broader reported-speech system. Keep it as optional continuation, not prerequisite.
- `nested-complement-clauses.md` explicitly distinguishes nested complement dependencies and includes a reported-speech section (`Elle a dit qu'il croyait que nous partirions`), with separate reporting and embedded perspective centres. Its next link to `indirect-speech` is substantively strong.
- `futur-dans-passe.md` directly demonstrates `Il a dit qu’il partirait le lendemain`; the edge is strongly coherent.
- `questions.md` already teaches direct vs indirect questions and gives a direct/indirect contrast; its edge remains strongly coherent.

This supports the earlier classification of three strong continuations (future-in-the-past, nested complements, general questions) and two optional transfer routes (deixis and multiple questions). The explicit links from `dire-lire-ecrire` and `voir-croire` remain contextual resources, not prerequisites: the former includes `dire que` and `dire de + infinitif`; the latter includes `croire que` but no reported-speech transformation.

**Disposition:** no bulk navigation edit. Keep current metadata and routes until a separate UI-aware navigation change can ensure `next` is presented as a suggestion rather than a required sequence. No learner-facing content, canonical ID or review status changed.


## 2026-12-02 follow-up — inspect the article navigation presentation

Inspected the current article rendering path on this branch: `src/content.config.ts`, `src/lib/pages.mjs`, `src/layouts/MarkdownPage.astro` and `src/components/RelatedTopics.astro`.

- The content schema accepts distinct `prerequisites`, `related`, `contrast` and `next` arrays.
- `relatedFor()` in `src/lib/pages.mjs` resolves an explicitly supplied reference list into article cards. The article layout passes `relatedEntries` to `RelatedTopics.astro`.
- The rendered component labels this section **«Пов'язані теми»** and displays only the entries it receives. The inspected article layout does not pass a `next` collection to that component, and the component itself has no sequencing or prerequisite language.

**What this establishes:** the inspected article-body rendering path presents `related` as related resources; it does not make the reviewed `next` edges appear as a mandatory learning sequence. This removes the specific concern that these edges are necessarily rendered as required steps in this component.

**Evidence boundary:** this is not proof that no other page, client script or navigation surface consumes `next`. The schema's existence alone does not show a user-facing rendering. Keep all metadata unchanged in this pass; before reclassifying the five `next` edges, inspect the remaining app/navigation consumers and confirm whether any other UI surfaces sequence them. No learner-facing article, metadata, canonical ID, route or review status changed.


## 2026-12-02 follow-up — complete rendered-path check for `next`

Extended the navigation inspection to the dynamic topic route (`src/pages/fr/[category]/[topic].astro`), search page, all listed `src/pages` routes, all `src/components`, and `src/scripts/main.js` on the current branch.

The topic route constructs `relatedEntries` exclusively from `entry.data.related` and passes that list to `MarkdownPage`. The article layout then renders the list under «Пов'язані теми». The inspected routes, components and client script contain no consumer that turns `entry.data.next` into a sequence, next-step card or mandatory progression. The search catalogue likewise indexes titles, descriptions, aliases and tags, not `next`.

**Updated disposition:** within the current site implementation, `next` is schema metadata with no observed learner-facing renderer; it does not currently impose a sequence. Therefore the earlier concern about learners being shown a mandatory next step is not supported by the inspected code. Preserve all five `next` values and the two explicit Markdown links for now: any future decision to migrate optional edges to `related` should be based on editorial semantics, not an assumed current UI effect. No learner-facing article, metadata, canonical ID, route or review status changed.


## 2026-12-02 editorial disposition — inbound `next` edges

The five source articles and the rendered navigation path have now both been reviewed. The editorial classification is:

- **Strong continuation:** `futur-dans-passe.md`, `nested-complement-clauses.md` and `questions.md`. Each contains a direct conceptual bridge to reported-speech perspective, nested reporting or indirect-question structure.
- **Optional transfer:** `deixis.md` and `multiple-questions.md`. Both are relevant applications, but neither requires the full reported-speech system as a next learning step.
- **Explicit Markdown links:** `dire-lire-ecrire.md` is locally justified by `dire que` / `dire de + infinitif`; `voir-croire.md` is a weaker contextual resource because it treats `croire que` without reported-speech transformations. Neither is a prerequisite.

The technical inspection found no consumer of `entry.data.next` in the inspected routes, components, scripts or search catalogue. Thus these edges are not currently rendered as a learner-facing sequence. **Decision:** retain all five metadata edges and both explicit links unchanged; do not bulk-migrate optional edges to `related` merely to address a sequencing risk that the current UI does not create. If a future UI begins rendering `next`, present the three strong edges as suggested continuations and the two optional edges as transfer resources, not mandatory progression.

This closes the bounded editorial review of these seven inbound references only. It does not close the larger reported-speech/quotation consolidation task or Task 4's reverse disposition of 54 legacy files. No learner-facing article, metadata, canonical ID, route or review status changed.


## 2026-12-02 follow-up — compare infinitive-control legacy page with FR-724

Compared the full frontmatter and learner-facing bodies of `control-infinitive.md` and canonical `infinitive-control.md`, and checked the adjacent `infinitive-subordination.md` owner to avoid conflating control with non-finite subordination.

**Confirmed canonical overlap:** both control pages teach shared vs separately expressed infinitive participants, the contrast with a finite `que)-clause, perception constructions, causative `faire), and Ukrainian-L1 comparison. FR-724 is the correct canonical owner for the control relation; the legacy file's `canonical_ids: []` remains appropriate until a tested migration is made.

**Unique material in the legacy page not yet demonstrated in FR-724:** (1) explicit PRO notation as an analytical model; (2) a broader, organized set of control predicates (promise, decide, refuse, desire/attempt); (3) a dedicated `laisser + infinitif` section and contrast with control; (4) prepositional infinitives (`avant de`, `pour`, `sans`) and the warning against an overgeneralized shared-subject rule; (5) the information-structural contrast `J'entends Paul chanter` / `J'entends chanter Paul`; (6) a practical multi-step diagnostic algorithm and an error taxonomy. The canonical page is a concise overview and does not yet preserve all of these diagnostics.

**Boundary:** this is a content-level comparison, not yet a source-by-source validation of the legacy examples or a migration. The adjacent `infinitive-subordination.md` should remain a separate owner for non-finite clause formation and its relation to finite subordination; it is not a substitute destination for the control diagnostics. Recommended next step: add regression assertions for the unique diagnostics first, then migrate only validated material into FR-724, preserving the legacy file until route/redirect disposition is separately verified.

**Disposition:** retain `control-infinitive.md` intact for now; classify it as a high-value migration candidate, not as safely duplicative or ready for deprecation. No learner-facing content, metadata, canonical ID, route, review status or `main` change was made.
