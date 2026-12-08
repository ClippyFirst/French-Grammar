# French content-to-taxonomy reverse disposition — 2026-11-29

**Baseline:** `main` at `1359e9c8a0673f2f77b13bbe416a24a2a716b04a`  
**Work branch:** `audit/coverage-benchmark-2026-11-29`  
**Source:** `docs/canonical_topic_article_matrix.md` and every Markdown file under `src/content/fr/`.

## Executive result

The generated matrix maps all 740 canonical IDs to 541 unique content paths, and all 541 paths exist. The reverse tree check finds 595 Markdown files, leaving **54 files outside the matrix**. A frontmatter census confirms:

- **37** files have `status: review` and `canonical_ids: []`;
- **17** files have `status: deprecated` and `canonical_ids: []`;
- all 54 are therefore currently invisible to the matrix's forward coverage metric.

### Current snapshot — 2026-12-06

After the subsequent consolidation batches, the outside-matrix inventory is **9 review / 45 deprecated** (54 files total). A frontmatter recheck confirmed that both perception-infinitive legacy pages were already deprecated by the earlier FR-721 migration; their disposition rows are now synchronized with the actual page metadata.

This is a reverse-disposition gap, not proof of 54 missing grammar topics. Many files are likely deeper explanations or historical duplicates of already mapped units. The task is to retain unique explanations/examples and consolidate them into the canonical owner, not to create 54 more topics or to attach duplicate IDs blindly.

## File-by-file disposition register

The target paths below are **candidate canonical owners** based on the file's title, section structure, frontmatter, and the live taxonomy. They are not yet a claim that every sentence is duplicated or that the source can be deleted. Before any merge/deprecation, compare the full content, examples, sources, cross-links and runtime route usage. In-text `FR-xxx` references are cross-references, not canonical ownership declarations.

| Orphan file | Current status | Candidate canonical owner(s) | Proposed disposition |
|---|---|---|---|
| `avoir-beau.md` | deprecated | `concession.md` (FR-484) | Consolidated construction, examples, tense/position contrasts, Ukrainian equivalents and common errors into FR-484; retained a single-target legacy route. |
| `capital-letters.md` | deprecated | `capitalization.md` (FR-048) | Consolidated capitalization rules, noun/adjective distinction, Ukrainian contrast, official-name caution and examples into FR-048; retained one canonical legacy target. |
| `clothes-definite-contrast.md` | deprecated | `body-parts-definite-contrast.md` (FR-726); `article-vs-zero-ukrainian.md` (FR-697) | Verify historical contrastive material and migrate any unique examples; then keep deprecated redirect only. |
| `complex-sentences.md` | review (retained as hub) | FR-463–494; FR-056 | Retain as the overview of complex-sentence architecture, not a single-topic duplicate. Added navigation to coordination, complement and circumstantial subordination, relative clauses, tense/mood selection and punctuation owners. |
| `complex-verbal-expressions.md` | deprecated | `verbal-periphrases.md` (FR-337–340, FR-719) | Consolidated phase constructions, lexical-vs-periphrastic contrasts, temporal layering, negation/clitic diagnostics, Ukrainian mapping and error taxonomy into FR-719; retained one canonical legacy target. |
| `conditionnel-reported.md` | deprecated | `reported-speech-conditionnel.md` (FR-618); `conditionnel-evidential.md` (FR-608) | Split the time-reference explanation into FR-618 and the evidential/distance explanation into FR-608; FR-618 now distinguishes present/past reporting frames, conditional clauses and evidential uses. Retained one legacy destination to FR-618. |
| `control-infinitive.md` | deprecated | `infinitive-control.md` (FR-724) | FR-724 now contains the shared/independent-subject diagnostics, subject/object control, PRO notation, infinitive-vs-finite contrasts, prepositional infinitives, Ukrainian comparison, error patterns and diagnostic algorithm; perception, causative and permissive constructions remain linked to their focused owners. |
| `definite-articles.md` | deprecated | `articles-definite.md` (FR-080, FR-084–086, FR-091) | Preserve redirect to canonical definite-article article; verify no unique examples are lost. |
| `direct-speech.md` | review; canonical ID FR-609 | `direct-speech.md` is itself the live canonical-matrix owner for FR-609; adjacent owners are `quotation.md` (FR-610), `reported-narrative.md` (FR-611), `direct-indirect-speech-punctuation.md` (FR-057) and `quotation-punctuation.md` (FR-620) | **Not an orphan. Retain as the canonical direct-speech owner.** It overlaps at the conceptual boundary with quotation and reported-narrative articles, but its deixis/perspective and direct-vs-indirect contrasts justify the separate FR-609 identity. Keep typography/punctuation under FR-057/FR-620 and citation framing under FR-610; cross-links may be improved during metadata QA, but do not migrate or deprecate this page merely because the concepts are adjacent. |
| `extraction-long-distance.md` | deprecated | `extraction-constructions.md` (FR-735) | Its short overview duplicated the extraction, relative, question and cleft explanations already present in FR-735; retained a single-target legacy route. FR-688 remains the separate owner for intervening phrases and agreement dependencies. |
| `extraction.md` | deprecated | `extraction-constructions.md` (FR-735) | Compared the full article with FR-735; the canonical page already covered its construction taxonomy, extraction/inversion distinction, prepositional relatives, comparative *que* caution, Ukrainian contrast and learner diagnostics. Added the distinct question-position and subject-relative examples to FR-735; retained one legacy destination. |
| `faire-infinitive.md` | deprecated | `causative-faire-infinitive.md` (FR-514, FR-532–535, FR-722) | Consolidated the unique lexical-`faire` contrast, omitted-agent example, tense series, past-participle examples and learner check into FR-722; retained one legacy destination. |
| `grammatical-functions-cod-coi-complement.md` | deprecated | `cod-coi-complements.md` (FR-010) | Consolidated COD/COI contrasts, verb government, complement of noun/adverb and Ukrainian case contrast into FR-010; left positional behavior under FR-445 and retained one canonical target. |
| `hesitation-self-correction.md` | deprecated | `spoken-disfluency.md` (FR-740) | Consolidated syntactic restart, lexical correction, correction markers, interactional interruption and transcription conventions into FR-740; retained one canonical target. |
| `indefinite-articles.md` | deprecated | `articles-indefinite.md` (FR-081, FR-097) | Preserve redirect; migrate only unique content if present. |
| `indirect-speech.md` | review (retained as hub) | FR-611, FR-614–619, FR-057, FR-610, FR-620, FR-436 | Retain as the top-level orientation page: the QA inbound-reference audit found 42 references from 595 corpus files. Added explicit routes to the focused owners rather than redirecting this widely used overview to a single narrow topic. |
| `inversion.md` | deprecated | `inversion-outside-questions.md` (FR-457) | Migrated non-interrogative adverbial, narrative, information-structural and direct-speech-tag inversion examples into FR-457; question inversion remains separately owned by FR-426. Legacy page has one canonical destination. |
| `modality-reported.md` | deprecated | `reported-speech-modality.md` (FR-619) | Consolidated deontic/epistemic contrasts, pouvoir and vouloir, embedded subjonctif, temporal backshift and evidential conditionnel into FR-619; retained one canonical target. |
| `movement-verbs-infinitive.md` | review (retained as distinct) | `verbal-periphrases.md` (FR-337–340, FR-719); `infinitive-after-verb.md` (FR-508) | Keep separate: it describes lexical motion plus purpose, not simply futur proche, aspectual periphrasis or general infinitive government. Updated cross-links and replaced obsolete links to deprecated overview pages. |
| `ne-dropping.md` | deprecated | `spoken-ne-dropping.md` (FR-422) | Consolidated full/spoken forms, negative-operator position, ne explétif distinction, register boundaries and Ukrainian learner algorithm into FR-422; retained one canonical target. |
| `nominal-utterances.md` | deprecated | `elliptical-utterances.md` (FR-734) | Consolidated into FR-734; FR-733 retains only the terminology and structural distinction. |
| `partitive-articles.md` | deprecated | `articles-partitive.md` (FR-082) | Preserve redirect; migrate any unique count/mass contrast. |
| `passe-compose-vs-aspect.md` | deprecated | `tense-vs-aspect-ukrainian.md` (FR-705) | Unique passé composé / imparfait examples and the contextual decision sequence were retained in FR-705; duplicated general tense/aspect theory remains in FR-590. |
| `perception-infinitive.md` | deprecated | `perception-infinitive-complement.md` (FR-721) | Already consolidated into FR-721 in the earlier perception batch; status row synchronized with its deprecated frontmatter and single legacy destination. |
| `perception-verbs-infinitive.md` | deprecated | `perception-infinitive-complement.md` (FR-721) | Paired legacy overview already consolidated into FR-721; status row synchronized with its deprecated frontmatter and single legacy destination. |
| `possession-body-parts-clothes.md` | deprecated | `body-parts-definite-contrast.md` (FR-726) | Consolidated state/clothing examples, contrastive possessive use, and the COD/agreement diagnostic; linked the possessive-determiner and pronominal-agreement owners. |
| `present-tense.md` | deprecated | `present.md` (FR-330–336) | Preserve redirect to the canonical present-tense article. |
| `pronominal-participe-agreement.md` | deprecated | `pronominal-participle-agreement.md` (FR-555) | Migrated the COD/COI contrasts, *se succéder*, preposed COD with *se reprocher*, essentially pronominal and passive-pronominal examples, Ukrainian diagnostic and scope caveat into FR-555; FR-168 remains the broader overview. |
| `pronoun-shift-reported.md` | deprecated | `reported-speech-pronoun-shift.md` (FR-615) | Consolidated subject, addressee, group, object, possessive and tonic-pronoun shifts into FR-615; retained one canonical legacy target. |
| `pronouns-demonstrative.md` | deprecated | `demonstrative-pronouns.md` (FR-182); `demonstrative-determiners.md` (FR-098) | Split unique material by function: noun-attached forms, *h aspiré* and nominal *-ci/-là* contrasts went to FR-098; *celui/celle* and neutral *ce/ça/ceci/cela*, *ce qui/que/dont* and Ukrainian contrast went to FR-182. Legacy route points to the pronoun article, which cross-links the determiner owner. |
| `pronouns-indefinite.md` | deprecated | `indefinite-pronouns.md` (FR-188) | Consolidated person/non-person forms, quantity/distribution, pronoun-vs-determiner diagnostics, negation, agreement, Ukrainian contrast and exercises into FR-188; retained one canonical target. |
| `pronouns-infinitive.md` | deprecated | `object-pronoun-position.md` (FR-446); `y-en-infinitive.md` (FR-178) | Split the general two-verb clitic-position diagnostics into FR-446 and the *y/en*-specific government and replacement contrasts into FR-178. Kept *faire/laisser* and perception constructions as separate syntactic owners; legacy route points to FR-446. Also repaired literal escaped newline sequences in FR-446. |
| `pronouns-subject.md` | deprecated | `pronouns-personal.md` (FR-139) | Consolidated explicit-subject requirement, on/nous, tu/vous, referent-sensitive agreement and error diagnostics into FR-139; removed obsolete inbound metadata and retained one canonical target. |
| `questions.md` | review (retained as hub) | FR-424–438 | Retain the overview as a navigational entry point for the 15 focused question owners. Added direct links and synchronized its related metadata; do not redirect a broad index to one narrow question type. |
| `quotation.md` | review; canonical owner FR-610 | `quotation.md` (FR-610); related punctuation owners FR-057 and FR-620 | Retain as the live FR-610 citation article; punctuation and typography remain under their separate canonical owners. It is not an orphan. |
| `quoting.md` | deprecated | `quotation.md` (FR-610) | Its direct/integrated quotation examples and the warning against silently adapting a literal quote are now preserved in FR-610; punctuation remains under FR-620/FR-057. |
| `reading-rules.md` | review (retained as hub) | FR-018–032 | Retain as the umbrella reading/pronunciation entry point: it already distinguishes general grapheme-to-phoneme orientation from specialized sound, syllable, prosody, final-letter and connected-speech owners. Added direct links to all 15 canonical topics. |
| `register-variation.md` | deprecated | `register-variation-parameters.md` (FR-016); `grammatical-variation.md` (FR-653); `norm-vs-variation.md` (FR-665) | Split the broad register/channel/region/genre framework into FR-016, distribution of attested grammatical variants into FR-653, and norm-vs-frequency/geography/genre diagnostics into FR-665. FR-016 now cross-links the specialist owners; the legacy route has one destination. |
| `relative-clauses.md` | deprecated | `relative-clause-structure.md` (FR-492); `defining-relatives.md` (FR-493); `nonrestrictive-relatives.md` (FR-494); `relative-antecedent.md` (FR-505–506) | Split structure, defining/explanatory interpretation and antecedent/reference diagnostics into their dedicated owners. FR-492 now links the other owners; the legacy route has one destination to the structural overview. |
| `reported-sequence.md` | deprecated | `reported-speech-sequence-of-tenses.md` (FR-614) | Consolidated simultaneity, anteriority, posteriority, future-in-the-past and current-truth examples into FR-614; general temporal concordance remains separately owned by FR-601. |
| `schwa-e-caduc.md` | deprecated | `schwa.md` (FR-027) | Consolidated the *petite* example, tempo/register variability, syllable/rhythm explanation and slow-vs-natural listening practice into FR-027. The legacy route has one canonical destination. |
| `semantic-gender.md` | deprecated | `grammatical-gender-number.md` (FR-014); `noun-gender.md` (FR-059–060); `fr-gender-vs-ukrainian-gender.md` (FR-696) | Split the conceptual distinction between grammatical gender and semantic sex into FR-014, person/noun morphology into FR-059–060, and Ukrainian mismatch examples into FR-696. The legacy route points to the general grammatical-gender owner. |
| `sentence-structure.md` | review (retained as hub) | FR-009; FR-441–450; FR-717; FR-627 | Retain as the structural overview and add navigation to the dedicated owners for SVO, subject/predicate, complements, clitics, adverbs, circumstances and phrase-group expansion; information structure and dislocation remain adjacent owners. |
| `silent-final-consonants.md` | deprecated | `final-silent-consonants.md` (FR-029) | Added the C/R/F/L mnemonic caveat, common final consonant patterns, *sud* exception and silent written verb morphology (*il parle / ils parlent*) to FR-029; liaison remains a separate FR-030 owner. |
| `silent-final-vowels.md` | deprecated | `final-silent-vowels.md` (FR-028) | Added the *petit/petite* and *grand/grande* contrasts, morphological role of final *e* and distinction from internal schwa to FR-028. |
| `singular-plural.md` | deprecated | `regular-plural.md` (FR-068); `irregular-plurals.md` (FR-069–070) | Kept the base -s model and unchanged -s/-x/-z forms under FR-068; routed -eau/-eu/-al/-ail/-ou exceptions and lexical plurals to FR-069–070. The legacy entry redirects to FR-068, which now links the irregular owner. |
| `spatial-markers-reported.md` | deprecated | `reported-speech-place-markers.md` (FR-617) | Added the *là-bas* distance contrast, stable prepositional place groups and the deixis/anaphora diagnostic to FR-617. The legacy route now has one canonical destination. |
| `subordination.md` | review (retained as hub) | FR-475–494; FR-511 | Retain as the focused overview of subordination, distinct from the broader complex-sentence architecture page. Added navigation to complement, circumstantial, relative, tense/mood and infinitive-subordination owners. |
| `temporal-conjunctions.md` | deprecated | `time-clauses.md` (FR-482) | Consolidated the future/future-anterior contrast, non-automatic *imparfait* after *pendant que*, *avant que / après que* mood distinction, temporal vs conditional *quand / si* and *depuis que* perspective into FR-482. The legacy route has one destination. |
| `temporal-markers-reported.md` | deprecated | `reported-speech-time-markers.md` (FR-616) | Consolidated context-dependent shifts, unchanged weekday names, ambiguity of demain, and the new-reference-point diagnostic into FR-616; retained one canonical target. |
| `verb-groups.md` | deprecated | `first-group-er.md` (FR-292); `second-group-ir.md` (FR-293); `third-group.md` (FR-294) | Corrected the candidate ownership: this page concerns I/II/III conjugation groups, not the syntactic verb phrase (FR-007/FR-450). Split the group overview across FR-292–294, cross-linked all three and redirected the legacy route to FR-292. |
| `verbless-nominal-utterances.md` | deprecated | `elliptical-utterances.md` (FR-734) | Paired legacy overview consolidated into FR-734; one redirect target. |
| `word-order.md` | deprecated | `basic-word-order.md` (FR-441) | Distributed its unique clitic, adverb, circumstantial, predicative and information-structural contrasts to FR-444, FR-446–448, FR-717 and FR-627; legacy route points to FR-441. |
| `y-en.md` | deprecated | `y-en-cod-coi.md` (FR-177); `y-en-infinitive.md` (FR-178); `y-en-spoken.md` (FR-179); `y-en-contrast.md` (FR-703) | Split COD/COI and person-vs-thing diagnostics into FR-177, two-verb placement into FR-178, spoken rhythm into FR-179 and Ukrainian non-equivalence into FR-703. The general legacy route points to FR-177, which cross-links the specialist owners. |

## Confirmed overlap clusters

The following pairs/groups are strong candidates for consolidation based on identical/near-identical titles and topic scope:

1. `extraction.md` + `extraction-long-distance.md` → FR-735/FR-688.
2. `perception-infinitive.md` + `perception-verbs-infinitive.md` → FR-721.
3. `nominal-utterances.md` + `verbless-nominal-utterances.md` → FR-733/FR-734.
4. `quotation.md` + `quoting.md` → FR-057/FR-620.
5. `indirect-speech.md` plus `conditionnel-reported.md`, `modality-reported.md`, `pronoun-shift-reported.md`, `reported-sequence.md`, `spatial-markers-reported.md`, `temporal-markers-reported.md` → reported-speech canonical cluster FR-611, FR-614–619.
6. `complex-sentences.md` + `subordination.md` + `relative-clauses.md` → subordinate/relative canonical cluster FR-475–506.
7. `sentence-structure.md` + `word-order.md` → basic clause structure and word-order cluster FR-009, FR-441–450.
8. `definite-articles.md`, `indefinite-articles.md`, `partitive-articles.md` are deprecated historical pages whose target canonical articles already exist.

## Safety rules for the next consolidation pass

- Do not bulk-assign every in-text `FR-xxx` mention to `canonical_ids`; these mentions may be cross-references.
- Do not delete a deprecated page until route/redirect behavior is verified.
- Do not mark a `review` page deprecated before its unique examples, sources and explanations have been merged or explicitly ruled out.
- Preserve distinctions across spoken/written French and register; do not merge spoken evidence into a generic written-standard explanation.
- Keep each canonical unit with one canonical owner, unless the taxonomy intentionally models a multi-page relation.
- Regenerate the matrix after each consolidation batch and require both forward and reverse coverage checks.

## Current disposition

**Classification pass:** complete for all 54 file paths.  
**Content-by-content merge/deprecation:** pending.  
**No French article content or frontmatter has been modified in this pass.**


## Content-level comparison: four highest-confidence overlap clusters

A first side-by-side comparison was performed on the full source files (including frontmatter and section headings) and the canonical matrix rows. The results below are stronger than title-only suspicion, but still do not authorize deletion: unique examples, wording, source claims and inbound links must be migrated first.

| Cluster | Compared source files | Existing canonical matrix owner(s) | Evidence and disposition |
|---|---|---|---|
| Extraction | `extraction.md` (5,066 chars; detailed sections on questions, relatives, dont/prepositional dependencies, clefts, long dependencies, comparisons, dislocation vs extraction, inversion); `extraction-long-distance.md` (1,464 chars; short legacy overview) | FR-735 `extraction-constructions.md`; FR-688 `long-distance-dependencies.md` | Strong overlap confirmed. The long `extraction.md` contains a useful systematic overview; the short page is essentially a summary with FR cross-references. Merge the detailed explanation into FR-735 and distribute the true long-distance dependency material to FR-688. Preserve distinctions between extraction, inversion and dislocation. |
| Perception verbs + infinitive | `perception-infinitive.md` (6,081 chars; 15 sections, including word order, negation/time, clitics, participle agreement and Ukrainian contrast); `perception-verbs-infinitive.md` (3,884 chars; 9 sections on core structure, expressed infinitive subject, que-clause alternative, time and pronouns) | FR-721 `perception-infinitive-complement.md` | Strong overlap confirmed. These are not identical: the longer article contains more detailed clitic/participle-agreement material; the shorter has a concise alternative treatment. Consolidate into FR-721, preserving any unique diagnostics/examples and checking the exact past-participle agreement claims against the grammar sources. |
| Nominal / verbless utterances | `nominal-utterances.md` (4,995 chars; 15 sections, including phrase vs énoncé, nominal utterances, ellipsis, answer fragments, oral speech and Ukrainian contrast); `verbless-nominal-utterances.md` (1,534 chars; compact summary) | FR-733 `phrase-enonce.md`; FR-734 `elliptical-utterances.md` | Strong overlap confirmed. The long article has richer material, but its phrase/énoncé distinction belongs under FR-733 while verbless and elliptical utterance types belong under FR-734. Split by concept rather than merging the whole article into one owner. |
| Quotation | `quotation.md` (2,857 chars; direct vs integrated quotation, source attribution, nested quotation and relation to indirect speech); `quoting.md` (1,918 chars; full/integrated quotation, editorial adaptation and Ukrainian contrast) | FR-620 `quotation-punctuation.md`; FR-057 `direct-indirect-speech-punctuation.md` | Strong overlap confirmed. Merge typographic conventions and quotation boundaries into FR-620; move direct/indirect speech mechanics to FR-057/FR-611 where appropriate. Retain the distinction between grammatical quotation and editorial typography. |

### Canonical owner evidence

The matrix explicitly maps:
- FR-735 → `extraction-constructions.md`; FR-688 → `long-distance-dependencies.md`;
- FR-721 → `perception-infinitive-complement.md`;
- FR-733 → `phrase-enonce.md`; FR-734 → `elliptical-utterances.md`;
- FR-620 → `quotation-punctuation.md`; FR-057 → `direct-indirect-speech-punctuation.md`.

These canonical owner paths exist in the main tree. The four clusters therefore do not represent a lack of taxonomy IDs; they represent unclassified legacy/parallel content that the forward-only matrix excludes.

### What this comparison does not establish

- It does not certify that the canonical owner articles already contain every unique point from the orphan pages.
- It does not authorize deleting the orphan pages or changing routes.
- It does not prove that the cited source titles substantiate every detailed rule.
- It does not resolve the other 46 orphan files. Their candidate dispositions remain provisional until similar content-level checks are performed.


## Content-level comparison: five deprecated files

All five files marked `status: deprecated` were compared with their current canonical targets. The deprecated status is real frontmatter, but it does not by itself prove that redirect routing is configured or that every useful legacy example has been migrated.

| Deprecated file | Current canonical target(s) | Comparison result | Safe disposition |
|---|---|---|---|
| `definite-articles.md` (3,768 chars) | `articles-definite.md` (FR-080, FR-084–086, FR-091) | Legacy file explicitly labels itself a migration-compatibility page and points to `articles-definite`. Current article is longer (6,382 chars), has current reviewed taxonomy IDs and covers reference, generic use, elision and contractions. | Keep old URL as a redirect/compatibility route; do not retain as a second live article. Verify redirect behavior before removal. |
| `indefinite-articles.md` (3,866 chars) | `articles-indefinite.md` (FR-081, FR-097) | Legacy file points to `articles-indefinite`; current article is longer (4,902 chars) and has current ID ownership, plus specificity and contrasts with partitive forms. | Redirect only after route resolution is tested. |
| `partitive-articles.md` (4,240 chars) | `articles-partitive.md` (FR-082) | Legacy page points to the canonical article; current article is longer (5,153 chars) and explicitly distinguishes partitive `du` from `de + le`, and mass from count interpretations. | Redirect only after route resolution is tested. |
| `present-tense.md` (7,733 chars) | `present.md` (FR-330–336) | Legacy file points to `present`; current article is longer (9,600 chars), has seven explicit canonical units and systematic formation/use sections. The legacy file has a separate exercises section, so inspect whether any unique exercise material merits migration before final redirect. | Likely redirect; first compare and migrate any unique exercises/examples. |
| `clothes-definite-contrast.md` (1,358 chars) | `body-parts-definite-contrast.md` (FR-726); `possessive-determiners.md` (FR-099) | The legacy page is not a generic article stub: it explains possessive vs definite determiner with clothing and body-part examples. The canonical FR-726 page currently focuses on body parts; the clothing-specific contrast is not visibly represented in its short body. | Merge the clothing examples and explanation into FR-726 (or an explicitly linked contrast subsection), then keep a redirect/alias if supported. Do not discard it as a duplicate without migration. |

### Confirmed implications

- Four files are explicit legacy compatibility pages with current canonical destinations. They should not be counted as four additional grammar topics.
- The clothing page is a content migration item, not merely a stale URL. Its distinct clothing examples should be preserved in the FR-726 canonical owner before it is retired.
- Redirect behavior is still unverified. The repository's route generation and Astro content collection must be checked before deleting or renaming any of these files.
- The canonical target articles remain `status: review`; a deprecated legacy page does not justify upgrading the target's evidence/review status.


## Route-generation verification — deprecated pages are currently live routes

A source-level route audit was completed after inspecting the five deprecated pages:

- `src/pages/fr/[category]/[topic].astro` calls `getCollection('fr')` and returns a static route for **every** collection entry, with no filter on `status`.
- `src/content.config.ts` accepts `status: deprecated` as a valid value, but status is editorial metadata; it does not alter route generation.
- `astro.config.mjs` has no configured redirects.

Therefore, the five deprecated Markdown files are **not automatically redirects**. They are still emitted as ordinary pages by the current dynamic route. The same route logic also emits the 49 review/orphan pages even though they are absent from the canonical topic matrix.

This confirms a real route/coverage discrepancy:
- the forward canonical matrix excludes these pages;
- the content collection and static route include them;
- the deprecated label does not prevent users from reaching them as live URLs.

### Consequence and safe next step

Do not delete or merely filter the deprecated entries yet: that would turn their existing URLs into 404s unless redirects are configured. The safe implementation sequence is:
1. finish content migration for any unique material (especially the clothing contrast and any unique present-tense exercises);
2. explicitly define old-route → canonical-route redirects for deprecated pages;
3. ensure the dynamic route excludes deprecated entries only after the redirects are in place;
4. add a route-level regression test that checks both the old URL redirect and the canonical destination;
5. run the full build and inspect the generated redirect HTML under the repository's GitHub Pages base path.

Astro's documented static-site redirect behavior uses generated HTML/meta refresh when no adapter is present; verify that output under the project's GitHub Pages deployment path rather than assuming server-side HTTP 301 behaviour. See https://v5.docs.astro.build/en/guides/routing/#redirects.

No route or article code has been changed in this audit pass.


## Content-level comparison: direct/indirect speech and quotation cluster

A second content pass compared the orphan/review pages with the current canonical reported-speech and punctuation owners. This pass also checked the canonical matrix against legacy in-text FR identifiers.

| Source page | Content observed | Canonical owner candidates | Disposition |
|---|---|---|---|
| `direct-speech.md` (2,854 chars; review; no canonical IDs) | Direct quotation as a separate utterance, preservation of person/deictic centre, relation between quoted speech and reporting frame, common errors and transformation algorithm. | `direct-indirect-speech-punctuation.md` (FR-057) for graphic boundaries; `reported-narrative.md` (FR-611) for direct/indirect discourse distinction and discourse centre. | Split by function. The direct-speech page has grammatical/deictic explanation beyond punctuation; migrate those sections to the reported-speech owner while keeping quotation marks, dashes and typography under FR-057/FR-620. |
| `indirect-speech.md` (13,836 chars; review; no canonical IDs) | Broad tutorial with reported assertions, indirect questions, tense sequence, pronoun shift, temporal/spatial markers, modality and directives; legacy headings label units FR-485–494. | `reported-narrative.md` (FR-611), `reported-speech-sequence-of-tenses.md` (FR-614), `reported-speech-pronoun-shift.md` (FR-615), `reported-speech-time-markers.md` (FR-616), `reported-speech-place-markers.md` (FR-617), `reported-speech-conditionnel.md` (FR-618), `reported-speech-modality.md` (FR-619); other speech-act/question owners where appropriate. | This is a useful legacy synthesis, but it overlaps the canonical cluster and must be distributed by concept. Its FR-485–494 labels are stale and must not be used to assign current taxonomy IDs. |
| `quotation.md` (2,857 chars; review; no canonical IDs) | Direct vs integrated quotation, source attribution, nested quotation and relation to indirect speech. | `quotation-punctuation.md` (FR-620); `direct-indirect-speech-punctuation.md` (FR-057); `reported-narrative.md` (FR-611). | Preserve grammatical integration/source-attribution material under the reported-speech/quotation explanation; move typographic rules to FR-620 and direct-vs-indirect punctuation contrasts to FR-057. |
| `quoting.md` (1,918 chars; review; no canonical IDs) | Full vs integrated quotation, adaptation of form and Ukrainian contrast. | Same FR-620 / FR-057 / FR-611 owners. | Strong overlap with `quotation.md`; compare individual examples and unique Ukrainian contrast before consolidation. |
| `direct-indirect-speech-punctuation.md` (2,054 chars; FR-057) | Punctuation differences between direct and indirect speech, quotation marks, dash/colon boundaries, Ukrainian contrast and mini-test. | FR-057. | Canonical owner exists and should retain punctuation-specific material; do not absorb the whole grammar of reported speech here. |
| `quotation-punctuation.md` (2,879 chars; FR-620) | Colon, quotation marks, authorial speech after quotation, question/exclamation punctuation, nested quotes and spacing. | FR-620. | Canonical owner exists for typographic conventions; keep it distinct from the syntax/semantics of reported speech. |

### Taxonomy collision discovered in the legacy indirect-speech page

The legacy `indirect-speech.md` headings use identifiers FR-485 through FR-494 for direct/indirect speech, reported assertions, indirect questions, sequence of tenses, pronoun shift and related material. The current canonical matrix assigns those same identifiers to different subordinate-clause topics:

- FR-485 → comparison clauses;
- FR-486 → manner clauses;
- FR-487 → restriction clauses;
- FR-488 → quantity/measure clauses;
- FR-489 → tense selection in subordinate clauses;
- FR-490–494 → mood/temporal agreement and relative-clause topics.

Therefore the FR labels embedded in `indirect-speech.md` are **stale identifiers, not canonical ownership evidence**. The file has `canonical_ids: []`; do not bulk-import its in-text IDs into frontmatter or the matrix.

A related stale-reference warning appears in `reported-narrative.md`: its body mentions FR-609 alongside the current reported-speech IDs, while the canonical matrix maps FR-609 to number/quantifier agreement. Its frontmatter correctly declares only FR-611. The in-text FR-609 mention must be checked and corrected or removed during migration; it must not be treated as a reported-speech unit.

### Content-migration implications

1. Keep FR-057 (direct/indirect speech punctuation) and FR-620 (quotation punctuation) as distinct typographic owners.
2. Use FR-611 as the broad reported-discourse owner, with FR-614–619 retaining their focused tense, pronoun, time, place, conditionnel and modality subtopics.
3. Migrate indirect questions, reported directives and any unique discourse examples to the appropriate canonical question/speech-act owners; do not force them into FR-611 if the taxonomy has a more specific unit.
4. Compare and preserve unique examples, source claims and Ukrainian contrasts from the four legacy pages before any retirement.
5. Rebuild and validate the matrix after migration; never use stale in-text FR labels as a substitute for canonical taxonomy lookup.

**No content, frontmatter, route or redirect code was changed in this comparison.** The overlap is confirmed at the concept level; migration and route retirement remain separate, pending implementation tasks.


## 11. Additional reverse-content audit — questions, y/en and word order

The following legacy/review articles were read at body level and compared with the current canonical matrix. They have no canonical IDs in frontmatter and must not be treated as canonical coverage merely because they are live files.

| Legacy/review article | Observed body content | Canonical owners / disposition | Migration rule |
|---|---|---|---|
| `questions.md` | review (retained as hub) | FR-424–438 | Retain the overview as a navigational entry point for the 15 focused question owners. Added direct links and synchronized its related metadata; do not redirect a broad index to one narrow question type. |
| `y-en.md` | deprecated | `y-en-cod-coi.md` (FR-177); `y-en-infinitive.md` (FR-178); `y-en-spoken.md` (FR-179); `y-en-contrast.md` (FR-703) | Split COD/COI and person-vs-thing diagnostics into FR-177, two-verb placement into FR-178, spoken rhythm into FR-179 and Ukrainian non-equivalence into FR-703. The general legacy route points to FR-177, which cross-links the specialist owners. |
| `word-order.md` | deprecated | `basic-word-order.md` (FR-441) | Distributed its unique clitic, adverb, circumstantial, predicative and information-structural contrasts to FR-444, FR-446–448, FR-717 and FR-627; legacy route points to FR-441. |

### Cross-cluster findings

1. These three legacy articles contain real teaching content, not empty stubs. Their lack of canonical IDs means reverse mapping and content migration are required; it does not mean the material should be deleted.
2. The questions article is especially broad and its internal FR-424–438 headings align with the canonical question cluster, but all destination IDs must be checked against the matrix rather than copied from body labels.
3. The y/en article's strongest unique pedagogical value is its unified contrast among spatial reference, prepositional complements, quantity retention, partitive uses and clitic position. Canonical decomposition must preserve those distinctions rather than split examples into isolated pages without context.
4. The word-order article overlaps with several separate canonical owners. Its treatment of information structure belongs with FR-717/FR-700, while ordinary clitic placement belongs with FR-446 and the pronoun-order family; neither should be confused with neutral SVO.
5. No article, frontmatter, route, redirect or taxonomy file was changed in this comparison. Migration and route retirement remain separate implementation steps.


## 12. Destination-page comparison — question, y/en and word-order clusters

This pass inspected the actual canonical destination files, not only the legacy overview and matrix. All observations refer to the audit branch at the time of inspection.

### Questions: FR-424–438

The legacy questions.md has canonical_ids: [] and status: review. It is a substantial synthesis rather than an empty duplicate. Its internal headings cover the three main question strategies, t euphonique, interrogative forms, indirect questions, spoken questions and rhetorical questions.

The sampled canonical destinations FR-424–438 exist and carry their respective single canonical IDs in frontmatter. The inspected FR-424–FR-438 files also remain status: review; their frontmatter identifies contemporary grammar sources and generally sets contrastive_uk: high. The destination cluster is therefore structurally decomposed, but not yet editorially closed.

**Migration boundary:** retain the overview's comparison of intonation / est-ce que / inversion, the register and channel distinctions, a decision procedure for selecting a question strategy, and any examples or caveats that are absent from the smaller destination pages. Distribute each form-specific explanation to its canonical owner. The question-word pages also contain indirect-question material (for example quand and où); preserve those links and avoid duplicating the full FR-436 account.

### Y/en: FR-176–179 and FR-703

The legacy y-en.md has no canonical IDs and remains status: review. Its body provides a useful integrated map of spatial y, à + NP, de + NP, quantity retention, partitive substitution, clitic position and COD/COI distinctions.

The canonical files FR-176–179 exist:
- FR-176 y-en-combination.md;
- FR-177 y-en-cod-coi.md;
- FR-178 y-en-infinitive.md;
- FR-179 y-en-spoken.md.

FR-703 y-en-contrast.md is the dedicated high-depth Ukrainian-contrast owner. A metadata/content inconsistency was found in all four focused pages FR-176–179: their frontmatter says contrastive_uk: none, while their article bodies include sections explicitly labelled for Ukrainian contrast. This should be reconciled during migration/review; do not erase useful Ukrainian explanations merely to make metadata agree.

The older overview's warning that à = y and de = en are not mechanical substitution rules is pedagogically important. Preserve it in the integrated overview or FR-703, and keep the focused pages responsible for combination order, COD/COI diagnostics, infinitive placement and spoken usage respectively. Do not let the dedicated contrastive page become an excuse to remove locally necessary Ukrainian explanations from a focused article.

### Word order: correction to the previous candidate map

The legacy word-order.md has no canonical IDs and remains status: review. It contains a real synthesis of neutral SVO, COI, clitic placement, negation, adverbs, circumstantial position, questions, infinitive chains, focus and dislocation, plus Ukrainian word-order contrast.

The canonical matrix rows were re-read directly. The correct FR-441–450 destinations are:
- FR-441 basic-word-order.md;
- FR-442 svo-word-order.md;
- FR-443 subject-predicate.md;
- **FR-444 nominal-predicate.md;**
- FR-445 cod-coi-cc-position.md;
- FR-446 object-pronoun-position.md;
- FR-447 adverb-position.md;
- FR-448 circumstantial-position.md;
- FR-449 noun-group-expansion.md;
- FR-450 verb-group-expansion.md.

The previous candidate list omitted FR-444. The correct owner is nominal-predicate.md, whose frontmatter declares FR-444 and whose body distinguishes the subject attribute from COD, including agreement and copular/quasi-copular constructions. Do not substitute subject-predicate-object.md: that file declares FR-009 in its frontmatter and belongs to a different canonical unit.

The contrastive owner FR-700 word-order-contrast.md exists and directly addresses the difference between French linear syntax and Ukrainian case-marked information ordering; FR-717 remains the information-structure owner. The canonical FR-441–450 pages sampled in this pass are all status: review, not fully reviewed closure.

**Migration boundary:** preserve the integrated diagnostic sequence from the legacy article and route each explanation to the right canonical owner. In particular, distinguish (a) neutral SVO, (b) subject/predicate and nominal predicate, (c) grammatical complement vs adjunct, (d) clitic placement, (e) adverb/circumstantial position, (f) phrase expansion and (g) marked information structure. Do not classify all fronting as the same syntactic operation.

### Updated disposition

1. These comparisons confirm that canonical destination files exist, but their review status means the matrix is not a content-quality certificate.
2. The question overview's unique value is comparative/pedagogical; its content should be distributed without losing the overview-level decision logic.
3. The y/en focused pages have a genuine contrastive_uk metadata mismatch with their body sections; FR-703 is the dedicated contrastive synthesis, not a reason to discard local contrast.
4. The previous word-order mapping must include FR-444 → nominal-predicate.md; subject-predicate-object.md is FR-009 and must not be misassigned.
5. No article, frontmatter, route, redirect or taxonomy file was changed. These findings define a migration/review backlog only.


## 13. Content-level comparison — subordination, relatives and pronunciation

This pass compared four substantial legacy/review articles and four pronunciation/orthography articles with their current canonical destinations. The files remain outside the forward matrix because their frontmatter has `canonical_ids: []`; several have valuable synthesis and exercises that are not reproduced in the shorter canonical owners.

### Complex-sentence and subordination cluster

| Legacy/review source | Content observed | Canonical destinations | Disposition |
|---|---|---|---|
| `complex-sentences.md` (4,850 chars; review; no canonical IDs) | Integrated overview of coordination/subordination, complement and relative clauses, temporal/conditional/causal/purpose/concessive clauses, clause order, tense/mood agreement, punctuation, Ukrainian contrast, a practical analysis algorithm and common errors. | `coordination.md` (FR-463–474); `subordinate-after-verb.md` (FR-475), `subordinate-after-adjective.md` (FR-476), `subordinate-after-noun.md` (FR-477); clause-type owners FR-478–494; `complex-sentence-punctuation.md` (FR-056). | Preserve as a compact overview only if it adds navigation and a useful decision procedure. Distribute form-specific rules to the canonical owners. Its main value is synthesis and the learner-facing algorithm, not a new canonical grammar unit. |
| `subordination.md` (19,131 chars; review; no canonical IDs) | Long tutorial with clause taxonomy, que ambiguity, relative clauses, si conditions, cause/result/purpose/opposition/concession/time, mood selection, comparison tables, Ukrainian contrast, stepwise analysis algorithm, minimal pairs and exercises with answers. | FR-475–477 are subordinate-after-verb/adjective/noun; FR-478 cause; FR-479 consequence; FR-480 purpose; FR-481 condition; FR-482 temporal clauses; FR-483 opposition; FR-484 concession; FR-485–488 comparison/manner/restriction/quantity; FR-489 tense selection; FR-490 mood selection; FR-491 temporal agreement; FR-492–494 relative-clause structure/types. | Decompose by actual grammatical function, but preserve the overview, the eight-step analysis algorithm, minimal pairs and exercises somewhere in the canonical cluster. The current short destination pages do not, by themselves, demonstrate that this pedagogical synthesis has been retained. |
| `relative-clauses.md` (19,280 chars; review; no canonical IDs) | Broad relative-clause tutorial: antecedent vs referent, restrictive/non-restrictive relatives, qui/que/dont/où/ce qui/ce que/ce dont, prepositional relatives, multiple antecedents, agreement cues, ambiguity, punctuation, Ukrainian contrast, production/analysis algorithms and exercises. Body headings FR-505/506 align by topic with those two current units, but frontmatter declares no IDs. | FR-492 `relative-clause-structure.md`; FR-493 `defining-relatives.md`; FR-494 `nonrestrictive-relatives.md`; FR-495–504 relative pronoun and construction owners; FR-505 `relative-antecedent.md`; FR-506 `multiple-antecedents-relative.md`. | Split by unit while preserving the integrated antecedent/referent diagnostics, ambiguity tests, punctuation examples, Ukrainian contrast and both algorithms. The body labels FR-505/506 are topic-consistent, but must still be checked against the matrix; they do not establish frontmatter ownership. |
| `temporal-conjunctions.md` (7,038 chars; review; no canonical IDs) | Connector-focused inventory of quand/lorsque, dès que/aussitôt que, pendant que, avant que, après que and depuis que; future context and futur antérieur; simultaneity, succession, anteriority and duration; contrast with conditional/interrogative si; Ukrainian contrast and mini-test. | FR-482 `time-clauses.md`; FR-489 `tense-selection-subordinate.md`; relevant tense pages and `si-clauses.md`. | Preserve the connector-by-connector contrasts, the time-relation map and the si diagnostics. FR-482 is the structural clause owner; it should not be assumed to contain every connector nuance or all the tense-perspective teaching in this legacy page. |

### Critical stale-ID collision in `subordination.md`

The legacy article labels its own headings FR-475–FR-484, but those labels do **not** match the current canonical matrix. Examples of the collision:

- legacy FR-475 = “what subordination is”; canonical FR-475 = subordinate after a verb;
- legacy FR-476 = “main types of subordinate clauses”; canonical FR-476 = subordinate after an adjective;
- legacy FR-477 = relative clauses; canonical FR-477 = subordinate after a noun;
- legacy FR-478 = conditional clauses; canonical FR-478 = cause;
- legacy FR-479 = cause; canonical FR-479 = consequence;
- legacy FR-480 = consequence; canonical FR-480 = purpose;
- legacy FR-481 = purpose; canonical FR-481 = condition;
- legacy FR-482 = opposition; canonical FR-482 = temporal clauses;
- legacy FR-483 = concession; canonical FR-483 = opposition;
- legacy FR-484 = condition/time; canonical FR-484 = concession.

These are stale in-body labels, not harmless alternative names. The source has `canonical_ids: []`; none of these identifiers may be copied into its frontmatter or used as mapping evidence. Reassign by concept using the live matrix, and remove/correct stale labels only as part of an explicitly reviewed migration. This is a second confirmed stale-ID collision in the reverse audit, alongside the earlier FR-485–494 collision in `indirect-speech.md`.

### Relative-clause destination check

The current destinations FR-492–494 and FR-505–506 exist and are all still `status: review`. The focused pages are much shorter than the 19,280-character legacy synthesis. They divide the taxonomy correctly into structure, defining/non-restrictive interpretation, antecedent/reference and multiple antecedents, but the legacy page also covers relative pronouns, prepositional government, punctuation, ambiguity diagnostics, Ukrainian contrast and exercises. These topics have separate canonical owners FR-495–504 and must be checked during migration; do not merge the entire legacy article into FR-492 or assume its material is redundant.

The canonical FR-503 page (`relative-subjunctive.md`) separately covers indicative/subjunctive selection in relatives. The legacy overview's brief mention of mood is not a replacement for that focused owner.

### Pronunciation and reading-rule cluster

| Legacy/review source | Content observed | Canonical destinations | Disposition |
|---|---|---|---|
| `reading-rules.md` (5,508 chars; review; no canonical IDs) | Integrated introduction to grapheme/phoneme, vowel and nasal-vowel spellings, semivowels, /ʁ/, syllable structure, schwa, final vowels/consonants, homophones/morphology, liaison, loanwords, Ukrainian contrast and a reading algorithm. | FR-018 `grapheme-phoneme.md`; FR-019 `vowels-consonants.md`; FR-027 `schwa.md`; FR-028 `final-silent-vowels.md`; FR-029 `final-silent-consonants.md`; FR-030 `liaison.md`; FR-031 `enchainement.md`; FR-032 `elision.md`. | Treat as a cross-topic reading/pronunciation overview, not as a duplicate of one canonical article. Preserve the integrated decoding algorithm and loanword caveats; distribute each phonological phenomenon to its specific owner. |
| `schwa-e-caduc.md` (1,829 chars; review; no canonical IDs) | Short explanation of [ə], variable realization/deletion, fast speech, distinction from every unstressed written e, Ukrainian contrast, and a short link to rhythm. | FR-027 `schwa.md`. | Strong overlap confirmed. The canonical article already explains positional variability, deletion, spelling and syllabic consequences. Compare the unique rhythm/register note and examples before consolidation; do not retain two parallel general definitions. |
| `silent-final-consonants.md` (2,203 chars; review; no canonical IDs) | Silent-final consonant patterns, morphology retained in spelling, liaison, mnemonic caveat, Ukrainian contrast and practical algorithm. | FR-029 `final-silent-consonants.md`; FR-030 `liaison.md`; FR-031 `enchainement.md`. | Strong overlap confirmed. The canonical FR-029 article already covers typical silent endings, exceptions, grammatical information and liaison. Preserve any unique examples, mnemonic limitations and contrastive diagnostics; route liaison/enchaînement explanations to their own owners. |
| `silent-final-vowels.md` (2,760 chars; review; no canonical IDs) | Final e and other silent vowels, orthographic/morphological information, liaison, loanwords, Ukrainian contrast, algorithm and mini-test. | FR-028 `final-silent-vowels.md`; FR-027 `schwa.md`; FR-032 `elision.md`. | Strong overlap confirmed. The canonical FR-028 page already covers final e, morphology and non-universality. Preserve any unique loanword, liaison and test material; keep final silent vowels distinct from schwa and elision. |

### Cross-cluster findings and migration controls

1. The subordination legacy article contains a **confirmed FR-475–484 stale-label collision**. It must be mapped by topic, not by its own in-text numbers.
2. The relative-clause legacy article is a broad synthesis spanning FR-492–506, not a one-to-one duplicate of any single canonical page. FR-505/506 headings are aligned by topic but frontmatter remains empty.
3. The complex-sentence and temporal-conjunction overviews contain algorithms, contrastive explanations and exercises that may not survive a page-by-page split unless explicitly preserved.
4. The reading-rules overview should retain an integrated decoding path even while its individual phenomena are owned by separate canonical pages.
5. All inspected canonical destinations remain `status: review`; their existence is not editorial closure. No article, frontmatter, route, redirect or taxonomy file was changed in this comparison.


## 14. Content-level comparison — infinitives, verbal constructions and verb classes

This pass compared five further review articles with their canonical destinations. The most important correction concerns `verb-groups.md`: its subject is the traditional morphological conjugation groups, not the syntactic verb phrase.

| Legacy/review source | Content observed | Canonical destination candidates | Disposition |
|---|---|---|---|
| `control-infinitive.md` (8,285 chars; review; no canonical IDs) | Extensive explanation of shared vs distinct infinitive subjects, control after desire/attempt/intention predicates, faire/laisser causatives, infinitive after prepositions, infinitive vs finite clause, Ukrainian contrast, common errors, minimal pairs and a practical algorithm. | FR-724 `infinitive-control.md`; FR-511 `infinitive-subordination.md`; FR-722 / FR-535 `causative-faire-infinitive.md`; relevant perception/laisser owners. | FR-724 is the primary owner, but the legacy article is substantially longer than the 3,433-character canonical page. Preserve the control diagnostics, the distinction between control and any arbitrary infinitive, shared/different subject contrasts, minimal pairs and algorithm. Split causative and infinitive-subordination material to their own owners. |
| `faire-infinitive.md` (5,866 chars; review; no canonical IDs) | Dedicated tutorial on causative structure, causer/causee roles, omitted agent, distinction from lexical faire, clitic placement, tense, past-participle agreement, perception and laisser contrasts, Ukrainian comparison, algorithm and test. | FR-722 `causative-faire-infinitive.md`; FR-514 and FR-532–535 are also mapped to this canonical article. | Strong overlap confirmed. The canonical destination is longer (7,419 chars) and includes the broader FR-535 periphrastic-causative system. Still compare unique examples and diagnostics before retirement; preserve any specific agreement, clitic or Ukrainian contrast absent from the canonical version. |
| `movement-verbs-infinitive.md` (4,163 chars; review; no canonical IDs) | Movement predicates followed by infinitive; distinguishes literal movement from constructional meaning; separate sections for aller, venir, other movement verbs, pronouns, Ukrainian contrast and limits of the rule. | `verbal-periphrases.md` (FR-337–340, FR-719); `infinitive-after-verb.md` (FR-508); futur proche owners. | No one-to-one canonical owner identified. Preserve the distinction between literal motion + infinitive, prospective/periphrastic readings and lexical government. Do not automatically fold every movement verb into futur proche or classify it as a verbal periphrasis without checking the construction. |
| `complex-verbal-expressions.md` (8,735 chars; review; no canonical IDs) | Broad map of aller + infinitive, venir de + infinitive, être en train de, modal + infinitive, phase constructions, differences from simple tense, negation/clitic position, time, Ukrainian contrast, classification algorithm and summary table. | FR-719 `verbal-periphrases.md`; FR-337–340 periphrasis family; modal and infinitive owners. | The canonical FR-719 page is shorter (4,613 chars) and covers the core periphrasis families, but the legacy page includes a wider phase/aspect and diagnostic synthesis. Compare every construction and preserve unique examples, the distinction from idioms/simple tenses, negation/clitic placement and the recognition algorithm. |
| `verb-groups.md` (3,643 chars; review; no canonical IDs) | Traditional French I/II/III conjugation groups; regular -er and selected -ir patterns, heterogeneous III group, why “III group = irregular” is imprecise, être/avoir/aller/faire, and the distinction between morphology, transitivity, government and auxiliary selection; Ukrainian contrast and diagnostic procedure. | FR-291 `verb-types.md` is the correct canonical owner for morphological verb groups. FR-313 `irregular-verbs.md` and FR-314 `verb-patterns-ir-oir-re.md` provide deeper model families. | Correct the previous candidate mapping. FR-007 `verb-phrase.md` and FR-450 `verb-group-expansion.md` concern the syntactic groupe verbal, not conjugation classes. The current FR-291 owner is only 1,426 characters and provides a very concise three-group outline; the orphan contains valuable explanatory depth and should be compared/migrated into FR-291 rather than mapped to FR-007/450. |

### Correction — conjugation groups are not the syntactic verb phrase

The earlier file-by-file register suggested `verb-groups.md` → `verb-phrase.md` (FR-007) and `verb-group-expansion.md` (FR-450). This is a category error:

- `verb-groups.md` explains the traditional morphological conjugation groups I, II and III.
- `verb-types.md` declares FR-291 and explicitly contains a section “Морфологічні групи”; it is the correct canonical owner.
- `verb-phrase.md` declares FR-007 and explains the syntactic groupe verbal: verb nucleus, auxiliaries, modal elements, complements, negation and pronouns.
- `verb-group-expansion.md` declares FR-450 and explains syntactic expansion of the verb phrase through complements and modifiers.

The concepts are related by terminology but not interchangeable. The FR-291 page is a genuine owner, though much shorter than the orphan. The orphan's deeper distinctions and examples should be retained in FR-291 if migration proceeds. Do not assign FR-007 or FR-450 to the orphan's conjugation-group content.

### Updated migration findings

1. The infinitive-control orphan contains useful synthesis beyond the focused FR-724 article; compare at example/claim level before retirement.
2. The faire-infinitive destination appears structurally richer than the orphan, but exact unique examples and agreement/clitic claims still need reconciliation.
3. Movement verbs + infinitive should not be treated as automatically equivalent to futur proche or to all verbal periphrases.
4. The broad complex-verbal-expressions page has overview and diagnostic value beyond the current FR-719 summary; preserve phase/aspect distinctions and the algorithm.
5. The verb-groups candidate mapping is corrected to FR-291. FR-007 and FR-450 are syntactic phrase topics and must not be used as conjugation-group owners.
6. All inspected canonical destinations remain `status: review`. No article, frontmatter, route, redirect or taxonomy file was changed in this comparison.


## 15. Content-level comparison — pronoun systems and infinitival clitics

This pass compared four orphan/review articles with the canonical personal, demonstrative, indefinite and object-pronoun owners. All four legacy files have `canonical_ids: []`; their content spans several canonical units and should not be mapped one-to-one.

| Legacy/review source | Content observed | Canonical destinations | Disposition |
|---|---|---|---|
| `pronouns-demonstrative.md` (6,115 chars; review; no canonical IDs) | Integrated overview of ce/cet/cette/ces as determiners; celui/celle/ceux/celles as pronouns; -ci/-là; ce/ça/ceci/cela; ce qui/ce que/ce dont; contrast with celui qui/que; Ukrainian contrast, common errors, algorithm and self-test. | FR-098 `demonstrative-determiners.md`; FR-180–184 demonstrative system and pronoun owners, including FR-182 `demonstrative-pronouns.md`; FR-185 `ceci-cela-ca-pronouns.md`; relevant relative-pronoun owners for ce qui/ce que/ce dont. | Split by syntactic function while preserving the high-value contrast between determiner and pronoun, the -ci/-là system, neutral demonstratives and relative forms. The canonical destinations are shorter than the 6,115-character legacy overview; the old algorithm, minimal contrasts and self-test need explicit preservation. |
| `pronouns-indefinite.md` (4,906 chars; review; no canonical IDs) | Broad inventory of quelqu’un, personne, quelque chose, rien, chacun, aucun, plusieurs, certains, tout/tous/toutes; affirmative/negative distribution; pronoun vs determiner; Ukrainian contrast, examples, common errors and practical test. | FR-188 `indefinite-pronouns.md`; FR-189–196 focused owners including FR-192 `aucun-aucune-pronoun.md`, FR-193 `tout-tous-toutes-pronouns.md`, FR-194/531 `on-indefinite-subject.md`, FR-196 `rien-personne-subject.md`; FR-197 `pronoun-vs-determiner-indefinite.md`; FR-101–109 indefinite determiner owners. | Treat as a synthesis across the indefinite-pronoun and indefinite-determiner families, not as a duplicate of FR-188 alone. Preserve the inventory map and pronoun/determiner diagnostics, then distribute examples and exceptions to the focused owners. Ensure personne/rien/aucun/tout retain both their pronominal and determiner/negative uses where relevant. |
| `pronouns-infinitive.md` (10,231 chars; review; no canonical IDs) | Detailed two-verb clitic guide: aller + infinitive; vouloir/pouvoir/devoir; two verbs with different complements; multiple clitics; whether a clitic belongs to the finite verb or infinitive; faire/laisser; perception verbs; negation; pronominal verbs; stepwise placement algorithm, Ukrainian contrast and exercises. | FR-154–163 `pronoun-order.md`; FR-150 `pronouns-cod.md`; FR-151–153 `pronouns-coi.md`; FR-446 `object-pronoun-position.md`; FR-512 `infinitive-shared-subject.md`; FR-513 `infinitive-different-subjects.md`; causative and perception owners `causative-faire-infinitive.md` and `perception-verbs-infinitive.md`. | Split by the clitic's syntactic host and by the infinitival construction. The canonical FR-154–163 page has a section on two verbs + infinitive, but is much shorter (4,224 chars) than the legacy article. Preserve the five-step algorithm, cases with two complements/two clitics, finite-verb vs infinitive attachment, and examples for faire/laisser/perception. Do not move all content to FR-446: that page is a short general position summary. |
| `pronouns-subject.md` (2,222 chars; review; no canonical IDs) | Compact subject-pronoun tutorial: je/tu/il/elle/on, nous/vous, agreement, on vs nous, tu vs vous, explicit-subject requirement and Ukrainian null-subject contrast. | FR-139–143 and FR-146–149 `pronouns-personal.md`; FR-194/531 `on-indefinite-subject.md`; FR-699 `null-subject-contrast.md`. | The canonical FR-139–149 system page is more comprehensive (5,541 chars) and already has sections on subject pronouns, on/nous, tu/vous, clitics, tonic forms and order. Most content is likely overlap, but preserve any distinct examples/diagnostics and the explicit Ukrainian null-subject explanation in FR-699. Before retirement, update the canonical page's prerequisite reference to the orphan `pronouns-subject` so it no longer depends on a retired source path. |

### Canonical destination checks

- `pronouns-personal.md` is a mapped canonical owner (FR-139–143, FR-146–149), status review. It is not the same file as the orphan `pronouns-subject.md`; the former already integrates subject, clitic and tonic forms.
- `pronoun-order.md` is the mapped FR-154–163 owner and explicitly includes two verbs + infinitive, but its short treatment does not replace the legacy article's detailed placement algorithm.
- `pronouns-cod.md` and `pronouns-coi.md` each include a section on infinitive; they are function-specific owners, not substitutes for the full two-verb/clitic-host analysis.
- `demonstrative-determiners.md` (FR-098), `demonstrative-pronouns.md` (FR-182) and `ceci-cela-ca-pronouns.md` (FR-185) divide the demonstrative family correctly by function, but the legacy overview provides an integrated distinction and cross-page decision path.
- `indefinite-pronouns.md` (FR-188) is a concise overview; the legacy article also covers focused owners FR-192/193/194/196/197 and the interface with indefinite determiners FR-101–109.
- `on-indefinite-subject.md` (FR-194/531) and `null-subject-contrast.md` (FR-699) provide more focused treatment than the short orphan subject-pronoun article.

### Migration risks and controls

1. Do not assign every legacy demonstrative example to FR-182: ce/cet/cette/ces are determiners (FR-098), celui/celle forms are pronouns (FR-182), and ceci/cela/ça have their own FR-185 owner.
2. Do not assign the whole indefinite-pronoun overview to FR-188: its examples cross the focused FR-192/193/194/196/197 units and the FR-101–109 determiner family.
3. Keep clitic attachment to the finite verb distinct from attachment to the infinitive. The learner's decision is based on which predicate licenses the object, not simply on the nearest verb.
4. Preserve the distinction between infinitive subject interpretation (FR-512/513) and pronoun placement within the two-verb group (FR-154–163 and COD/COI owners).
5. All inspected canonical destinations remain `status: review`. The legacy pages also remain review and have no canonical IDs. No article, frontmatter, route, redirect or taxonomy file was changed in this comparison.


## 14. Content-level comparison — infinitive control, perception and verbal periphrases

This pass examined five additional review-status files and their canonical destinations. All five source files have `canonical_ids: []`; none should be attached to a canonical ID based on its filename or legacy headings alone.

### Source-to-destination comparison

| Review source | Source content | Canonical destination(s) | Assessment |
|---|---|---|---|
| `complex-verbal-expressions.md` (8,735 chars; review) | A broad map of periphrases and complex verbal constructions: aller + infinitif, venir de + infinitif, être en train de + infinitif, modal and phase constructions, differences from simple tense forms, negation and pronoun placement, tense/aspect, Ukrainian contrast, diagnostic algorithm and summary map. | `verbal-periphrases.md` (FR-719, FR-337–340); `futur-proche.md` (FR-361–362); `infinitive-after-verb.md` (FR-508); `pronouns-infinitive.md`. | The canonical periphrasis page covers the central aller/venir de/être en train de and modal families, but the legacy article provides a wider synthesis, algorithm and fuller contrastive explanations. Preserve that synthesis and any phase/aspect distinctions not present in the canonical owners; distribute construction-specific rules to their owners. |
| `control-infinitive.md` (8,285 chars; review) | Detailed learner-facing account of shared vs separate infinitive subjects, subject reference, control after desire/attempt/intention predicates, faire and laisser, infinitive after prepositions, infinitive vs finite clause, Ukrainian contrast, an eight-step diagnostic algorithm, minimal pairs and common errors. | `infinitive-control.md` (FR-724); `infinitive-subordination.md` (FR-511); `causative-faire-infinitive.md` (FR-722 and related IDs); `perception-infinitive-complement.md` (FR-721); `laisser-infinitive.md`. | Strong thematic overlap, but the legacy article is substantially longer than the canonical FR-724 page and includes a practical algorithm and minimal pairs. Preserve those learner operations and examples. Move causative/perception details to their focused owners rather than overloading FR-724. |
| `movement-verbs-infinitive.md` (4,163 chars; review) | Distinguishes literal movement + infinitive from constructional/future readings; covers aller, venir and other movement verbs, pronoun placement, temporal interpretation, Ukrainian contrast and a practical diagnostic. | `verbal-periphrases.md` (FR-719); `futur-proche.md` (FR-361–362); `infinitive-after-verb.md` (FR-508); `pronouns-infinitive.md`. | The canonical pages cover futur proche, core periphrases, verb government and clitic placement, but the movement-vs-construction diagnostic is a distinct semantic distinction. Preserve movement verbs beyond aller and the context-based tests; do not classify every movement verb + infinitive as futur proche. |
| `perception-infinitive.md` (6,081 chars; review) | Full perception-construction tutorial: participant roles, who performs the infinitive event, contrast with que + finite clause, auditory perception, word order, negation/tense, clitics, past-participle agreement, Ukrainian contrast, analysis algorithm and test. | `perception-infinitive-complement.md` (FR-721); `infinitive-control.md` (FR-724); `causative-faire-infinitive.md` (FR-722); `pronouns-infinitive.md`; `participle-infinitive-agreement.md`. | The canonical FR-721 page is only about 1,405 characters and has a single main heading. It is not yet evidence that the legacy tutorial's participant diagnostics, agreement, clitic and production content have been retained. High-priority migration candidate. |
| `perception-verbs-infinitive.md` (3,884 chars; review) | A second perception-verb tutorial with expressed infinitive agent, infinitive vs que-clause, temporal interpretation, pronoun placement, Ukrainian contrast and agreement warning. | Same destinations as `perception-infinitive.md`, especially FR-721, FR-724, FR-722 and the dedicated pronoun/agreement pages. | Strong overlap with the previous source, but the expressed-agent and temporal sections need a line-by-line comparison before deduplication. Consolidate both legacy pages into one coherent FR-721 owner and preserve distinct examples/diagnostics only once. |

### Destination depth and migration priority

The canonical FR-721 destination (`perception-infinitive-complement.md`) is markedly shorter than either legacy perception article. Its current body is a short orientation rather than a full construction treatment. The dedicated FR-724 control page and FR-722 causative page cover adjacent structures, but they do not automatically replace the specific perception-verb system. This cluster should be migrated before either legacy perception page is retired.

The legacy `control-infinitive.md` likewise contains an eight-step decision procedure and minimal pairs not established as present in the shorter FR-724 destination. The canonical FR-511 infinitive-subordination page supplies important clause-level coverage, while FR-724 owns control and subject reference. The best destination is therefore a coordinated split with explicit cross-links, not a wholesale copy into one page.

The periphrasis cluster has more substantial canonical coverage already: FR-719 is a high-depth synthesis, while FR-361–362 owns futur proche. Still, the 8,735-character legacy overview contains a more explicit diagnostic map and a wider phase/aspect comparison. Retain only what adds a distinct teaching function after claim-level comparison; avoid maintaining two parallel general overviews.

### Recommended migration order

1. **Perception cluster:** compare the two legacy perception pages line by line, consolidate unique claims/examples into FR-721 and link to FR-724/FR-722/FR-713 where needed.
2. **Control cluster:** preserve the diagnostic algorithm and minimal pairs in FR-724; distribute subordinate-clause, causative and perception specifics to FR-511/FR-722/FR-721.
3. **Movement verbs:** preserve the literal-motion vs constructional reading diagnostics in FR-508/FR-719, with links to FR-361–362 for futur proche.
4. **General periphrases:** compare the legacy summary map and aspect/phase examples against FR-719, then keep one canonical synthesis.

No article body, frontmatter, canonical ID, route or redirect was changed. These are content-disposition findings only; migration and retirement remain separate implementation work.


## 16. Destination-level comparison — reading rules, schwa and final letters

This pass compared four unmapped review-status source files with their canonical destinations. The sources all have empty canonical-ID arrays; their in-body references and headings are not ownership declarations.

### Source-to-destination comparison

| Review source | Unique teaching content observed | Canonical destination(s) | Disposition |
|---|---|---|---|
| reading-rules.md | Integrated decoding overview: grapheme vs phoneme, vowel and consonant graphemes, nasal vowels, semivowels, French /ʁ/, syllable, schwa, final letters, morphological homophones, liaison, loanwords, Ukrainian contrast and a seven-step reading algorithm. | grapheme-phoneme.md (FR-018); vowels-consonants.md (FR-019); schwa.md (FR-027); final-silent-vowels.md (FR-028); final-silent-consonants.md (FR-029); liaison.md (FR-030); enchainement.md (FR-031); elision.md (FR-032); relevant orthography/morphology owners. | Keep a concise cross-topic reading guide as a non-canonical support/overview page if it provides the integrated decoding algorithm. Distribute phenomenon-specific rules and examples to canonical owners; do not assign all IDs to the overview or delete it as a duplicate. |
| schwa-e-caduc.md | Short explanation of variable realization, deletion in rapid speech, distinction from any orthographic e, rhythm and Ukrainian contrast; includes a brief listening activity. | schwa.md (FR-027). | Strong overlap. The canonical page already explains variability, context, deletion, syllable count and final-e distinction. Preserve any useful listening task or wording that adds an independent learner operation, then retire/redirect only after route verification. |
| silent-final-consonants.md | Common silent-final patterns, morphological information retained in spelling, liaison, the CaReFuL mnemonic caveat, Ukrainian contrast and a practical algorithm. | final-silent-consonants.md (FR-029); liaison.md (FR-030); enchainement.md (FR-031). | The canonical FR-029 page covers the core rule, liaison and morphology, but the source's explicit mnemonic warning and compact diagnostic algorithm should be checked for migration. Keep liaison/enchaînement mechanics in their dedicated owners. |
| silent-final-vowels.md | Final -e, orthography/morphology, interaction with liaison, loanword caution, Ukrainian contrast, a five-step algorithm and a mini-test. | final-silent-vowels.md (FR-028); schwa.md (FR-027); liaison.md (FR-030); elision.md (FR-032). | The canonical FR-028 page covers the basic final-e and morphology contrast but is shorter. Preserve the loanword caution and any valid test/diagnostic material; correct the source's broad liaison example so it does not imply that a final vowel itself becomes a liaison consonant. Keep schwa, liaison and élision distinct. |

### Destination-depth findings

- FR-018 and FR-019 are short foundations, not comprehensive inventories of French grapheme–phoneme correspondences or the vowel/consonant system. The legacy reading guide has broader breadth and an integrated decoding procedure, but it is not a substitute for detailed canonical inventories.
- FR-027 is more developed than the orphan schwa overview. The latter's unique value is mainly a compact listening/practice prompt, not a separate grammar topic.
- FR-028 and FR-029 have canonical owners, but their orphan counterparts contain some extra learner-facing heuristics and practice. These should be migrated selectively rather than copied wholesale.
- Liaison (FR-030), enchaînement (FR-031) and élision (FR-032) are separate processes. The reading guide correctly names all three, but its summary must not collapse them into one generic connected-speech rule.
- The four canonical destinations inspected remain status: review. Their IDs establish matrix ownership, not verified linguistic closure.

### Migration and route controls

1. Preserve the reading guide's cross-topic algorithm only if it remains a distinct navigation/decoding task after the canonical articles are strengthened.
2. Move the schwa listening activity, silent-final mnemonic caveat and final-vowel loanword/test material to the most relevant canonical pages after checking exact claims and examples.
3. Correct any misleading liaison example before migration; a final written vowel is not itself a liaison consonant.
4. Do not add canonical IDs to the legacy files merely because they mention the corresponding topics.
5. Before retiring any source file, add and verify an explicit old-route redirect, check generated static routes under the configured base path, and ensure no unique content is lost.

No article body, frontmatter, canonical ID, route, redirect or taxonomy file was changed. This is a content-level disposition update only.


## 17. Content-level comparison — extraction and long-distance dependencies

This pass compared the two unmapped review articles with the canonical FR-735 extraction owner and the separate FR-688 long-distance-dependency owner. Both legacy sources have empty `canonical_ids`; neither is a canonical owner declaration.

| Source / destination | Content observed | Disposition |
|---|---|---|
| `extraction.md` (review; empty canonical IDs) | A broad synthesis across interrogatives, relatives, prepositional relatives, clefts, comparatives and embedded long-distance dependencies. It explicitly separates extraction from inversion and interrogative strategy, warns that not every fronted phrase is extraction, and supplies a multi-step analysis algorithm and Ukrainian contrast. | Strong overlap with FR-735, but preserve the decision diagnostics (extraction vs inversion vs question strategy; extraction vs dislocation/topicalisation) and any unique Ukrainian examples if they are not already present in FR-735. |
| `extraction-long-distance.md` (review; empty canonical IDs) | A short definition and compact examples for questions, relatives and clefts, with a brief Ukrainian contrast. It has no independent taxonomy or substantial diagnostic procedure beyond the broader extraction overview. | Near-duplicate of the extraction synthesis and FR-735. No independent canonical topic is justified by this file alone; retain only unique valid examples/wording after exact comparison. |
| FR-735 `extraction-constructions.md` (review) | The canonical page already gives a structured account of questions, relatives, clefts, focus, valency preservation, embedded dependencies, restrictions and a practical algorithm. It is substantially more developed than the short orphan. | Primary canonical owner for extraction constructions. It is still status: review, so mapping does not certify linguistic closure. |
| FR-688 `long-distance-dependencies.md` (review) | A distinct focused treatment of dependencies across intervening/embedded structures, agreement controllers, relative extraction, antecedent identification and reconstructing the underlying structure. | Keep separate from FR-735. It owns the learner task of tracking long-distance agreement/dependency and resisting nearest-noun errors, not the general taxonomy of extraction constructions. |

### Data-integrity finding — unresolved placeholder tokens

The literal token pattern `§§MDEMPH0§§` (with numbered variants) appears repeatedly in all four inspected bodies, including both canonical destinations. These strings occupy positions where grammatical examples, terms or connective prose should appear. They are not interpretable French examples and must not be copied into any migrated text or treated as evidence that a diagnostic/example is present.

The audit therefore records two distinct issues:
1. **Content disposition:** the short `extraction-long-distance.md` is largely duplicative; `extraction.md` contains useful synthesis/diagnostics that should be compared claim-by-claim with FR-735; FR-688 remains a separate owner.
2. **Source integrity:** all four files contain unresolved placeholder tokens. Before any migration or editorial closure, determine whether the tokens are literal source content or a transformation artifact, restore/verify the underlying examples from authoritative source material, and re-run a rendered-page check. No guesswork replacement is permitted.

### Migration controls

- Do not assign FR-735 or FR-688 to either orphan frontmatter in this audit-only pass.
- Preserve the extraction/inversion/interrogative-strategy distinction and the extraction/dislocation distinction if not already fully present in FR-735.
- Do not merge FR-688 into FR-735: the agreement and nearest-controller diagnostics are a separate learner-facing task.
- Do not retire either orphan until the placeholder issue is resolved, unique examples are reconciled and route/redirect behavior is verified.
- No article body, frontmatter, route, redirect or taxonomy file was changed.


## 18. Content-level comparison — nominal, verbless and elliptical utterances

This pass compared two unmapped review articles with the canonical owners FR-733, FR-734 and FR-458. The source files both have empty `canonical_ids`; their in-body FR references are not ownership declarations.

| Source / destination | Content observed | Disposition |
|---|---|---|
| `nominal-utterances.md` (4,995 chars; review; empty canonical IDs) | Broad synthesis of phrase vs énoncé, nominal utterances, ellipsis, answer fragments, verbless constructions, spoken interaction, context, punctuation/intonation, Ukrainian contrast and a practical classification algorithm. | Its scope crosses FR-733 (phrase/énoncé distinction), FR-734 (nominal/non-verbal/elliptical utterances) and FR-458 (ellipsis). FR-734 is the primary destination for the utterance taxonomy; preserve any distinct classification algorithm and spoken examples after exact claim/example comparison. |
| `verbless-nominal-utterances.md` (1,534 chars; review; empty canonical IDs) | Short summary of nominal and verbless utterances in dialogue, headings, signs and short answers; includes a few examples and Ukrainian contrast. | Strong overlap with `nominal-utterances.md` and FR-734. No separate canonical task is justified by this short duplicate; preserve only unique valid examples if any survive comparison. |
| FR-733 `phrase-enonce.md` (5,341 chars; review) | Defines and distinguishes syntagme, phrase, proposition, énoncé and énonciation; explains that a verbless string may be a complete utterance in context. | Keep as the terminology/structural boundary owner. Do not move the entire nominal-utterance taxonomy here. |
| FR-734 `elliptical-utterances.md` (5,820 chars; review) | Full treatment of non-verbal, nominal and elliptical utterances; distinguishes full sentence from utterance, nominal/verbless types, context recovery, dialogue, register, Ukrainian contrast and an analysis algorithm. | Primary canonical owner for nominal/verbless/elliptical utterances. Compare the source algorithm and unique examples against this page; the destination is already at least as broad in overall structure, but claim-level equivalence is not established. |
| FR-458 `ellipsis.md` (3,385 chars; review) | General ellipsis in dialogue, coordination, recoverability and the distinction between ellipsis and incomplete/error forms. | Keep separate as the general structural omission owner. It is related to but not interchangeable with nominal/verbless utterances, which can be independently licensed without reconstructing an omitted verb. |

### Taxonomy boundary

The source's most useful distinction is that an utterance without a finite verb is not automatically an ellipsis: some nominal/verbless utterances are conventional, contextually complete constructions, while ellipsis requires a recoverable unexpressed component. Keep these categories distinct:
- phrase/énoncé terminology and communicative realization — FR-733;
- nominal, verbless and contextually complete utterances — FR-734;
- recoverable structural omission — FR-458.

Do not force every short reply, headline, sign or exclamation into an ellipsis analysis. Conversely, do not call every omitted argument a standalone nominal utterance.

### Data-integrity finding — placeholder tokens

Literal `§§MDEMPH<number>§§` tokens occur throughout the inspected bodies: `nominal-utterances.md` (50), `verbless-nominal-utterances.md` (6), FR-733 (63), FR-734 (41) and FR-458 (20). They occupy positions where examples, terms or prose should appear. They are not learner-facing French and cannot support content-equivalence claims.

This repeats the source-integrity blocker already recorded for the extraction cluster. Verify whether the markers are literal source content or a transformation artifact, restore/verify intended material from authoritative sources, and run rendered-route checks before any migration or retirement. Do not invent replacement examples.

### Migration controls

- Treat `nominal-utterances.md` as a cross-topic synthesis, not as a duplicate of FR-734 alone.
- Treat `verbless-nominal-utterances.md` as the lower-value duplicate candidate, but do not retire it before placeholder resolution and route verification.
- Keep FR-733 and FR-734 distinct by the terminology-vs-construction boundary; keep FR-458 distinct by the recoverable-omission criterion.
- No article body, frontmatter, canonical ID, route or redirect was changed.


## 19. Content-level comparison — quotation, quoting and speech punctuation

This pass compared two unmapped review articles with canonical FR-620 (quotation punctuation) and FR-057 (direct/indirect speech punctuation). The two source files have empty `canonical_ids`; the body-level references do not establish ownership.

| Source / destination | Content observed | Disposition |
|---|---|---|
| `quotation.md` (2,857 chars; review; empty canonical IDs) | Broader citation tutorial: verbatim vs embedded quotation, source/speaker framing, quotation inside quotation, direct vs indirect transmission, deictic/pronoun/tense changes, Ukrainian contrast and an algorithm. | This is not just a punctuation duplicate. Split its content by function: typographic rules to FR-620; direct/indirect speech punctuation to FR-057; reporting/deixis and grammatical transformation to the relevant reported-speech owners (FR-611/612/614–619 after body-level verification; FR-609 is an unrelated quantifier-agreement topic). Preserve the distinction between literal quotation and syntactically integrated report. |
| `quoting.md` (1,918 chars; review; empty canonical IDs) | Shorter guide to full vs embedded quotation, colon use, preserving wording in verbatim citation, French guillemets and a five-step algorithm. | Strong overlap with `quotation.md` and the typographic/quotation owners. It appears to be a compact duplicate, not an independent canonical topic. Retain only unique editorial-style guidance/examples after exact comparison. |
| FR-620 `quotation-punctuation.md` (2,879 chars; review) | French guillemets, spaces, colon before full quotation, embedded quotation, author comments, dialogue dash, question/exclamation punctuation and typography. | Primary owner for quotation typography and punctuation. It does not alone close the broader syntax/deixis of reported speech. |
| FR-057 `direct-indirect-speech-punctuation.md` (2,054 chars; review) | Clear distinction between direct and indirect speech, guillemets/dash, colon, punctuation boundary, Ukrainian contrast and practical algorithm. | Primary owner for the punctuation contrast between direct and indirect speech. It contains explicit examples and no placeholder tokens in the inspected body. |

### Boundary and migration findings

1. **Quotation as a linguistic operation** is broader than punctuation. Distinguish verbatim citation, embedded/mention quotation, author framing, nested quotation and reported speech.
2. **FR-620** owns typography of quotation; **FR-057** owns direct/indirect speech punctuation. Do not force the whole source into either page.
3. Changes to pronouns, deixis and tense in indirect speech belong with reported-speech owners, not merely quotation punctuation. Their exact destination must be checked before migration.
4. The shorter `quoting.md` largely duplicates the broader `quotation.md`; compare examples before deciding which material to retain.
5. FR-620 and the two orphan sources contain literal `§§MDEMPH<number>§§` tokens (15, 26 and 6 occurrences respectively); FR-057 does not in the inspected body. This extends the previously recorded source-integrity blocker. Do not copy placeholder strings or infer the missing examples.
6. No article body, frontmatter, canonical ID, route or redirect was changed. Migration and retirement remain separate work requiring restored examples and route verification.



## 20. Content-level comparison — direct and indirect speech / reported-speech subcluster

This pass compared the two large unmapped overview pages and six unmapped specialist pages with the canonical reported-speech owners. The canonical destinations are already represented in the matrix; this is a content-disposition and integrity problem, not a request to create a new broad topic or assign IDs by reference.

| Source / destination | Content observed | Disposition |
|---|---|---|
| `indirect-speech.md` (13,836 chars; review; empty canonical IDs) | Composite guide spanning direct speech, indirect speech, declaratives, indirect questions, sequence of tenses, pronouns, temporal/spatial deixis, commands/requests, punctuation, free indirect speech, an algorithm, minimal pairs, exercises and Ukrainian contrasts. It contains section labels FR-485–FR-494, but those IDs map in the canonical matrix to comparison, manner, restriction, quantity, subordinate tense/mood, temporal agreement and relative-clause topics — not reported speech. | Decompose across FR-611–FR-619 and FR-612/FR-613 as appropriate; punctuation belongs to FR-057/FR-620. Do not assign FR-485–FR-494 to this page or treat the in-body labels as valid ownership. Preserve the distinct explanation of *discours indirect libre* and any unique minimal pairs/exercises only after the missing examples are restored and claim-level comparison is complete. |
| `direct-speech.md` (2,854 chars; review; empty canonical IDs) | Explains the speaker's perspective in direct speech, author frame vs quoted utterance, and the distinction between a genuine quoted utterance and quotation marks used for mention/metalinguistic reference. | Not merely a duplicate of punctuation. Compare its perspective and quote-vs-mention diagnostics with FR-057, FR-620 and FR-611; preserve any unique grammatical explanation in the appropriate owner. |
| `conditionnel-reported.md` (2,157 chars; review; empty canonical IDs) | Combines *futur dans le passé*, conditionnel passé and evidential/distance uses. | Split the temporal function into FR-618 and the evidential/distance function into FR-608. Keep the distinction explicit: conditionnel in reported speech is not automatically evidential, and evidential conditionnel is not simply *futur dans le passé*. |
| `modality-reported.md` (2,299 chars; review; empty canonical IDs) | Covers necessity, possibility, desire, doubt/assumption, subjonctif and distance, with emphasis on preserving the source and strength of modality. | Candidate material for FR-619. Compare whether the canonical page adequately distinguishes deontic, epistemic and volitional readings and preserves the original speaker's commitment; do not merge with FR-608's evidential conditionnel. |
| `pronoun-shift-reported.md` (2,239 chars; review; empty canonical IDs) | Covers je/tu/nous/vous, object pronouns, tonic forms and referent-based shifts. | FR-615 is the canonical owner. The canonical page currently foregrounds personal/possessive reference; verify object and tonic-pronoun coverage before disposition. |
| `reported-sequence.md` (2,414 chars; review; empty canonical IDs) | More detailed sequence-of-tenses treatment organised by simultaneity, anteriority, posteriority, absolute vs relative time and why a simple conversion table is insufficient. | FR-614 is the reported-speech owner. Compare the temporal-relation framework with FR-614 and preserve any distinct absolute/relative-time diagnostics. Do not substitute generic FR-600 `sequence-of-tenses.md`: FR-600 concerns tense choice in subordinate clauses more broadly, not specifically reported speech. |
| `spatial-markers-reported.md` (2,151 chars; review; empty canonical IDs) | Covers ici/là/là-bas, spatial centre retention, prepositional phrases and the deictic role of venir/aller. | FR-617 is the canonical owner. Preserve the important non-mechanical point that a spatial marker may remain unchanged when the original and reporting centres coincide; compare coverage of motion verbs and prepositional phrases. |
| `temporal-markers-reported.md` (2,366 chars; review; empty canonical IDs) | Covers demain, hier, aujourd'hui, maintenant, the distinction between speech time and event time, and calendar expressions. | FR-616 is the canonical owner. Preserve the speech-time/event-time distinction and any unique calendar examples after restoration and comparison. |

### Canonical destination comparison

| Canonical owner | Current observed scope | Audit finding |
|---|---|---|
| FR-611 `reported-narrative.md` | Integration, referent-based pronouns, non-mechanical tense choice, deixis, negation/modality and transformation algorithm. | Appropriate general narrative owner, but it does not visibly cover the *discours indirect libre* subsection in the composite orphan. |
| FR-612 `indirect-question.md` | *Si*, interrogative words, qui/que and word-order differences, tense perspective. | Dedicated owner; its content is structurally distinct from FR-611. |
| FR-613 `indirect-command-request.md` | Shared vs distinct actor, *de + infinitif*, *que + subjonctif*, dire de vs dire que, pronouns and negative directives. | Dedicated owner; preserve the distinction between directive and reported assertion. |
| FR-614 `reported-speech-sequence-of-tenses.md` | Typical tense correspondences, current truths, temporal reference point and an algorithm. | Correct owner; compare the source's richer simultaneity/anteriority/posteriority and absolute/relative-time treatment. |
| FR-615 `reported-speech-pronoun-shift.md` | Personal and possessive forms, referent recovery, addressee and nous/vous. | Correct owner; object and tonic forms in the orphan need explicit coverage verification. |
| FR-616 `reported-speech-time-markers.md` | aujourd'hui/demain/hier/maintenant and conditional replacement based on a changed reference point. | Correct owner; verify calendar expressions and speech-time/event-time distinctions. |
| FR-617 `reported-speech-place-markers.md` | ici, spatial centre, venir/aller and context-dependent shifts. | Correct owner; verify là/là-bas and prepositional phrase coverage. |
| FR-618 `reported-speech-conditionnel.md` | Futur to conditionnel présent, future relative to a past point and contrast with conditional meaning. | Correct owner for temporal *futur dans le passé*; conditionnel passé and evidential material in the orphan require separate review. |
| FR-619 `reported-speech-modality.md` | Possibility, necessity, epistemic stance, source of evaluation and Ukrainian contrasts. | Correct owner; compare desire/subjonctif and explicit modality-type distinctions in the orphan. |
| FR-608 `conditionnel-evidential.md` | Evidential/distance use and the distinction from ordinary conditional meaning. | Adjacent but distinct owner for the evidential portion of `conditionnel-reported.md`; do not collapse into FR-618. |

### 23.5 Paired legacy pages on silent final letters

| Unmapped source | Content observed | Disposition |
|---|---|---|
| `silent-final-consonants.md` (2,203 chars; review; empty canonical IDs; **13 placeholders**) | Typical silent final consonants, morphology retained in spelling, liaison, the limited mnemonic “CaReFuL”, Ukrainian contrast and a practical diagnostic. | Strong overlap with FR-029 and FR-030. Preserve the warning that the mnemonic is only a heuristic and that liaison is conditional; compare any unique word pairs before retirement. |
| `silent-final-vowels.md` (2,760 chars; review; empty canonical IDs; **17 placeholders**) | Final -e, silent letters with morphological value, feminine-form contrasts, interaction with liaison and loanword exceptions. | Strong overlap with FR-028, with links to FR-027/029/030/032. Preserve the distinction among written form, morphology, isolated pronunciation and connected speech. Its liaison example itself concerns a consonant, so do not use it as evidence that a final vowel becomes pronounced. |

Both legacy pages are damaged by placeholders and cannot be used to certify example-level completeness. Their useful content is mostly explanatory reinforcement rather than a separate canonical topic.

### Content-integrity finding — placeholder tokens

The exact literal placeholder counts in this subcluster are:

- **365** across the eight unmapped source pages: `indirect-speech.md` (193), `direct-speech.md` (31), `conditionnel-reported.md` (17), `modality-reported.md` (22), `pronoun-shift-reported.md` (30), `reported-sequence.md` (25), `spatial-markers-reported.md` (22), `temporal-markers-reported.md` (25).
- **160** across the nine inspected canonical destinations FR-611–FR-619: 28, 30, 30, 7, 19, 9, 13, 13 and 11 respectively.
- **525 total tokens across 17 inspected pages.**

These tokens obscure French examples and sometimes the grammatical forms that the prose is explaining. Consequently, the audit can establish scope and intended ownership, but cannot certify example-level equivalence, correctness or migration readiness. The adjacent generic FR-600 page also contains five placeholder tokens and an apparently misplaced practical algorithm about modality; that separate page-level inconsistency should be reviewed independently rather than silently folded into FR-614.

### Migration controls

- Do not copy, repair or infer any missing example from a placeholder token. Verify intended material against the authoritative source or recoverable source history.
- Do not assign FR-485–FR-494 to `indirect-speech.md`; the matrix maps those IDs to unrelated subordinate-clause topics.
- Preserve *discours indirect libre* as a distinct narrative phenomenon if no current canonical owner already covers it.
- Keep FR-608 evidential conditionnel distinct from FR-618 *futur dans le passé*; keep generic FR-600 distinct from FR-614 reported-speech sequence.
- Compare object/tonic pronouns, motion verbs, prepositional spatial phrases, calendar expressions, and absolute/relative temporal reference before closing each source file.
- No article body, frontmatter, canonical ID, route or redirect was changed. Content migration and retirement remain pending placeholder recovery and route verification.


## 21. Content-level comparison — COD, COI and complement functions

This pass compared the unmapped `grammatical-functions-cod-coi-complement.md` with canonical FR-010 `cod-coi-complements.md` and the adjacent FR-445 `cod-coi-cc-position.md`. The source has empty `canonical_ids`; its content does not justify assigning FR-445 wholesale.

| Source / destination | Content observed | Disposition |
|---|---|---|
| `grammatical-functions-cod-coi-complement.md` (2,690 chars; review; empty canonical IDs) | Explains COD as a direct verbal complement, COI as preposition-governed, and *complément* as a wider relation including complements of nouns, adverbs and verbs. Adds pronoun-substitution diagnostics, COD/COI contrasts, Ukrainian case-governance cautions, an algorithm and a mini-test. | Strong overlap with FR-010. FR-010 is the primary owner. Before disposition, verify whether its broad *complément* section explicitly retains the source's noun- and adverb-complement examples and the warning that pronoun substitution is only a diagnostic, not a universal test. Preserve those details if absent. |
| FR-010 `cod-coi-complements.md` (2,324 chars; review) | Covers COD, COI, *complément* as a broad term, why a prepositional phrase is not automatically COI, Ukrainian contrast, a practical algorithm and a mini-test. | Correct canonical owner for the function/valency distinction. The source is substantially overlapping, but the source's explicit noun/adverb complement subtypes may be more developed; exact example equivalence cannot be established while placeholders remain. |
| FR-445 `cod-coi-cc-position.md` (2,028 chars; review) | Focuses on constituent position: nominal COD/COI after the verb vs clitic pronouns before it, freer adverbial placement, and the distinction between a valency-selected locative and a freer circumstance. | Keep as a separate position/word-order owner. It is related to FR-010 but answers a different learner question. Do not merge its positioning material into the generic COD/COI definition. |

### Data-integrity finding — placeholders and escaped line breaks

The three inspected pages contain **75** literal placeholder tokens: source `grammatical-functions-cod-coi-complement.md` (40), canonical FR-010 (22), and adjacent FR-445 (13). The source and FR-010 are therefore not ready for example-level equivalence or migration decisions.

Additionally, the FR-445 body contains **29 literal backslash-n sequences** (`\\n`) in the content itself, rather than actual line breaks at those positions. This is distinct from the placeholder issue and may affect rendered formatting or expose raw escape text. Verify the source representation and rendered route before changing it; do not blindly replace the sequences without checking whether they are intentionally escaped.

### Migration controls

- Treat FR-010 as the canonical owner for COD/COI/complement function and valency.
- Preserve noun- and adverb-complement subtypes and the limited/non-universal status of pronoun-substitution tests if those points are not already present in FR-010.
- Keep FR-445 separate for position, clitic placement and valency-selected vs freer locative/circumstantial complements.
- No article body, frontmatter, canonical ID, route or redirect was changed. The source remains review-only pending placeholder recovery and a precise content comparison.


## 22. Content-level comparison — capitalization, gender and grammatical variation

This pass compared three further reverse-content clusters with their canonical owners. The purpose is to distinguish recoverable duplicate material from genuinely different learner tasks. Placeholder counts are literal source tokens, not inferred missing-word counts.

### 22.1 Capitalization

| Source / destination | Content observed | Disposition |
|---|---|---|
| `capital-letters.md` (2,122 chars; review; empty canonical IDs; **0 placeholders**) | A compact, coherent Ukrainian-language guide to lowercase weekdays/months and language names, noun vs adjective nationality forms (`un Français` vs `un auteur français`), proper names, official names, and a Ukrainian transfer warning. | Preserve as a clean source of examples and explanations for FR-048. It is substantively overlapping, but materially more intact than the destination; do not retire or redirect it until the canonical body is reconstructed and compared. |
| FR-048 `capitalization.md` (4,063 chars; draft; **67 placeholders**) | Broader outline: proper names, weekdays, languages/nationalities, titles, work titles, official documents, exceptions and errors. Many examples and even rule statements are obscured by placeholders. | Correct canonical owner, but not content-closed. Recover the 67 tokens from authoritative source/history, then integrate the orphan's clean nationality and weekday/month contrasts where absent. |

**Finding:** this is a high-confidence canonical/source pair, but the clean orphan is currently the more reliable source for several basic examples. The destination's broader scope (titles and work titles) should be retained rather than replacing it wholesale.

### 22.2 Semantic gender and noun gender

| Source / destination | Content observed | Disposition |
|---|---|---|
| `semantic-gender.md` (2,767 chars; review; empty canonical IDs; **19 placeholders**) | Conceptual distinction between grammatical gender and referent sex; inanimate nouns; person-denoting nouns with separate vs invariant forms; agreement and pronoun choice; animal naming; Ukrainian contrast. | Decompose by function. General grammatical-category statements belong in FR-014; lexical noun gender and agreement diagnostics in FR-059/060; person-denoting morphology and professional titles in FR-063; cross-linguistic contrast in FR-696. Preserve the conceptual distinction explicitly; do not assign this entire overview to a single owner. |
| FR-014 `grammatical-gender-number.md` (1,607 chars; review; **13 placeholders**) | Short foundational definition of gender and number as morphological categories and their effect on determiners, adjectives, pronouns and agreement. | Correct owner for the general grammatical category; too short and placeholder-damaged to assume it preserves the source's semantic-gender distinction in adequate detail. |
| FR-059/060 `noun-gender.md` (3,425 chars; review; **46 placeholders**) | Lexical gender, learning nouns with determiners, Ukrainian mismatch, suffix heuristics, -e counterexamples, person nouns and agreement. | Correct lexical owner; compare the source's inanimate-vs-person distinction and the limits of semantic inference. FR-059 and FR-060 currently resolve to the same page. |
| FR-061 `gender-patterns.md` (5,036 chars; review; **55 placeholders**) | Statistical suffix patterns, counterexamples, person nouns, borrowings/proper names, Ukrainian contrast and practical testing. | Separate owner for probabilistic morphological patterns. Do not conflate suffix productivity with semantic gender. |
| FR-062 `irregular-gender.md` (2,077 chars; review; **19 placeholders**) | Lexical exceptions, unreliable endings, borrowings and dictionary lookup. | Separate owner for lexical unpredictability; related to FR-061 but not a duplicate of the semantic distinction. |
| FR-063 `person-gender.md` (1,946 chars; review; **16 placeholders**) | Separate vs shared person-noun forms, determiner/adjective/participle agreement, professions and institutional usage. | Correct owner for person-denoting nouns and gendered occupational forms. |
| FR-696 `fr-gender-vs-ukrainian-gender.md` (6,174 chars; review; **74 placeholders**) | Extended Ukrainian contrast: no French neuter, lexical gender mismatches, person nouns, professions, opaque endings, borrowings, pronouns/agreement and learner diagnostics. | Correct contrastive owner. Preserve the contrastive examples and avoid duplicating them wholesale in FR-014 or FR-059. |

**Finding:** the seven inspected pages in this gender cluster contain **242** literal placeholder tokens. The source overview is conceptually useful, but the destination system already distributes its content across six owner pages: the foundational category (FR-014), lexical noun gender (FR-059/060), gender patterns (FR-061), irregular gender (FR-062), person nouns (FR-063), and Ukrainian contrast (FR-696). Migration should therefore be selective, not a wholesale merge. In particular, grammatical gender must not be equated with biological sex; for inanimate nouns it is a grammatical classification, while person-denoting nouns may encode referent properties lexically or through agreement.

### 22.3 Register, channel, regional and grammatical variation

| Source / destination | Content observed | Disposition |
|---|---|---|
| `register-variation.md` (2,345 chars; review; empty canonical IDs; **11 placeholders**) | General framework: register, spoken/written channel, regional variation, frequency vs normative status, Ukrainian learner labels and a four-step diagnostic. | Strong overlap with FR-016. Preserve any missing explicit channel/register distinctions, but do not merge the whole page into FR-653: it is a broad orientation, not a deep account of grammatical variation. |
| FR-016 `register-variation-parameters.md` (1,645 chars; review; **2 placeholders**) | Short framework distinguishing register, channel, regional/social variation and norm. | Primary owner for the general parameters. Compare the source's genre and frequency/normativity explanation before retiring the orphan. |
| FR-653 `grammatical-variation.md` (3,256 chars; review; **8 placeholders**) | Functional variation, *ne…pas* vs spoken omission, *nous/on*, register, region, channel, frequency and a test for whether a form is a variant. | Dedicated owner for contemporary grammatical variation. The examples and warning that *on* is not a mechanical substitute for *nous* are substantive; retain these distinctions. |
| FR-665 `norm-vs-variation.md` (3,145 chars; review; **9 placeholders**) | Distinguishes norm, variant, frequency, region and genre; explains evidence needed to call a form a variant. | Keep as a separate evaluative/diagnostic owner, not a duplicate of FR-653's descriptive variation overview. |
| FR-666 `variation-vs-error.md` (4,269 chars; review; **12 placeholders**) | Distinguishes standard, regional, register, oral, nonstandard, individual error and calque/interference; stresses evidence and contextual fit. | Keep separate from FR-665: its focus is the boundary between variation and error, not the general definition of norm. |
| FR-639 `standard-spoken-french.md` (4,561 chars; review; **18 placeholders**) | Defines standard spoken French and distinguishes oral usage from incorrectness and from regional identity. | Adjacent but distinct channel-specific owner. Do not collapse oral standard into general register or variation. |

**Finding:** the two reviewed source/canonical general-overview pages contain **13** placeholders (11 in the orphan and 2 in FR-016). Across the five canonical pages FR-016, FR-653, FR-665, FR-666 and FR-639, there are **49** placeholders. The concepts are adjacent but not interchangeable: FR-016 supplies the parameter framework; FR-653 describes grammatical alternation; FR-665 evaluates norm and variation; FR-666 distinguishes variation from error; FR-639 focuses on standard spoken usage.

### Cross-cluster migration controls

- Reconstruct FR-048 from authoritative material before retiring the clean `capital-letters.md` source; preserve its intact examples and the destination's broader title/work-title scope.
- Split `semantic-gender.md` by grammatical function; do not make FR-014 a dumping ground for lexical noun gender, person morphology or contrastive Ukrainian material.
- Preserve the distinction between grammatical gender and referent sex, and between suffix tendencies (FR-061) and lexical exceptions (FR-062).
- Keep FR-016, FR-653, FR-665, FR-666 and FR-639 separate by their learner task; do not collapse descriptive, normative, error-diagnostic and oral-standard coverage.
- Placeholder-bearing canonical pages are not verified destinations. No examples or terms were guessed or reconstructed in this pass.
- No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 23. Content-level comparison — reading rules and the pronunciation system

This pass compared the unmapped `reading-rules.md` with canonical FR-018/FR-019 and the directly related pronunciation owners in the canonical matrix. The goal is to preserve a useful introductory reading guide without duplicating the specialist articles or conflating distinct phonological processes.

### 23.1 Source overview and core phonological owners

| Source / destination | Content observed | Disposition |
|---|---|---|
| `reading-rules.md` (5,508 chars; review; empty canonical IDs; **62 placeholders**) | Broad learner-facing synthesis: grapheme/phoneme, vowel spellings, nasal vowels, semivowels, /ʁ/, syllable structure, schwa, silent final letters, homophones, liaison, loanwords, Ukrainian contrast and a reading algorithm. | Keep as an introductory map and practical reading workflow only if it adds navigation and synthesis beyond the specialist articles. Do not assign FR-018/019 or all pronunciation IDs to this one source. |
| FR-018 `grapheme-phoneme.md` (1,615 chars; review; **10 placeholders**) | Defines grapheme vs phoneme, multiletter graphemes, silent letters and the Ukrainian orthography contrast. | Correct conceptual owner for the spelling–sound relation. The orphan's definitions and basic examples overlap strongly; retain only a short orientation in the overview. |
| FR-019 `vowels-consonants.md` (1,651 chars; review; **7 placeholders**) | Classifies vowels and consonants, introduces /i, y, u/, nasal vowels, articulation and the distinction between sound and letter. | Correct owner for the segment classes. Do not let the overview reproduce the full phoneme inventory. |

### 23.2 Specialized sound and syllable owners

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-020 `open-closed-vowels.md` (**24 placeholders**) | /e/–/ɛ/ and /o/–/ɔ/, phonetic openness vs spelling, contextual variation and the distinction from schwa. | Own the open/closed vowel contrasts; the overview may point to it but should not re-teach the contrasts. |
| FR-021 `nasal-vowels.md` (**25**) | Nasal vowel categories, when written n/m is not a separate consonant, following-vowel constraints and nasalization in connected speech. | Own nasal-vowel correspondences. Preserve the important warning that n/m does not mechanically create a nasal vowel. |
| FR-022 `semivowels.md` (**23**) | /j/, /w/, /ɥ/, their graphemic patterns and syllabic function; semivowel is not automatically a diphthong. | Own semivowel inventory and distribution. |
| FR-023 `french-r.md` (**15**) | /ʁ/ articulation, variants, consonant clusters and contrast with Ukrainian /r/. | Own the French rhotic; the overview's brief reminder is sufficient. |
| FR-024 `syllable-structure.md` (**14**) | Syllable onset/nucleus/coda, semivowels, schwa and final consonants. | Own syllabification. This is especially relevant to liaison/enchaînement, but should not be replaced by an orthographic letter-counting rule. |
| FR-025 `stress-prosody.md` (**9**) and FR-026 `intonation-contours.md` (**8**) | Accentual/rhythmic groups, phrase-level prominence, intonational contours, question/continuation/focus and limits of punctuation as a pronunciation guide. | Keep as prosodic owners. They are related to reading aloud but are not grapheme-to-phoneme rules. |

### 23.3 Connected speech and final letters

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-027 `schwa.md` (**10 placeholders**) | Variable /ə/, deletion, rhythm and the distinction between internal schwa and silent final -e. | Own schwa. Keep the distinction from a silent final vowel explicit. |
| FR-028 `final-silent-vowels.md` (**10**) | Silent final vowels, especially final -e, and their continuing morphological/orthographic role. | Own final silent vowels; do not merge with schwa merely because both involve the letter e. |
| FR-029 `final-silent-consonants.md` (**15**) | Typical silent final consonants, morphological information and their possible realization in liaison. | Own final consonant silence and its interaction with liaison. |
| FR-030 `liaison.md` (**59**) | Conditions for obligatory, optional/style-sensitive and forbidden liaison; liaison consonant realization; explicit contrast with enchaînement. | Own liaison as the appearance of a normally silent final consonant in a licensed context. Its examples are heavily obscured; no example-level migration is certified. |
| FR-031 `enchainement.md` (3,174 chars; **29**) | Consonantal and vocalic enchaînement; an already pronounced final consonant moves into the next syllabic contour; contrast with liaison. | Keep separate from FR-030. The source's clear diagnostic question—whether the consonant is already pronounced in isolation—is worth preserving. |
| FR-032 `elision.md` (4,435 chars; **114**) | Elision in specified function words before a vowel sound / h muet, apostrophe spelling, exceptions such as `si`, and contrasts with liaison and enchaînement. | Own elision and apostrophe-related spelling. This is a distinct orthographic operation, not simply another kind of sound linking. |
| FR-033/034 `h-muet-aspire.md` (4,629 chars; **82**) | The written h is not pronounced but has grammatical/phonological effects: h muet permits elision/liaison; h aspiré blocks them; dictionary lookup is needed. | Keep as the dedicated lexical gatekeeper for elision and liaison. Do not absorb its blocking rules into the generic reading overview. |

### 23.4 Morphology, homophony and irregular correspondences

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-035 `grammatical-homophones.md` (**47 placeholders**) | Homophonous written forms with different grammatical functions (e.g. a/à, et/est, son/sont); parsing and spelling diagnostics. | Related consequence of French spelling, but not a general pronunciation rule. Keep under orthographic/grammatical homophony. |
| FR-037 `verb-endings-pronunciation.md` (**19**) | Silent or homophonous verbal endings, including -er/-ez and -ent; morphology and subject/context disambiguate. | Own verb morphology's sound–spelling relation. |
| FR-038 `grammatical-endings-plural-pronunciation.md` (**24**) | Often inaudible plural markers in nouns/adjectives/verbs, audible agreement effects and liaison. | Own grammatical endings and plural pronunciation. Do not reduce this to the general rule that all final letters are silent. |
| FR-039 `loanword-pronunciation.md` (**1**) | Adaptation of loanword pronunciation, source-language influence, register/generation/region and real variation. | Own loanword-specific variation; preserve the source's warning against mechanically applying English or source-language reading. |
| FR-040 `dictionary-pronunciation.md` (**8**) | When regular correspondences are insufficient; IPA/audio, lexical exceptions and variant labels. | Own dictionary verification and irregular correspondences. The overview's algorithm should direct learners here when prediction is uncertain. |

### Content-integrity finding — placeholder tokens

The 24 inspected files contain **645 literal placeholder tokens** in total: 92 across three unmapped source pages (`reading-rules.md` 62, `silent-final-consonants.md` 13, `silent-final-vowels.md` 17) and 553 across 21 canonical destination files (counting the shared FR-033/034 owner once). The largest concentrations are FR-032 `elision.md` (114), FR-033/034 `h-muet-aspire.md` (82), FR-030 `liaison.md` (59), and FR-035 `grammatical-homophones.md` (47). These are literal token counts, not estimates of missing words.

None of the three unmapped source pages is a clean migration source: their combined 92 tokens obscure key grapheme examples, vowel patterns, liaison examples and parts of the Ukrainian contrast. At the same time, the specialist pages also have enough placeholders to prevent reliable example-by-example equivalence checks. The structural ownership is clear from the matrix, but the actual migration content is not yet closed.

### Migration controls

- Retain `reading-rules.md` only as a concise orientation/reading workflow if its navigational value is demonstrated; otherwise move unique synthesis to the relevant owners before retirement.
- Do not assign all pronunciation IDs to the overview. FR-018/019 define foundational categories; FR-020–024 describe specific sound classes and syllable structure; FR-027–034 describe connected-speech and final-letter phenomena; FR-035 and FR-037–040 cover orthographic/morphological and lexical consequences.
- Preserve the three-way distinction: liaison introduces a normally silent consonant in a licensed context; enchaînement resyllabifies an already pronounced consonant; élision removes a vowel in specified forms and marks the change orthographically.
- Keep schwa distinct from silent final -e, and distinguish phonological syllables from written letter sequences.
- Preserve the boundary between pronunciation and prosody: FR-025/026/739 are related to oral reading but do not belong in a grapheme-to-phoneme merge.
- Recover examples from authoritative sources or source history; do not infer any missing forms from placeholder tokens.
- No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 24. Content-level comparison — questions and interrogative constructions

This pass compared the unmapped `questions.md` overview with canonical FR-424–FR-438 and adjacent owners for spoken questions, Ukrainian contrast, prosody and multiple/embedded questions. The main finding is that the overview is a useful pedagogical synthesis, but its detailed topic coverage duplicates the canonical system and cannot be migrated safely while its examples remain placeholder-damaged.

### 24.1 Unmapped overview and canonical topic owners

| Source / destination | Content observed | Disposition |
|---|---|---|
| `questions.md` (17,326 chars; 958 lines; review; empty canonical IDs; **343 placeholders**) | Fifteen numbered topic sections FR-424–438; three direct-question models; inversion and t euphonique; qui/que/quoi, quel/lequel and interrogative adverbs; prepositions; indirect questions; spoken and rhetorical questions; a choice algorithm, Ukrainian learner errors, minimal pairs and practice exercise. | Strong overview/synthesis candidate, not a single canonical topic. Keep only if it serves as a concise navigation/learning pathway after its examples and tables are recovered. Split substantive explanations into their exact owners; do not assign all 15 IDs to this file. |
| FR-424 `questions-intonation.md` (**5 placeholders**) | Intonation with ordinary word order, spoken register and warning that inversion is not obligatory. | Correct owner for intonational questions. The orphan adds a useful three-model comparison but repeats the core rule. |
| FR-425 `est-ce-que.md` (**10**) | Est-ce que as an interrogative marker while retaining ordinary clause order; elision before a vowel. | Correct owner. Preserve the point that it is not automatically incorrect, childish or restricted to speech. |
| FR-426 `inversion-questions.md` (**6**) | Verb–subject-pronoun inversion, formal/written profile and alternatives. | Correct owner. Keep separate from FR-730 (inversion outside ordinary questions). |
| FR-427 `t-euphonique.md` (**11**) | Conditions and hyphenated spelling of the linking -t- in inversion. | Correct narrow owner; do not generalize it into a universal hiatus-prevention rule. |
| FR-428 `qui-que-quoi-questions.md` (**12**) | Interrogative pronouns by syntactic function, prepositional use and colloquial final quoi. | Correct owner. Preserve subject vs object diagnostics; these are not interchangeable lexical translations. |
| FR-429 `quel-lequel.md` (**15**) | Determiner quel vs pronoun lequel and agreement. | Correct owner. Preserve the determiner/pronoun distinction and contracted forms after prepositions. |
| FR-430 `combien.md` (**11**) | Quantity and combien de + noun. | Correct owner. |
| FR-431 `comment.md` (**8**) | Manner and characteristic questions. | Correct owner; distinguish comment from quel in nominal characterization. |
| FR-432 `pourquoi.md` (**9**) | Cause questions and response patterns. | Correct owner; preserve the distinction between pourquoi and pour quoi. |
| FR-433 `quand.md` (**9**) | Time questions, spoken order and indirect-question context. | Correct owner; keep interrogative use distinct from temporal subordination. |
| FR-434 `ou-interrogative.md` (**11**) | Place/direction questions and related indirect use. | Correct owner; preserve the role of verb and preposition rather than imposing a simple Ukrainian де/куди mapping. |
| FR-435 `questions-prepositions.md` (**7**) | Preposition retention before interrogative forms, person/thing distinction, lequel and spoken alternatives. | Correct owner. Preserve the contrast with Ukrainian case/preposition structures. |
| FR-436 `indirect-questions.md` (**10**) | Indirect-question embedding, ordinary word order, yes/no forms and outer-clause punctuation. | Matrix owner for FR-436. Strong overlap with FR-612 `indirect-question.md`; resolve ownership/content boundaries before any merge or retirement. |
| FR-437 `spoken-questions.md` (**6**) | Spoken intonation, est-ce que, wh-word plus ordinary order and final quoi. | Correct owner for spoken question forms, but overlaps strongly with FR-646 `colloquial-questions.md`. Keep register/channel distinctions explicit. |
| FR-438 `rhetorical-questions.md` (**2**) | Rhetorical force as pragmatic interpretation, not a separate morphological form. | Correct owner. Preserve the distinction between interrogative form and discourse function. |

All 15 canonical owner pages exist, each has the expected single canonical ID and currently has `status: review`. Their current files are very short (968–1,287 characters each) and contain **132 literal placeholder tokens** in total. Their frontmatter has `contrast: []`; therefore the orphan's Ukrainian-learner explanations and contrastive diagnostics are not demonstrably represented by the canonical set as currently written.

### 24.2 Adjacent owners and overlap boundaries

| Adjacent owner | Content observed | Disposition |
|---|---|---|
| FR-646 `colloquial-questions.md` (**1 placeholder**) | A fuller synthesis of intonation, est-ce que, inversion, wh-word order, final quoi, Ukrainian contrast and choice by register; includes usable intact examples. | Strong overlap with FR-437 and the general overview. Preserve the intact examples and explicit Ukrainian contrast; decide whether FR-646 is the dedicated register-specific owner and FR-437 a concise gateway, or whether one should be consolidated. Do not duplicate both wholesale. |
| FR-612 `indirect-question.md` (**30**) | More developed indirect-question treatment: direct/indirect pairs, si, interrogative-word retention, qui/que diagnostics, time perspective, common errors and algorithm. | Substantial overlap with FR-436. FR-612 is richer in scope, but both pages have placeholder damage. Establish whether FR-436 is an overview/entry point and FR-612 the deeper canonical owner, or consolidate after source recovery. |
| FR-712/FR-728 `interrogative-adverbs.md` (**32**) | Explicit French–Ukrainian contrast across intonation, est-ce que, inversion, interrogative words, word order and spoken questions. | A contrastive companion, not another general question-form owner. Matrix maps both IDs to one file; preserve its unique Ukrainian comparison and avoid reassigning its IDs to `questions.md`. |
| FR-684 `multiple-questions.md` (**26**) | Multiple interrogative elements, embedded questions and multiple levels of embedding, with Ukrainian contrast. | Adjacent advanced syntax, not a duplicate of the general overview or ordinary indirect-question article. Keep separate. |
| FR-739 `prosody.md` (**9**) and FR-026 `intonation-contours.md` (**8**) | Prosody as discourse resource and intonation contours, including question contours and Ukrainian comparison. | Keep the prosodic/phonetic account separate from syntactic question formation. Cross-link FR-424 and FR-437 rather than merging prosody into question syntax. |

The 15 FR-424–FR-438 owners contain **132** placeholders. The six adjacent files listed above add **106** more (FR-646: 1; FR-612: 30; FR-712/728: 32; FR-684: 26; FR-739: 9; FR-026: 8). Together with the 343 in `questions.md`, the 22 inspected files contain **581 literal placeholder tokens**. These are literal token counts, not estimates of missing words.

### 24.3 Key distinctions to preserve

- Intonation, est-ce que and inversion are three distinct direct-question constructions; inversion is not the only correct form and should not be presented as a universal requirement.
- t euphonique is a narrowly conditioned orthographic/phonological element in inversion, not a general-purpose inserted consonant.
- Qui/que/quoi must be distinguished by syntactic function and prepositional environment; quel is a determiner while lequel is a pronoun.
- Pourquoi (cause) and pour quoi (purpose/what for) are not interchangeable.
- A direct question and an indirect question differ in clause structure, inversion and punctuation; distinguish FR-436 from the richer FR-612 owner before consolidating.
- Spoken/colloquial patterns (FR-437/FR-646) are not errors and should remain register-labelled rather than silently normalized to formal inversion.
- Rhetorical force is pragmatic; multiple/embedded questions (FR-684) and prosody (FR-026/FR-739) are related but separate topics.
- Preserve the overview's intact pedagogical value—choice algorithm, minimal pairs, Ukrainian learner diagnostics and practice structure—only after reconstructing its obscured examples from authoritative sources or recoverable history. Do not infer any missing examples from placeholders.
- No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 25. Content-level comparison — inversion and the word-order system

This pass treats inversion and word order as one connected cluster rather than auditing isolated files. It compares two unmapped overviews (`inversion.md`, `word-order.md`) with canonical owners for question inversion, non-question inversion, neutral clause order, complements, clitics, adverbs, circumstantials, presentatives, dislocation, topicalization, clefts and intonation.

### 25.1 Unmapped overview pages

| Source | Content observed | Disposition |
|---|---|---|
| `inversion.md` (4,573 chars; review; empty canonical IDs; **44 placeholders**) | Broad inversion guide: question inversion and wh-inversion, t euphonique, inversion after adverbs, narrative/reporting inversion, information structure, dislocation contrast, Ukrainian comparison, algorithm and test. | Do not attach FR-426 and FR-730/457 together. Split the question-inversion material to FR-426 and non-question inversion to FR-730/457. Retain an overview only if it provides a concise decision path across both owners. Its examples and much of its test are obscured. |
| `word-order.md` (5,256 chars; review; empty canonical IDs; **57 placeholders**) | SVO, COI, clitics, negation, adverbs, fronted circumstantials, postverbal subjects, c'est/il est, two-verb constructions, focus, dislocation and Ukrainian contrast; includes a diagnostic algorithm. | Treat as a navigation/diagnostic overview, not an owner for all word-order IDs. Split substantive rules among FR-009, FR-441–448, FR-451–456 and FR-459/460/627/628/649, with separate cross-links to FR-426/457/730 and FR-624. |

### 25.2 Inversion owners and the boundary with marked order

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-426 `inversion-questions.md` (1,150 chars; **6 placeholders**) | Direct question inversion, verb before subject pronoun, third-person forms, and the fact that inversion is one of several question strategies. | Own question inversion. Its current article is extremely short and its examples are obscured; the legacy overview may contain additional wh-inversion and t-euphonique diagnostics worth recovering. |
| FR-730/FR-457 `inversion-outside-questions.md` (2,847 chars; **20 placeholders**) | Exclamatives, parenthetical/reporting inversion, inversion with je, t euphonique, and Ukrainian contrast. | Own non-ordinary-question inversion. The legacy `inversion.md` overlaps directly but has additional sections on adverb-triggered and narrative inversion and information structure; compare these subtypes before any migration. |
| FR-628 `topicalization.md` (6,596 chars; **83 placeholders**) | Topic vs syntactic function, left topicalization with/without resumptive clitic, topic/focus, frame-setting and Ukrainian contrast. | Keep topicalization distinct from subject inversion; fronting a topic does not itself put the subject after the verb. |
| FR-459/460/627 `dislocation.md` (3,917 chars; **29 placeholders**) | Left/right dislocation, resumptive pronouns, topic/contrast/newness, register and comparison with topicalization. | Keep dislocation distinct from inversion and from topicalization without a resumptive pronoun. |
| FR-649 `subject-dislocation.md` (3,091 chars; **7 placeholders**) | Subject repetition/dislocation, left/right placement, theme/focus and diagnostic algorithm. | Related specialized subject-dislocation owner; determine its exact boundary with FR-459/460/627 before consolidating. |
| FR-624 `cleft-constructions.md` (3,911 chars; **55 placeholders**) | Cleft structures, qui/que, focus and contrast. | A separate focus construction, not a subtype of inversion or ordinary word-order permutation. |

### 25.3 Neutral order and constituent placement owners

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-009 `subject-predicate-object.md` (4,245 chars; **46 placeholders**) | Core S–V–O model, subject and object positions, prepositional complements, question/negation links and Ukrainian comparison. | Foundational clause-order owner; keep its broad explanatory role distinct from the shorter FR-441/442 layers pending a redundancy review. |
| FR-441 `basic-word-order.md` (1,984 chars; **8 placeholders**) and FR-442 `svo-word-order.md` (1,965 chars; **11 placeholders**) | Neutral subject-before-verb order and SVO as a useful default, with caveats for clitics, marked order and passive. | Strong overlap with FR-009 and with each other. Review whether FR-441 is a gateway and FR-442 a focused SVO treatment, or whether one can be reduced after unique examples are recovered. |
| FR-443 `subject-predicate.md` (2,146 chars; **14 placeholders**) | Grammatical subject, predicate scope, agreement and the distinction between predicate and verb form. | Keep as grammatical-function analysis, not a duplicate of linear SVO order. |
| FR-445 `cod-coi-cc-position.md` (2,028 chars; **13 placeholders**) | Different positions of nominal COD, prepositional COI, clitic objects and circumstantials; valency vs adjunct diagnostics. | Own complement placement and function; cross-link FR-446 for clitics. |
| FR-446 `object-pronoun-position.md` (2,022 chars; **19 placeholders**) | Clitic order, compound tenses, infinitives and imperative placement. | Keep as the dedicated clitic-position system; do not reduce it to the general SVO rule. |
| FR-447 `adverb-position.md` (1,868 chars; **10 placeholders**) and FR-448 `circumstantial-position.md` (1,795 chars; **9 placeholders**) | Position of adverbs vs circumstantial constituents. | Separate lexical/structural adverb placement from the more flexible placement of circumstantials. These are relevant to the legacy overview's adverb-triggered inversion but do not themselves own inversion. |
| FR-451/452/453/455/456 `presentatives.md` (15,456 chars; **260 placeholders**) | c'est/ce sont, il est, c'est vs il est, voici/voilà, presentative vs descriptive functions and Ukrainian comparison. | Keep as a distinct presentative/predicative construction system. The legacy word-order overview's brief c'est/il est section should link here, not duplicate the extensive owner. |

### 25.4 Intonation and prosodic boundary

FR-026 `intonation-contours.md` (2,666 chars; **8 placeholders**) describes the interaction of question type, prosodic grouping, focus and contour. It is relevant to the interpretation of question forms but is not a syntactic inversion owner. Preserve the distinction between syntactic word order and intonational marking.

### 25.5 Content-integrity finding — placeholder tokens

The 18 inspected files contain **699 literal placeholder tokens**: 101 across the two unmapped overviews (`inversion.md`: 44; `word-order.md`: 57) and 598 across 16 canonical owner files. These counts are literal token occurrences, not estimates of missing words. The largest concentration is FR-451/452/453/455/456 `presentatives.md` (260), followed by FR-628 `topicalization.md` (83), FR-009 `subject-predicate-object.md` (46), FR-624 `cleft-constructions.md` (55), and the inversion and dislocation owners. The placeholder damage prevents reliable example-by-example equivalence checks.

### Key distinctions and migration controls

- Direct question inversion (FR-426) is not the same as inversion outside ordinary questions (FR-730/457); the legacy `inversion.md` mixes both.
- Inversion, topicalization, dislocation and clefting are distinct mechanisms. Do not treat every non-SVO surface order as inversion.
- Neutral SVO is a baseline, not a universal surface template. Clitic objects precede the finite verb; full nominal objects generally follow it; imperative and infinitive environments have their own clitic placement rules.
- Distinguish complements selected by a verb from circumstantial adjuncts; distinguish adverbs from circumstantial phrases.
- Keep presentative identification/appearance constructions separate from inversion and from ordinary predication.
- FR-009, FR-441 and FR-442 show substantial scope overlap; decide their pedagogical hierarchy only after the obscured examples and source claims are recovered.
- Preserve the legacy overviews' diagnostic algorithms and Ukrainian contrast only where they add value beyond the specialist owners. Do not infer missing examples from placeholders.
- No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 26. Content-level comparison — negation and spoken French

This pass groups negation with the spoken/register system because the distribution of *ne*, negative operators and spoken reductions cannot be assessed independently of channel and register. It compares the two unmapped overview pages with 15 canonical owners spanning core negation, negative pronouns, scope, article choice, spoken *ne*-deletion, register and discourse phenomena.

### 26.1 Unmapped source pages

| Source | Content observed | Disposition |
|---|---|---|
| `ne-dropping.md` (3,146 chars; review; empty canonical IDs; **14 placeholders**) | A 131-line treatment of the full `ne + verbe + pas` pattern, omission of the first marker, retained negative force, register/channel, other negative operators, *ne explétif*, Ukrainian contrast, a diagnostic algorithm and a mini-test. It contains intact examples such as *Je ne sais pas / Je sais pas*, but other forms and explanations are placeholder-damaged. | Strong content-level overlap with FR-422 `spoken-ne-dropping.md` and FR-644 `ne-deletion.md`. The source is substantially longer and more pedagogical than either owner, but must be decomposed: oral distribution and register to the spoken-*ne* owner; general negative-system distinctions to FR-711; *ne explétif* only as a cross-reference to FR-421. Do not assign FR-644/422 together to the orphan. |
| `pronouns-indefinite.md` (4,906 chars; review; empty canonical IDs; **87 placeholders**) | Broad overview of quelqu'un, quelque chose, personne, rien, chacun, aucun, plusieurs, certains, tout; pronoun vs determiner; agreement; positive/negative contrasts; Ukrainian learner diagnostics and exercises. | Split by function. The negative-pronoun material (personne, rien, aucun and their syntax) belongs with FR-414; the complete indefinite-pronoun system belongs with FR-188. Preserve the distinction between a negative pronoun and the same form as a noun (notably *personne*), and between pronoun and determiner uses. This is not a second general-negation article. |

### 26.2 Canonical negation owners

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-711 `negation.md` (3,206 chars; **42 placeholders**) | Contrastive overview: `ne...pas`, negative words, *ne* without *pas*, restrictive `ne...que`, article change, clitic position and multiple negation. | General French–Ukrainian negation gateway. Its examples, formulas, algorithm and test are heavily obscured; the current text cannot establish that the overview's rules are fully recoverable. Keep it separate from the specialized owners below. |
| FR-414 `negative-pronouns.md` (1,170 chars; **11 placeholders**) and FR-188 `indefinite-pronouns.md` (1,579 chars; **10 placeholders**) | FR-414 is the narrow negative-pronoun owner; FR-188 covers the broader indefinite-pronoun class, including positive and negative forms. | Preserve the negative subset without moving the whole indefinite system into FR-414. The unmapped overview is much richer but has 87 placeholders, so exact examples and contrastive material need recovery. |
| FR-683 `multiple-negation.md` (3,704 chars; **47 placeholders**) | Co-occurring negative elements, concord vs scope, combinations of negative expressions, clitics and the special status of `ne...que`. | Owns the interaction of multiple negative components. Distinguish grammatical negative concord from a claim that two negatives cancel, and do not conflate it with the semantic scope article. |
| FR-693 `negation-scope.md` (5,304 chars; **44 placeholders**) | Semantic scope of negation with frequency adverbs, quantifiers, other operators and syntactic-function diagnostics. | Keep as the semantic interpretation owner. A sentence with multiple negative elements (FR-683) and the scope of a single negative operator are related but different questions. |
| FR-087 `articles-after-negation.md` (4,037 chars; **51 placeholders**) | Change of indefinite/partitive articles after negation, retention of definite articles, exceptions after `être`, minimal pairs and the possibility of `pas des` in particular contexts. | Keep the determiner consequence in its dedicated article. Do not state a blanket rule that every article becomes `de` after negation; preserve the listed exceptions and meaning contrasts. |
| FR-421 `ne-expletif.md` (4,240 chars; **64 placeholders**) | Expletive *ne* after fear/avoidance predicates and in selected subordinate constructions; explicit contrast with ordinary negation and register. | A distinct non-negative use of *ne*. Cross-link from the omission overview, but never treat *ne explétif* as a subtype of spoken *ne*-deletion or ordinary negative marking. |

### 26.3 Spoken-language and register owners

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-422 `spoken-ne-dropping.md` (1,371 chars; **11 placeholders**) and FR-644 `ne-deletion.md` (2,015 chars; **13 placeholders**) | Both describe omission of *ne* in spoken French, preservation of negative meaning by the remaining marker, and the contrast with formal writing. FR-422 is explicitly oral and linked to negation; FR-644 frames the phenomenon as deletion and register variation. | Substantial scope duplication. Decide whether FR-422 is the concise spoken-specific owner and FR-644 a broader register/variation treatment, or whether one should become a cross-link/gateway. Do not keep two near-identical rule explanations without a clear difference in audience or depth. |
| FR-639 `standard-spoken-french.md` (4,561 chars; **18 placeholders**) and FR-642 `informal-register.md` (3,194 chars; **10 placeholders**) | FR-639 separates norm, register and channel; FR-642 surveys informal speech, *ne*-dropping, reductions, colloquial questions, fillers and lexical register. | FR-639 owns standard spoken French as a channel variety; FR-642 owns informal register as a social/pragmatic dimension. Informal is not synonymous with spoken, and spoken does not mean non-standard. |
| FR-645 `oral-reductions.md` (2,917 chars; **8 placeholders**) and FR-652 `written-spoken-contrast.md` (2,994 chars; **3 placeholders**) | FR-645 treats phonetic/morphosyntactic reduction and listening comprehension; FR-652 compares channel differences across negation, questions, pronouns, reductions, planning and prosody. | Keep phonetic reduction separate from grammatical *ne*-deletion and orthographic élision. FR-652 is a comparative synthesis, not a replacement for the specialist owners. |
| FR-650 `fillers.md` (2,736 chars; **13 placeholders**) and FR-740 `spoken-disfluency.md` (4,922 chars; **25 placeholders**) | FR-650 distinguishes discourse particles and fillers; FR-740 covers hesitation, repetition, self-repair, reformulation, interruption, fillers and prosody. | Preserve the lexical/discourse function of particles separately from speech-planning disfluencies. FR-740 may cross-link FR-650, but should not absorb its entire inventory. |

### 26.4 Content-integrity finding — placeholder tokens

The 17 inspected files contain **471 literal placeholder tokens**: 101 across the two unmapped source pages (`ne-dropping.md`: 14; `pronouns-indefinite.md`: 87) and 370 across 15 canonical owners. The largest concentrations are `ne-expletif.md` (64), `articles-after-negation.md` (51), `multiple-negation.md` (47), `negation-scope.md` (44) and `negation.md` (42). These are literal `§§MDEMPH…§§` occurrences, not estimates of missing words.

The overview pages have substantial unique pedagogical structure, but the damaged examples prevent a reliable line-by-line migration check. Several canonical destinations are also heavily placeholder-damaged, so the presence of a canonical owner does not prove that the explanation or examples are editorially complete.

### Key distinctions and migration controls

- Ordinary `ne...pas` negation, omission of *ne* in spoken French, *ne explétif* and restrictive `ne...que` are four different phenomena.
- Omission of *ne* does not automatically remove negative force; identify the remaining negative operator and the construction before interpreting polarity.
- Keep FR-422 and FR-644's overlapping remit explicit. Do not duplicate the same rule and examples in both owners without a deliberate pedagogical distinction.
- Negative pronouns (FR-414) are a subset of the broader indefinite-pronoun system (FR-188); *personne* also has a non-negative noun use.
- Multiple negative elements (FR-683) and semantic scope (FR-693) are not interchangeable.
- Article change after negation (FR-087) has conditions and exceptions; it is not a universal mechanical replacement rule.
- Distinguish standard spoken French (FR-639), informal register (FR-642), phonetic reductions (FR-645), channel comparison (FR-652), discourse particles/fillers (FR-650) and disfluency (FR-740).
- Preserve the Ukrainian contrast and listening-oriented algorithms only after recovering obscured examples from authoritative sources or recoverable history. Do not infer missing French forms from placeholder tokens.
- No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 27. Content-level comparison — complex sentences, subordination, relatives and reported speech

This integrated pass compared five unmapped source pages with the relevant canonical owners across coordination, finite and infinitive subordination, relative clauses, temporal clauses and reported speech. It is a disposition audit only: the presence of a canonical owner does not establish that unique legacy content has already been migrated.

### 27.1 Scope and content-integrity evidence

| Unmapped source page | Size | Literal placeholder tokens | Main content observed |
|---|---:|---:|---|
| `complex-sentences.md` | review (retained as hub) | FR-463–494; FR-056 | Retain as the overview of complex-sentence architecture, not a single-topic duplicate. Added navigation to coordination, complement and circumstantial subordination, relative clauses, tense/mood selection and punctuation owners. |
| `subordination.md` | review (retained as hub) | FR-475–494; FR-511 | Retain as the focused overview of subordination, distinct from the broader complex-sentence architecture page. Added navigation to complement, circumstantial, relative, tense/mood and infinitive-subordination owners. |
| `relative-clauses.md` | deprecated | `relative-clause-structure.md` (FR-492); `defining-relatives.md` (FR-493); `nonrestrictive-relatives.md` (FR-494); `relative-antecedent.md` (FR-505–506) | Split structure, defining/explanatory interpretation and antecedent/reference diagnostics into their dedicated owners. FR-492 now links the other owners; the legacy route has one destination to the structural overview. |
| `indirect-speech.md` | review (retained as hub) | FR-611, FR-614–619, FR-057, FR-610, FR-620, FR-436 | Retain as the top-level orientation page: the QA inbound-reference audit found 42 references from 595 corpus files. Added explicit routes to the focused owners rather than redirecting this widely used overview to a single narrow topic. |
| `temporal-conjunctions.md` | deprecated | `time-clauses.md` (FR-482) | Consolidated the future/future-anterior contrast, non-automatic *imparfait* after *pendant que*, *avant que / après que* mood distinction, temporal vs conditional *quand / si* and *depuis que* perspective into FR-482. The legacy route has one destination. |

The five unmapped pages contain **977 literal `§§MDEMPH…§§` tokens** in total. This is a count of visible placeholder tokens, not a count of missing words. The density is especially high in the long subordination and relative-clause overviews. Their examples and learner-facing contrasts cannot be treated as verified or migration-ready until the obscured forms are recovered from reliable sources or recoverable history.

### 27.2 Complex-sentence overview and coordination

| Canonical owner | Content observed | Disposition |
|---|---|---|
| FR-463–FR-474 `coordination.md` (15,475 chars; 943 lines; 266 placeholders) | Detailed coverage of coordination, juxtaposition, shared constituents, `et/ou/mais/donc/or/ni/car`, clause independence and the contrast with subordination. | This is the specialist owner for coordination. Preserve the distinction among coordination, subordination and juxtaposition; do not duplicate the full conjunction inventory in a second article. |
| FR-475–FR-477 `subordinate-after-verb.md`, `subordinate-after-adjective.md`, `subordinate-after-noun.md` | Separate complement-clause environments selected by verbs, adjectives and nouns. | Keep valency/selection environments distinct. A general `complétive` overview may introduce them, but must not replace their governing-head diagnostics. |
| FR-511 `infinitive-subordination.md` | Distinguishes infinitival dependent predication from finite subordinate clauses, including subject relations, infinitive complements and the boundary with verbal periphrases. | Retain as a separate non-finite layer. Do not fold infinitive subordination into the finite-clause overview or treat every V + infinitive as the same construction. |
| FR-056 `complex-sentence-punctuation.md` | Dedicated punctuation owner, separate from clause classification. | Keep punctuation as a cross-cutting specialist topic rather than assigning all punctuation content to the complex-sentence overview. |

`complex-sentences.md` is a useful short navigational/learning synthesis, not a missing single canonical topic. Its coordination, complement, relative, temporal, conditional, tense/mood and punctuation material should link to the relevant specialist owners. Preserve its practical sequence for parsing a long sentence if that diagnostic is not already present elsewhere; avoid reproducing each specialist rule.

### 27.3 Subordination overview — stale in-body ID labels

The long `subordination.md` overview has genuine synthesis value, but its internal `FR-475`–`FR-484` headings are **not reliable current taxonomy references**. They do not match the current matrix assignments:

| Legacy heading inside `subordination.md` | Current matrix assignment | Finding |
|---|---|---|
| FR-475 — what subordination is | FR-475 = subordinate after a verb | Overview heading, not the canonical owner label. |
| FR-476 — main types of subordinate clauses | FR-476 = subordinate after an adjective | Overview heading, not the canonical owner label. |
| FR-477 — relative clauses | FR-477 = subordinate after a noun | Relative-clause material belongs with FR-492–FR-499. |
| FR-478 — conditional clauses with `si` | FR-478 = cause | Misaligned label; condition is FR-481. |
| FR-479 — causal clauses | FR-479 = consequence | Misaligned label; cause is FR-478. |
| FR-480 — result clauses | FR-480 = purpose | Misaligned label; consequence is FR-479. |
| FR-481 — purpose clauses | FR-481 = condition | Misaligned label; purpose is FR-480. |
| FR-482 — opposition | FR-482 = temporal clauses | Misaligned label; opposition is FR-483. |
| FR-483 — concession | FR-483 = opposition | Misaligned label; concession is FR-484. |
| FR-484 — condition and time | FR-484 = concession | Mixed legacy section; condition/time require their own current owners. |

Do not use these embedded labels as evidence for canonical ownership or bulk-edit `canonical_ids` from them. The actual specialist destinations are FR-478 `cause.md`, FR-479 `consequence.md`, FR-480 `purpose.md`, FR-481 `condition.md`, FR-482 `time-clauses.md`, FR-483 `opposition.md`, FR-484 `concession.md`, and FR-485–FR-488 for comparison, manner, restriction and quantity. FR-489–FR-491 separately own tense selection, mood selection and temporal relations between subordinate clauses.

Recommended disposition: retain `subordination.md` as a concise system map only if its cross-category diagnostic and Ukrainian learner pathway remain useful after deduplication. Split any unique rule/example by grammatical function into its real canonical owner. Remove or correct stale in-body FR labels only in a separately approved content migration; this audit does not alter article text.

### 27.4 Relative clauses — split by structural dimension

The 19,280-character `relative-clauses.md` is substantially broader than any one canonical relative article. It contains distinct layers that should remain distributed:

| Canonical owner | Responsibility to preserve from the overview |
|---|---|
| FR-492 `relative-clause-structure.md` | Clause boundary, relative marker, antecedent and the structural relation between the relative and its host. |
| FR-493 `defining-relatives.md` | Restrictive identification of the antecedent; no comma-based parenthetical reading. |
| FR-494 `nonrestrictive-relatives.md` | Supplementary information and punctuation, contrasted with defining relatives. |
| FR-495–FR-499 `relative-qui.md`, `relative-que.md`, `relative-dont.md`, `relative-ou.md`, `relative-lequel.md` | The internal grammatical function and selection conditions of each relative form. |
| FR-505 `relative-antecedent.md` | Antecedent vs referent, remote dependencies and referent identification. |
| FR-506 `multiple-antecedents-relative.md` | Ambiguous or coordinated antecedents, agreement clues and restructuring to remove ambiguity. |
| FR-686 `nested-relative-clauses.md` | Nested relative structures, where the overview's discussion of embedded clauses adds material beyond a simple antecedent/marker explanation. |

The source's strongest reusable material is its diagnostic sequence: identify the relative clause, determine the marker's function inside it, locate the antecedent, then test the referent and possible competing antecedents. Preserve the contrasts involving `ce qui/ce que/ce dont`, prepositions, `dont` without duplicated `de`, and the difference between antecedent and grammatical function. Do not collapse all these dimensions into FR-492 or assign every relative-pronoun ID to the overview.

### 27.5 Reported speech — composite legacy guide vs specialist owners

`indirect-speech.md` has a broad teaching sequence, but its embedded labels FR-485–FR-494 are stale and collide with current subordinate-clause IDs. For example, its “FR-488 — indirect questions” is not current FR-488 (quantity clauses); indirect questions are FR-612. Its internal sequence should be treated as legacy section numbering, not canonical evidence.

| Canonical owner | Responsibility |
|---|---|
| FR-611 `reported-narrative.md` | Integration of reported statements/narrative into the reporting clause. |
| FR-612 `indirect-question.md` | Yes/no `si`, interrogative words and embedded question word order. |
| FR-613 `indirect-command-request.md` | Orders and requests; `de + infinitif` vs `que + subjonctif`, including subject relations. |
| FR-614 `reported-speech-sequence-of-tenses.md` | Temporal perspective and sequence of tenses; not a mechanical tense-substitution table. |
| FR-615 `reported-speech-pronoun-shift.md` | Person/reference shifts determined by discourse participants, not automatic replacement of `je`. |
| FR-616–FR-617 `reported-speech-time-markers.md`, `reported-speech-place-markers.md` | Time and spatial deixis relative to the new reporting centre. |
| FR-618 `reported-speech-conditionnel.md` | Future viewed from a past reference point, distinguished from conditional meaning. |
| FR-619 `reported-speech-modality.md` | Preservation and adjustment of epistemic/deontic modality and its source. |

Recommended disposition: retain a concise reported-speech overview as a gateway and preserve the transformation algorithm, direct/indirect contrast, free-indirect-discourse note and integrated learner exercises only where they add value beyond FR-611–FR-619. Split indirect questions and commands to FR-612/613; do not bury them in the narrative owner. Keep direct-speech punctuation in FR-057 and quotation typography in FR-620 rather than treating punctuation as a reported-speech tense rule.

### 27.6 Temporal conjunctions — one inventory, several separate grammatical decisions

`temporal-conjunctions.md` substantially overlaps FR-482 `time-clauses.md`, but the unmapped page is a fuller conjunction inventory and temporal-relation explanation. Consolidate its unique contrasts for `quand/lorsque`, `dès que/aussitôt que`, `pendant que`, `avant que`, `après que` and `depuis que` into FR-482 after checking examples and the indicative/subjunctive claims.

Do not collapse adjacent decisions into the conjunction article:
- FR-489 owns selection of tense in a subordinate clause;
- FR-490 owns indicative/subjunctive selection;
- FR-491 owns temporal relations between subordinate clauses;
- FR-481 owns conditional `si`, while FR-612 owns interrogative `si`;
- FR-421 owns *ne explétif*, which may occur in a temporal clause after `avant que` but is not itself a temporal conjunction rule.

The overview's warning that a conjunction does not mechanically determine one tense is useful and should be retained. The distinction between temporal `si`-free clauses, conditional `si` and interrogative `si` should remain explicit.

### 27.7 Consolidated disposition and migration controls

1. Keep `complex-sentences.md` as a short navigation/synthesis layer only if its parsing algorithm adds value; otherwise distribute its unique examples and link to specialist owners.
2. Reduce `subordination.md` to a map of finite complement, relative and circumstantial clauses; correct its stale in-body FR labels only during an explicitly approved migration.
3. Distribute `relative-clauses.md` across FR-492–FR-499, FR-505/506 and FR-686 by structural function; preserve the diagnostic algorithm and Ukrainian contrasts.
4. Reduce `indirect-speech.md` to a gateway and move unique question, command, tense, person and deixis content to FR-612–FR-619; retain punctuation/quotation in their own owners.
5. Consolidate `temporal-conjunctions.md` into FR-482 without absorbing FR-489–FR-491 or FR-421.
6. Recover obscured examples before claiming content migration complete. Do not infer missing French forms from placeholder tokens.
7. Do not change article bodies/frontmatter, canonical IDs, routes or redirects, and do not delete or rename source files as part of this audit-only pass.

No article body, frontmatter, canonical ID, route or redirect was changed. No file was deleted or renamed.


## 28. Content-level comparison — direct speech, quotation and reported-speech specialists

### 28.1 Scope and source-integrity inventory

This integrated pass compares three unmapped overview pages, the composite reported-speech guide, both punctuation destinations, and the nine specialist reported-speech pages. The matrix and taxonomy were read before disposition; all inspected article bodies were compared by their actual frontmatter, section structure and remaining visible content rather than by filename alone.

| File | Role | Characters | Lines | Literal `§§MDEMPH…§§` tokens |
|---|---|---:|---:|---:|
| `direct-speech.md` | Unmapped direct-speech overview | 2,854 | 100 | 31 |
| `quotation.md` | review; canonical owner FR-610 | `quotation.md` (FR-610); related punctuation owners FR-057 and FR-620 | Retain as the live FR-610 citation article; punctuation and typography remain under their separate canonical owners. It is not an orphan. |
| `quoting.md` | deprecated | `quotation.md` (FR-610) | Its direct/integrated quotation examples and the warning against silently adapting a literal quote are now preserved in FR-610; punctuation remains under FR-620/FR-057. |
| `indirect-speech.md` | review (retained as hub) | FR-611, FR-614–619, FR-057, FR-610, FR-620, FR-436 | Retain as the top-level orientation page: the QA inbound-reference audit found 42 references from 595 corpus files. Added explicit routes to the focused owners rather than redirecting this widely used overview to a single narrow topic. |
| `direct-indirect-speech-punctuation.md` | FR-057 | 2,054 | 71 | 0 |
| `quotation-punctuation.md` | FR-620 | 2,879 | 111 | 15 |
| `reported-narrative.md` | FR-611 | 2,784 | 114 | 28 |
| `indirect-question.md` | FR-612 | 2,410 | 127 | 30 |
| `indirect-command-request.md` | FR-613 | 2,560 | 115 | 30 |
| `reported-speech-sequence-of-tenses.md` | FR-614 | 1,884 | 67 | 7 |
| `reported-speech-pronoun-shift.md` | FR-615 | 2,073 | 72 | 19 |
| `reported-speech-time-markers.md` | FR-616 | 1,691 | 74 | 9 |
| `reported-speech-place-markers.md` | FR-617 | 1,800 | 68 | 13 |
| `reported-speech-conditionnel.md` | FR-618 | 1,690 | 67 | 13 |
| `reported-speech-modality.md` | FR-619 | 1,911 | 71 | 11 |
| **Total** | **15 bodies** | **55,201** | **1,950** | **431** |

The placeholder tokens are literal source markers, not recoverable text or a count of missing words. They obscure examples and sometimes the grammatical forms needed to verify the claims. The clean FR-057 page is the exception; FR-620 and every other inspected page except FR-057 contain placeholders. Recover examples from reliable source history or authoritative material before asserting that affected examples have been checked or migrated. Do not infer French forms from token positions.

### 28.2 Distinct content layers — do not collapse them into one article

**Direct speech (`direct-speech.md`).** The useful core is the independent perspective of the quoted speaker: quoted first/second person, temporal and spatial deixis, authorial frame vs quoted utterance, and the distinction between a full utterance and quotation marks used for a word or metalinguistic expression. Its algorithm (locate the author frame, identify the quoted speaker, resolve pronouns/deixis from that speaker's centre, and only then transform to indirect speech) is a good gateway diagnostic. It is not a punctuation-only duplicate of FR-057 or FR-620. Keep this synthesis associated with the direct-speech canonical topic once the ID discrepancy in §28.3 is resolved.

**Quotation (`quotation.md`, `quoting.md`).** The longer page distinguishes autonomous verbatim quotation, syntactically embedded quotation, nested quotation, authorial framing and quotation vs reported content. The short `quoting.md` largely repeats the same distinction and a five-step procedure; it does not establish a separate canonical learning unit. Preserve the longer page's unique discussion of quotation as a syntactic/discourse operation, including nested quotation and the difference between quoted source and reporting author. The short guide is a consolidation candidate only after checking whether any non-duplicated example or instruction survives placeholder recovery.

**FR-057 — direct/indirect speech punctuation.** This page owns the boundary between authorial frame and quoted block, French guillemets/dashes, colon introduction, and the absence of quotation marks when reported content is syntactically embedded. Its short diagnostic sequence explicitly says to decide direct vs indirect speech first, then check punctuation, and analyze tense/pronouns separately. Keep it as the cross-cutting punctuation owner; do not absorb reported-speech transformations into it.

**FR-620 — quotation punctuation.** This is the more typographic owner: colon before a full quotation, guillemets, spacing, authorial words after a quotation, punctuation inside/outside the quoted material, nested quotation marks and question/exclamation punctuation. Keep typography and punctuation here, distinct from the syntactic/discourse distinction in the direct-speech overview and from FR-057's direct-vs-indirect boundary. Check the exact punctuation examples against an authoritative French editorial style before closure; 15 placeholders currently obstruct that check.

**Reported speech.** Keep a concise `indirect-speech.md` gateway only if it preserves the integrated transformation procedure, direct/indirect minimal pairs, free indirect discourse, Ukrainian learner contrasts and integrated exercises. The individual rules belong to the focused owners below:
- FR-611: integration of reported statements/narrative, reference resolution, temporal perspective, deixis and modality as an integrated narrative task.
- FR-612: embedded yes/no questions with interrogative `si`, interrogative words and embedded word order; distinguish interrogative `si` from conditional `si`.
- FR-613: reported orders/requests, including `de + infinitif` vs `que + subjonctif`, determined by verb government and the identity of the actor.
- FR-614: sequence of tenses and temporal relations after a past reporting verb; avoid a mechanical replacement table.
- FR-615: personal and possessive pronoun/reference shifts; resolve referents rather than replacing every `je` automatically.
- FR-616: temporal deixis (e.g. `aujourd’hui/demain/hier/maintenant`) relative to the new reporting centre; shifts are contextual, not obligatory substitutions.
- FR-617: spatial deixis and motion verbs (`ici/là/venir/aller`) relative to speaker, addressee and narrator locations.
- FR-618: `conditionnel` as future viewed from a past reference point, distinguished from conditional meaning.
- FR-619: preservation and adjustment of epistemic/deontic modality and its source; do not turn a reported possibility or obligation into an unqualified fact.

The composite guide contains useful content beyond the narrow specialist pages: free indirect discourse, a seven-step transformation algorithm, integrated minimal pairs, Ukrainian contrasts, common-error diagnostics and practice. Retain these only in a concise navigation/overview article where they are not already reproduced in the specialist owners. Its FR-485–FR-494 headings are stale legacy numbering, not current canonical IDs.

### 28.3 Canonical-ID conflict: FR-609 and FR-610 must be reconciled before assignment

A direct comparison of `docs/grammar_taxonomy_canonical.md` and the generated `docs/canonical_topic_article_matrix.md` exposes a significant inconsistency:

| ID | Canonical taxonomy label | Current generated matrix destination |
|---|---|---|
| FR-609 | Пряма мова | `number-quantifier-agreement.md` |
| FR-610 | Цитування | `approximate-quantity-agreement.md` |
| FR-611 | Непряма розповідь | `reported-narrative.md` |
| FR-612 | Непряме питання | `indirect-question.md` |
| FR-613 | Непрямий наказ / прохання | `indirect-command-request.md` |
| FR-614–FR-619 | Reported-speech specialist topics | Corresponding specialist pages listed above |
| FR-620 | Пунктуація цитування | `quotation-punctuation.md` |

The frontmatter confirms that `direct-speech.md`, `quotation.md` and `quoting.md` currently have empty `canonical_ids`; they are not current matrix destinations. The generated matrix assigns FR-609/610 to quantity-agreement pages even though the taxonomy catalog labels those IDs as direct speech and quotation. Therefore:
1. Do not assign FR-609 or FR-610 to direct-speech/quotation files based on the taxonomy label alone.
2. Do not treat the quantity-agreement pages as linguistically owning direct speech/quotation merely because they currently occupy the generated matrix rows.
3. Reconcile the source-of-truth taxonomy, the two quantity-agreement article frontmatters and the matrix-generation pipeline in a separately scoped taxonomy correction. Then regenerate and verify the matrix before assigning IDs or editing article frontmatter.
4. The current matching rows FR-611–FR-620 and FR-057 can be used as current destinations, subject to the normal content review; the FR-609/610 collision is an explicit exception.

This also corrects the earlier reverse-audit shorthand in §15 that described FR-609/610 as already established quotation owners. The taxonomy names them that way, but the generated matrix currently does not.

### 28.4 Stale in-body labels in the composite guide

The legacy `indirect-speech.md` headings FR-485–FR-494 describe the following material: direct speech, indirect speech, reported statements, indirect questions, sequence of tenses, pronouns, time/place deixis, commands/requests, punctuation/free indirect discourse, and a transformation algorithm. These labels collide with current canonical assignments elsewhere in the catalog and matrix; they must not be interpreted as current IDs.

The correct current destinations are FR-611–FR-619 for reported-speech content, FR-057 for direct/indirect punctuation, and FR-620 for quotation punctuation. Free indirect discourse and the integrated transformation algorithm should be retained as synthesis where they add value; do not invent a new canonical ID or repurpose an unrelated one. Remove/correct legacy labels only in a separately approved content migration.

### 28.5 Consolidated disposition and migration controls

1. Preserve `direct-speech.md` as a direct-speech overview/gateway candidate; its key contribution is speaker-centred reference and deixis, not just punctuation. Resolve the FR-609 catalog/matrix collision before adding a canonical ID.
2. Preserve unique content in `quotation.md`; treat `quoting.md` as a likely duplicate/consolidation candidate, not a separate canonical topic. Resolve FR-610 before any ID assignment.
3. Keep FR-057 and FR-620 separate: the former owns direct-vs-indirect punctuation boundaries; the latter owns quotation typography and punctuation.
4. Keep FR-611–FR-619 as specialist owners. Retain a shorter `indirect-speech.md` only for its integrated procedure, free-indirect-discourse note, Ukrainian contrasts and exercises that are not already present elsewhere.
5. Correct the earlier §15 shorthand: FR-609/610 are taxonomy labels but currently map to quantity-agreement files in the generated matrix. Treat this as a taxonomy/matrix consistency defect requiring its own approved repair.
6. Recover the 431 obscured literal placeholders from reliable material before content migration or linguistic sign-off. No missing French form should be guessed.
7. No article body, frontmatter, canonical ID, route or redirect was changed in this audit pass. No file was deleted or renamed.



## 29. Root-cause investigation — FR-609/FR-610 canonical-ID collision

### 29.1 Source-of-truth and historical verification

The live catalog is unambiguous in the current branch:

- FR-609 = Пряма мова
- FR-610 = Цитування
- FR-611 onward = reported-speech topics

This is not a recent taxonomy rename. The same FR-609/FR-610 labels are present in `docs/grammar_taxonomy_canonical.md` at both original article-addition commits:
- `66386dd12b` — `Add FR-609 article: agreement after quantity expressions` (2026-09-26)
- `7fb594d0e9` — `Add FR-610 article: approximate quantity agreement` (2026-09-26)

The quantity articles were therefore created with IDs that already belonged to direct speech and quotation in the catalog. The catalog did not subsequently repurpose those IDs.

### 29.2 Generator diagnosis

The generator is behaving as implemented, not misparsing the taxonomy:

- `scripts/generate-canonical-matrix.mjs` reads the live catalog IDs from `docs/grammar_taxonomy_canonical.md`.
- It scans `src/content/fr/*.md` and reads each article's `canonical_ids` frontmatter.
- It emits the matrix rows by joining those two inputs.
- `scripts/lib/canonical-coverage.mjs` parses the live catalog and frontmatter IDs; it does not infer ownership from titles or article content.

Consequently, the generated matrix faithfully exposes incorrect frontmatter assignments. There is no evidence of a generator defect or stale generated output. Changing the generator would conceal, not repair, the source-data error.

### 29.3 Article-level ownership evidence

| Article | Current ID | Content responsibility | Disposition |
|---|---|---|---|
| `number-quantifier-agreement.md` | FR-609 | Agreement with `la plupart`, `beaucoup de`, `une partie de`, `une majorité de`, `la moitié de`, `un groupe de` | FR-609 is invalid for this article. Its material overlaps the existing FR-549 `quantity-agreement.md`; keep it outside the canonical matrix pending content-level deduplication/ownership review. |
| `approximate-quantity-agreement.md` | FR-610 | Agreement in `environ`, `près de`, `plus d’un`, `moins de`, `une trentaine de`, `le nombre de` | FR-610 is invalid for this article. Its scope is a specialized agreement treatment adjacent to FR-572 `approximate-quantity.md`; retain it as an unmapped review article pending content-level consolidation. |
| `direct-speech.md` | none | Speaker-centred perspective, pronoun/deixis interpretation, authorial frame vs quoted utterance | Content responsibility matches FR-609. |
| `quotation.md` | review; canonical owner FR-610 | `quotation.md` (FR-610); related punctuation owners FR-057 and FR-620 | Retain as the live FR-610 citation article; punctuation and typography remain under their separate canonical owners. It is not an orphan. |
| `quantity-agreement.md` | FR-549 | General agreement with quantitative groups | Existing canonical owner; do not create a duplicate mapping from the overlapping FR-609 article. |
| `approximate-quantity.md` | FR-572 | Approximate-quantity expressions and their forms/meaning | Existing canonical owner; do not create a duplicate mapping from the overlapping FR-610 article. |

The current direct-speech and quotation articles are review-status content and contain unresolved literal placeholders (31 and 26 respectively, as recorded in §28). Assigning canonical ownership does not constitute linguistic sign-off; those examples still require recovery and review.

### 29.4 Recommended narrowly scoped correction

The evidence supports a frontmatter-only ownership repair, followed by regeneration of the matrix:

1. Remove the erroneous `FR-609` from `number-quantifier-agreement.md` and erroneous `FR-610` from `approximate-quantity-agreement.md`; leave both articles present and review-status, without assigning them replacement canonical IDs at this stage.
2. Assign `FR-609` to `direct-speech.md` and `FR-610` to `quotation.md`.
3. Regenerate `docs/canonical_topic_article_matrix.md` using the existing script; do not hand-edit the generated output.
4. Run canonical coverage tests/audits and verify exactly one destination for each of FR-609 and FR-610, with no duplicate or missing canonical IDs introduced.
5. Keep this correction in a separate narrowly scoped branch/PR. Do not add article-body edits, recover placeholders, consolidate the quantity articles, change routes, or merge either PR as part of this correction.

### 29.5 Scope and status

This investigation confirms a source-data ownership error introduced when the two quantity-agreement articles were first added, not a taxonomy change or matrix-generator bug. The recommended frontmatter correction has **not** been applied in this audit pass. No source article, frontmatter, canonical ID, generated matrix, route or redirect has been modified by this investigation.

---

## 29. Source-history recovery update — 2026-11-30

The 431 literal placeholder occurrences enumerated in §28 were recoverable from Git history. A separate draft PR now restores the original article bodies:

- [PR #7 — Recover 431 historical placeholders in French speech and quotation content](https://github.com/ClippyFirst/French-Grammar/pull/7)
- 14 damaged article bodies restored from their clean historical source commits.
- All 431 literal `§§MDEMPH<number>§§` tokens in the §28 inventory are absent from the restored branch versions.
- Current `main` frontmatter was preserved; only article bodies were restored.
- FR-057, which had no placeholders, was not changed.
- No canonical IDs, routes, redirects, taxonomy or article statuses were changed.

**Disposition update:** the §28 source-integrity blocker is resolved at the text-recovery level, pending review and integration of PR #7. It is not yet resolved at the linguistic/editorial level. Historical text must still be checked against current authoritative references, examples and variety/register conventions.

**Remaining content work after recovery:**
1. Fresh linguistic review of all 14 recovered bodies; historical recovery is not proof of correctness.
2. Retain the in-body FR-609 mention in `reported-narrative.md` as a related-topic cross-reference to direct speech; see §32. The earlier suggestion to correct or remove it is withdrawn.
3. Compare the recovered composite `indirect-speech.md` overview against FR-611–FR-619 and distribute only unique learner-facing explanations, diagnostics and Ukrainian contrasts.
4. Compare the restored `quotation.md` and `quoting.md` bodies with FR-057 and FR-620; retain the syntactic/discourse distinction and nested/source-attribution material without duplicating punctuation rules.
5. Verify all internal links and rendered routes after restoration; no route or redirect decision is included in PR #7.
6. Keep PR #5 (audit), PR #6 (canonical ownership), and PR #7 (historical text recovery) separate; none is merged by this update.

This addendum records branch evidence as of the stated date. It does not change the historical findings above or certify the affected articles as publication-ready.

---

## 30. Question-cluster source-history recovery update — 2026-11-30

The placeholder-damaged question overview and its 15 canonical owner pages were recoverable from the clean pre-corruption source commit. A separate draft PR now restores the affected bodies:

- [PR #8 — Recover 475 historical placeholders in French question content](https://github.com/ClippyFirst/French-Grammar/pull/8)
- 16 article bodies restored: `questions.md` plus the 15 canonical owners FR-424–FR-438.
- All 475 literal `§§MDEMPH<number>§§` tokens listed in §24 were absent from the restored branch versions.
- Current `main` frontmatter was preserved; only article bodies were restored from the clean historical commit.
- No canonical IDs, routes, redirects, taxonomy or editorial statuses were changed.

**Disposition update:** the §24 source-integrity blocker is resolved at the text-recovery level, pending review and integration of PR #8. It is not resolved at the linguistic/editorial level. The 15 canonical owner pages still require a fresh coverage review against their topic scope, Ukrainian learner contrasts and the broad `questions.md` overview.

**Remaining work after recovery:**
1. Verify that each FR-424–FR-438 page fully covers its assigned canonical topic; recovery restores the historical body but does not prove topic completeness.
2. Reconcile the 343-placeholder overview with the 15 canonical pages. Retain only unique synthesis, navigation and diagnostics; do not assign all 15 IDs to `questions.md`.
3. Check overlap boundaries for FR-436 indirect questions and FR-437 spoken questions against adjacent reported/colloquial question owners.
4. Verify restored examples, punctuation and register claims against authoritative French references.
5. Check internal links and rendered routes after restoration.

PR #8 remains separate from PR #5 (audit), PR #6 (FR-609/610 ownership), and PR #7 (reported-speech/quotation recovery). None is merged by this update.


---

## 30. Historical source recovery update — extraction and utterance clusters (2026-11-30)

A second recovery PR now restores the extraction and nominal/verbless-utterance cluster:

- [PR #9 — Recover historical French extraction and utterance text](https://github.com/ClippyFirst/French-Grammar/pull/9)
- Nine article bodies restored from the clean pre-placeholder revision `d9d3fca5e16b5154882056d1bbcb0aec04ae16a9`.
- **326** literal placeholder occurrences removed across the nine files.
- All nine files were read back with zero remaining `§§MDEMPH<number>§§` tokens; their current `main` frontmatter was preserved exactly.
- The PR changes no canonical IDs, article statuses, routes, redirects, taxonomy or filenames.

Together with PR #7, the two recovery branches now restore **757 placeholder occurrences across 23 audited article bodies** (431 in the speech/quotation cluster and 326 in the extraction/utterance clusters). This is a source-integrity recovery milestone only. PRs #7 and #9 remain separate draft PRs; the affected articles still require linguistic/editorial review, content-overlap decisions and rendered-route checks. Do not mark the topics verified or publication-ready from historical recovery alone.



---

## 31. Historical source recovery update — question content (2026-11-30)

A third recovery PR now restores the broad French question overview and its focused canonical owners:

- [PR #8 — Recover 475 historical placeholders in French question content](https://github.com/ClippyFirst/French-Grammar/pull/8)
- 16 article bodies restored from the clean historical revision `d9d3fca5e16b5154882056d1bbcb0aec04ae16a9`.
- **475** literal placeholder occurrences removed.
- Read-back checks confirm zero remaining tokens in all 16 branch versions and exact preservation of current `main` frontmatter.
- No canonical IDs, routes, redirects, taxonomy, article status or metadata were changed.

Together, PRs #7, #8 and #9 restore **1,232 placeholder occurrences across 39 audited article bodies**. All three remain draft and unmerged. This resolves the identified source-text corruption in the speech/quotation, question, extraction and nominal-utterance clusters at the recovery-branch level only. Linguistic review, overlap disposition, internal-link validation and rendered-route checks remain separate work; no publication-readiness claim follows from restoration.



## 32. Clarification — FR-609 reference in reported-narrative.md (2026-11-30)

The in-body `FR-609` occurrence in `reported-narrative.md` is located only in its `Пов'язані теми` list alongside FR-614–FR-619. The live taxonomy identifies FR-609 as **Пряма мова** and FR-611–FR-619 as the indirect/reported-speech cluster. Because direct speech is a legitimate contrastive counterpart to reported narrative, this occurrence is a related-topic cross-reference, not a claim that FR-609 owns reported narrative. **Retain it as a cross-reference; do not remap or delete it as an ownership ID.** The earlier suggestion to remove it as stale is withdrawn. This does not change the article's `review` status or resolve its orphan disposition.



---

## 33. Historical source recovery update — negation and subordination clusters (2026-11-30)

A fourth recovery PR now restores the remaining inspected negation/spoken-language and complex-sentence/subordination bodies:

- [PR #10 — Recover historical French negation and subordination text](https://github.com/ClippyFirst/French-Grammar/pull/10)
- 21 article bodies restored from the clean pre-placeholder revision `d9d3fca5e16b5154882056d1bbcb0aec04ae16a9`.
- **1,255** literal placeholder occurrences removed: 471 across 17 negation/spoken-language files and 784 across the four remaining complex-sentence/subordination overview files.
- `indirect-speech.md` (193 tokens) is excluded from PR #10 because it was already restored in PR #7.
- Read-back confirms zero remaining tokens in all 21 branch versions and exact preservation of current `main` frontmatter.
- No canonical IDs, article statuses, routes, redirects, taxonomy or filenames were changed.

Together, PRs #7–#10 restore **2,487 placeholder occurrences across 60 audited article bodies**. All four recovery PRs remain draft and unmerged. This is source-integrity recovery only: the negation and subordination claims still need linguistic review, stale embedded taxonomy labels need a separate disposition, and no overview migration, redirect, route change or status upgrade is authorized by these recovery branches.

---

## 34. Historical source recovery update — remaining inspected content clusters (2026-11-30)

A fifth recovery PR now restores the remaining inspected French content bodies not already covered by PR #10:

- [PR #11 — Recover 1,959 historical placeholders across 51 French articles](https://github.com/ClippyFirst/French-Grammar/pull/11)
- 51 unique article bodies restored from clean pre-corruption source snapshots.
- **1,959** literal placeholder occurrences removed.
- 17 files overlapping PR #10 were removed from PR #11's diff and remain covered only by PR #10.
- All 51 retained files were read back with zero remaining `§§MDEMPH<number>§§` tokens.
- Current `main` frontmatter was preserved; no canonical IDs, routes, redirects, taxonomy, filenames or article statuses changed.

Together, PRs #7–#11 now restore **4,446 placeholder occurrences across 111 unique article bodies**:
- PR #7: 431 across 14 bodies.
- PR #8: 475 across 16 bodies.
- PR #9: 326 across 9 bodies.
- PR #10: 1,255 across 21 bodies.
- PR #11: 1,959 across 51 bodies.

All five recovery PRs remain draft and unmerged. A pairwise diff audit confirms that PRs #7–#11 have no overlapping changed files. This resolves the inspected source-text corruption at the recovery-branch level only. It does not certify the restored articles linguistically, settle their overlap/disposition, verify rendered routes, or authorize status upgrades. The French PR workflow does not currently run on pull requests, so runtime/build verification remains outstanding.


## 33. Historical source recovery update — negation, spoken French and subordination (2026-11-30)

Two further disjoint recovery PRs now cover the negation/register and broader syntax clusters:

- [PR #10 — Recover historical French negation and subordination text](https://github.com/ClippyFirst/French-Grammar/pull/10): 21 article bodies, **1,255** placeholders removed. All 21 branch files read back with zero tokens and exact preservation of current `main` frontmatter.
- [PR #11 — Recover 1,959 historical placeholders across 51 French articles](https://github.com/ClippyFirst/French-Grammar/pull/11): 51 article bodies, **1,959** placeholders removed. Its description records zero remaining tokens, exact frontmatter preservation and a diff restricted to the 51 article files.

PRs #7–#11 now cover **111 unique article bodies and 4,446 placeholder occurrences** (431 + 475 + 326 + 1,255 + 1,959). The five recovery PRs have disjoint file sets. All remain draft and unmerged; French CI/build/render checks have not run on their exact heads. Historical source restoration removes the identified marker corruption but does not establish linguistic accuracy, ownership, source currency, internal-link integrity or publication readiness. Keep article review statuses unchanged until those separate checks are complete.



## 34. Stale in-body taxonomy-label correction checkpoint (2026-11-30)

The two overview pages identified in §§27.3 and 27.5 have now had their misleading embedded ID prefixes removed on their respective recovery branches:

- [PR #7](https://github.com/ClippyFirst/French-Grammar/pull/7): removed the 10 legacy FR-485–FR-494 prefixes from `indirect-speech.md`. These IDs now belong to subordinate-clause and relative-clause topics, not reported speech.
- [PR #10](https://github.com/ClippyFirst/French-Grammar/pull/10): removed the 10 legacy FR-475–FR-484 prefixes from `subordination.md`. The old heading sequence did not match the current taxonomy assignments.

The descriptive headings and current frontmatter remain intact; no `canonical_ids`, taxonomy rows, routes or redirects were changed. `relative-clauses.md` retains FR-505/FR-506 in-body headings because those labels do match the live taxonomy; they remain topical references, not proof that the overview owns every relative-clause ID. `complex-sentences.md` and `temporal-conjunctions.md` had no corresponding stale FR-prefixed headings.

These corrections remove misleading legacy labels but do not resolve the orphan disposition or replace the separate content-migration decisions in §27. The affected overview pages remain `review` and are not publication-certified.



---

## Live refresh — 2026-11-30, PR QA and recovered-content review

### PR and workflow state

- [PR #12](https://github.com/ClippyFirst/French-Grammar/pull/12) added the separate, read-only `.github/workflows/pr-qa.yml` workflow and was merged into `main`. Its exact-head PR QA run succeeded, including canonical-matrix freshness verification and `npm run qa`. The existing Pages deployment workflow was not modified.
- The new workflow runs on `pull_request` targeting `main` and has read-only contents permission. It does not retroactively run on PRs that were already open when it was added.
- PRs [#5](https://github.com/ClippyFirst/French-Grammar/pull/5) through [#11](https://github.com/ClippyFirst/French-Grammar/pull/11) remain open, draft and unmerged. All target the same `main` SHA `1359e9c8a0673f2f77b13bbe416a24a2a716b04a`; all currently report mergeable. Each has zero submitted reviews and zero inline review threads.
- No PR QA run or combined status was returned for the exact current HEAD of any of PRs #5–#11 at the time of this refresh. The new workflow needs a new pull-request event or manual dispatch; no manual-dispatch action is available through the current GitHub connection. Do not create empty commits or close/reopen PRs merely to manufacture CI events.

### Reverse-content and source-recovery state

- The reverse-mapping audit still identifies 54 content files outside the 740-ID forward matrix: 49 marked `review` and 5 marked `deprecated`. This is not resolved by the recovery PRs; each active file still needs an explicit canonical or non-canonical disposition.
- PRs #7–#11 report recovery of 4,446 historical placeholder occurrences across 111 unique article bodies. Their read-back/token-zero claims are recorded in their PR descriptions and audit history; this refresh did not independently re-read all 111 bodies. Historical recovery is source-integrity restoration, not linguistic approval, content-equivalence proof or publication readiness.
- PR #6 corrects the FR-609/FR-610 ownership rows; the old quantitative-agreement pages have their former canonical IDs removed. Their remaining ownership/disposition should be checked against the live taxonomy before either page is retired or remapped.
- The existing audit branch remains separate from the content-recovery branches. No article was deleted, redirected, remapped or status-upgraded in this refresh.

### High-priority linguistic finding — capitalization article

A direct read-back of `src/content/fr/capitalization.md` on PR #11 found a substantive inherited error. The recovered file is byte-identical to the clean historical snapshot `bce09b5e64a64e3679b2b2d0f90fda583783b975`, so this is not a new error introduced by the recovery operation; the historical article itself is wrong.

The article currently states or implies that:
- weekdays and months take initial capitals, with examples such as `Lundi` and `Mardi`;
- French language names are capitalized;
- functions and job titles such as `Président` and `Professeur` are capitalized in ordinary references;
- titles of works are “always” capitalized without explaining the French title-specific rules.

These claims are materially overgeneralized or false. The Académie française states that weekday and month names are common nouns and are lowercase except at the beginning of a sentence; language names are lowercase, while nouns naming people by nationality take capitals and related adjectives do not; functions and titles are generally lowercase, with specific exceptions; title capitalization follows French-specific rules rather than blanket English-style title case.

Authoritative references:
- Académie française, [Majuscules aux noms de jours et de mois](https://www.academie-francaise.fr/majuscules-aux-noms-de-jours-et-de-mois).
- Académie française, [Questions de langue — adjectif ou nom de nationalité; majuscules](https://www.academie-francaise.fr/questions-de-langue).

**Disposition:** P1/high-priority content blocker for PR #11's linguistic acceptance. Correct the canonical article with these source distinctions before treating the restored capitalization page as reviewed. The page currently remains `draft`; no correction or status upgrade was made in this audit.

### Next audit actions

1. Correct and source the capitalization article, then verify the exact PR head with the new PR QA workflow.
2. Continue claim-level review of the 111 recovered bodies by risk cluster; prioritize reported speech, questions, negation/subordination and pronunciation/variation rather than bulk-promoting all pages.
3. Complete explicit disposition of the 49 active and 5 deprecated reverse-mapping files.
4. Verify internal links and rendered routes after recovery; do not infer this from a text-token scan or a successful build alone.


## Reconciliation against PR #13 — 2026-11-30

**Current branch:** `fix/markdown-format-audit-preserve-emphasis`  
**Exact HEAD checked:** `de6c23499e4861cf38d25ac11a5cc4e0ae034518`  
**Source of truth:** recursive Git tree for the exact HEAD plus the checked-in generated canonical matrix.

The current tree still contains **595** French Markdown articles. The matrix links **541 unique article paths**. A path-level set difference independently reproduces **54 files outside the matrix**. The count is unchanged, but the membership changed after the FR-609/FR-610 ownership repair:

- `direct-speech.md` is now the canonical owner of FR-609; it is no longer an orphan.
- `quotation.md` is now the canonical owner of FR-610; it is no longer an orphan.
- `number-quantifier-agreement.md` and `approximate-quantity-agreement.md` no longer own FR-609/FR-610 and are now in the reverse-gap set. Both remain substantive, high-depth `review` articles with `canonical_ids: []`; their correct taxonomy destinations must be identified from topic meaning, not by restoring the displaced IDs.
- `capitalization.md` is the canonical FR-048 owner and now contains the migrated/corrected Ukrainian contrast. `capital-letters.md` remains a separate unmapped legacy overview pending safe retirement/redirect disposition.

### Exact current reverse-gap inventory

- `src/content/fr/approximate-quantity-agreement.md`
- `src/content/fr/avoir-beau.md`
- `src/content/fr/capital-letters.md`
- `src/content/fr/clothes-definite-contrast.md`
- `src/content/fr/complex-sentences.md`
- `src/content/fr/complex-verbal-expressions.md`
- `src/content/fr/conditionnel-reported.md`
- `src/content/fr/control-infinitive.md`
- `src/content/fr/definite-articles.md`
- `src/content/fr/extraction-long-distance.md`
- `src/content/fr/extraction.md`
- `src/content/fr/faire-infinitive.md`
- `src/content/fr/grammatical-functions-cod-coi-complement.md`
- `src/content/fr/hesitation-self-correction.md`
- `src/content/fr/indefinite-articles.md`
- `src/content/fr/indirect-speech.md`
- `src/content/fr/inversion.md`
- `src/content/fr/modality-reported.md`
- `src/content/fr/movement-verbs-infinitive.md`
- `src/content/fr/ne-dropping.md`
- `src/content/fr/nominal-utterances.md`
- `src/content/fr/number-quantifier-agreement.md`
- `src/content/fr/partitive-articles.md`
- `src/content/fr/passe-compose-vs-aspect.md`
- `src/content/fr/perception-infinitive.md`
- `src/content/fr/perception-verbs-infinitive.md`
- `src/content/fr/possession-body-parts-clothes.md`
- `src/content/fr/present-tense.md`
- `src/content/fr/pronominal-participe-agreement.md`
- `src/content/fr/pronoun-shift-reported.md`
- `src/content/fr/pronouns-demonstrative.md`
- `src/content/fr/pronouns-indefinite.md`
- `src/content/fr/pronouns-infinitive.md`
- `src/content/fr/pronouns-subject.md`
- `src/content/fr/questions.md`
- `src/content/fr/quoting.md`
- `src/content/fr/reading-rules.md`
- `src/content/fr/register-variation.md`
- `src/content/fr/relative-clauses.md`
- `src/content/fr/reported-sequence.md`
- `src/content/fr/schwa-e-caduc.md`
- `src/content/fr/semantic-gender.md`
- `src/content/fr/sentence-structure.md`
- `src/content/fr/silent-final-consonants.md`
- `src/content/fr/silent-final-vowels.md`
- `src/content/fr/singular-plural.md`
- `src/content/fr/spatial-markers-reported.md`
- `src/content/fr/subordination.md`
- `src/content/fr/temporal-conjunctions.md`
- `src/content/fr/temporal-markers-reported.md`
- `src/content/fr/verb-groups.md`
- `src/content/fr/verbless-nominal-utterances.md`
- `src/content/fr/word-order.md`
- `src/content/fr/y-en.md`

The prior 49-review/5-deprecated census remains the baseline classification; the two newly orphaned quantity-agreement files were individually rechecked as `status: review`, while the two newly mapped speech files were also `status: review`. Thus the status totals remain 49 review and five deprecated, but the exact file membership must be taken from the list above, not the older table without this correction.

### What is complete and what is not

- [x] Reconciled the 54-file baseline against the exact PR #13 HEAD and current matrix; corrected the two added/two removed paths.
- [ ] Re-compare every remaining orphan with its proposed canonical destination at claim, example, source and link level.
- [ ] Migrate unique material and classify every remaining file as canonical, support/reference or deprecated with a reason.

This reconciliation is a structural inventory only. It does **not** claim the remaining 52 non-speech files have completed body-level comparison, does not authorize deleting any page, and does not verify redirects. The old register's candidate destinations remain hypotheses until the content-level checks are recorded.


## Content-level comparison: extraction and long-distance dependency cluster

**Files compared in full:** `extraction.md`, `extraction-long-distance.md`, canonical `extraction-constructions.md` (FR-735), and canonical `long-distance-dependencies.md` (FR-688). Canonical ownership was checked against the current matrix rows FR-624–626, FR-688, FR-710 and FR-735.

| Source | Unique or distinguishing content | Destination and decision |
|---|---|---|
| `extraction.md` (review; no IDs) | Broad tutorial: interrogative fronting and its relation to `est-ce que`; relative `qui/que`; `dont` and prepositional relatives; clefts; long dependencies; comparatives; dislocation vs extraction; extraction vs inversion; Ukrainian contrast; diagnostic algorithm and quiz. | **Split, then retire as a separate page.** FR-735 is the broad conceptual owner. Move the `dont`/prepositional-relative details to FR-710 / the appropriate relative-pronoun owner, keep only a short cross-reference in FR-735; keep long embedded-dependency diagnostics under FR-688; keep cleft/dislocation distinctions linked to FR-624–628. The inversion and interrogative-strategy contrast should link to the question/inversion owners rather than be duplicated wholesale. Preserve the quiz only if its questions are not already present in FR-735. |
| `extraction-long-distance.md` (review; no IDs) | Compact definition, two short examples, warning against linear proximity, Ukrainian contrast, and a list of FR cross-references. | **Merge its useful concise explanation into FR-735/FR-688, then retire.** It adds no distinct topic absent from the canonical owners; preserve its clearer example `Qui est-ce que tu as vu ?` only if useful as an additional interrogative pattern. |
| `extraction-constructions.md` (FR-735) | Already covers interrogatives, relatives, clefts, focus vs dislocation, valency, long-distance dependencies, extraction constraints, Ukrainian contrast and an analysis algorithm. | **Retain as canonical owner.** It is the appropriate overview. Add only the unique coverage listed above where it improves the explanation without duplicating specialist articles. |
| `long-distance-dependencies.md` (FR-688) | Specialist treatment of dependencies through inserted/embedded clauses, antecedent/function distinction, participle agreement across intervening phrases, recovery of nested structures, and Ukrainian contrast. | **Retain as canonical specialist owner.** Keep the focus on dependency across embedding and agreement diagnostics; do not broaden it into a second general extraction overview. |

### Canonical mapping and cross-reference checks

- FR-735 → `extraction-constructions.md`; FR-688 → `long-distance-dependencies.md`.
- FR-624–626 are the dedicated cleft-construction owners; FR-627–628 cover dislocation/topicalization. These are cross-reference destinations, not IDs to assign to the extraction legacy pages.
- FR-710 owns the Ukrainian contrast of relative pronouns. Its appearance in the old `extraction-long-distance.md` reference list is a related-topic pointer, not ownership evidence.
- The old `extraction.md` mentions comparison clauses and exclamatives. Those are distinct canonical areas; do not import their IDs into FR-735 merely because the overview names them.

### Migration checklist for this cluster

- [ ] Add or verify in FR-735 the precise distinction between extraction, inversion, `est-ce que`, dislocation and simple fronting.
- [ ] Verify that FR-735 links to the existing `dont`/prepositional-relative owners and FR-624–628 rather than duplicating their full lessons.
- [ ] Check whether the old extraction quiz contributes any unique diagnostic items; migrate only those items.
- [ ] Remove obsolete cross-reference claims only after all destinations are confirmed.
- [ ] Retire both legacy routes only after redirect behavior is implemented and verified.

**Disposition status:** comparison complete; content migration and route retirement pending. No article body, frontmatter, canonical ID or route was changed in this comparison. The two legacy pages remain in the 54-file reverse-gap inventory until their material is migrated and their routes safely retired.


## Migration evidence — 2026-11-30

The unique overview diagnostics were migrated into extraction-constructions.md (FR-735), without changing its canonical ID or expanding FR-688:

- explicit contrast between fronted questions with inversion, est-ce que, and in-situ questions;
- dont and prepositional lequel examples, with detailed paradigms deferred to FR-710;
- a warning that comparative que is not automatically extraction;
- Ukrainian focus example «Саме Марія прийшла», explicitly not equated mechanically with a French cleft;
- common-error checklist and five-item diagnostic quiz.

**TDD evidence:** test/extraction-content-migration.test.mjs failed on the original FR-735 because the migrated examples and diagnostics were absent. After migration it passed on exact PR #13 HEAD 8a1dbd91a8c198fa6cd45842c38bec6fce947158. PR QA run 46523261566 succeeded: 44/44 Node tests, canonical matrix audit, repository QA, Astro build (633 pages), Pagefind indexing and alpha build audit.

**Disposition status:** content comparison and migration for this cluster are complete. The legacy extraction.md and extraction-long-distance.md files have not been deleted, renamed, or redirected; route retirement remains pending, so they remain in the reverse-gap inventory until a separate safe-retirement step is completed.


### Migration follow-up — direct-speech referent diagnostic (2026-12-01)

A bounded part of the reported-speech cluster has now been migrated. The legacy `direct-speech.md` contained a useful warning not present in the FR-611 destination: a third-person pronoun inside a direct quotation does not automatically refer to the person introducing the quotation. The example `Paul a dit : « Il viendra demain. »` may refer to a third man; if `il` denotes Antoine, a contextually shifted indirect report can name Antoine explicitly. This diagnostic is now preserved in `reported-narrative.md` (FR-611), alongside the existing speaker/deictic-centre explanation.

A regression test was added first and observed failing on the pre-migration content (PR QA run [46598837055](https://github.com/ClippyFirst/French-Grammar/actions/runs/46598837055): 44 passed, 1 failed at the new assertion). The canonical paragraph was then added; a follow-up test run exposed a test-regex assumption that omitted the normal space after the French opening guillemet. The test was corrected to accept that spacing, and exact content/test HEAD `cbd93f3248c827315c3a389b8bc9e53693f5ac0c` passed PR QA [run 46599135629](https://github.com/ClippyFirst/French-Grammar/actions/runs/46599135629): 45/45 tests, 0 failures; canonical matrix check also passed.

This is one narrow migration, not completion of Task 5 or Task 4. The broader direct/indirect speech, question, directive, quotation-typography and FR-614–619 material remains to be compared and migrated. No legacy page was deleted, renamed or redirected; no canonical IDs or main content were changed.


### Migration follow-up — embedded yes/no questions (2026-12-01)

A second bounded reported-speech diagnostic has been preserved in canonical FR-612, `indirect-question.md`: the form `est-ce que` belongs to the direct question and should not simply be carried intact into a neutral standard written indirect question. The page now contrasts *Est-ce qu'il vient ?* with *Je demande s'il vient*, and explains that the embedded yes/no question uses *si*. The wording is scoped to neutral standard writing and does not claim that the direct-question form *est-ce que* is itself invalid.

A regression test was added first and failed on the old FR-612 body (QA run [46602751192](https://github.com/ClippyFirst/French-Grammar/actions/runs/46602751192): 45 passed, 1 failed at the new indirect-question assertion). The canonical paragraph and tightened assertion are now present; Exact content/test HEAD `1d529d2bc624c312af54a49f66e1667da4a97338` passed the full repository QA suite and canonical-matrix check in [run 46603029501](https://github.com/ClippyFirst/French-Grammar/actions/runs/46603029501). No legacy route was retired and no canonical ID changed.


## Progress record — 2026-12-01: migrate clothing contrast into FR-726

The deprecated `clothes-definite-contrast.md` was compared with canonical `body-parts-definite-contrast.md` and its unique learner-facing clothing contrast was migrated into FR-726. The canonical article now contrasts `Il a mis son manteau` (possessive determiner in the putting-on construction) with `Il a le manteau sur le dos` (definite article in a contextually identifiable locative description), and warns that this is construction-/reference-sensitive rather than a rule that clothing always takes one determiner. The canonical title, description and H1 were expanded to cover both body parts and clothing; the canonical matrix title was regenerated to match. A focused regression test was added first and observed RED because the canonical page lacked `son manteau` (run 46607772110: 46 pass, 1 fail). It then passed on test/content/matrix HEAD `8785a1119c401794d1f9e1bcec0b0b82683b73dd` (47/47, run 46608212449). A subsequent H1 consistency-only commit `0081752c803a2fd0c50280f32253f750152d7b3a` is awaiting its own exact-HEAD QA. The legacy source file remains intact and deprecated; no route, redirect or deletion was changed. This closes only the clothing-content migration item, not Task 4 or Task 8.


## Progress record — 2026-12-01: migrate avoir beau tense/learner block into FR-484

Compared the full `avoir-beau.md` orphan with canonical `concession.md` (FR-484). The canonical owner already listed `avoir beau + infinitif` and gave one example, but omitted the legacy page's useful tense contrast and Ukrainian-L1 diagnostic. Migrated present, imperfect and future examples (`J’ai beau chercher`, `J’avais beau chercher`, `J’aurai beau chercher`), clarified that tense is carried by the finite form of `avoir` while the lexical verb remains infinitive, and preserved the warning against inserting a `que`-clause after `avoir beau`. Added a focused regression test first; it was RED on run 46613869912 because the canonical page lacked the imperfect/future examples. The first post-migration run exposed an assertion mismatch between ASCII and typographic apostrophes; the test now accepts both forms. Exact current PR #13 HEAD `3e4e0613dd9e39b8c571e17b8868d815dea4d32b` passed canonical-matrix verification and the full QA suite, 48/48 tests, on [run 46614119459](https://github.com/ClippyFirst/French-Grammar/actions/runs/46614119459). The legacy `avoir-beau.md` file remains intact with `status: review`; no deletion, redirect or route change was made. This closes only this content-migration unit, not Task 4 as a whole. The legacy source metadata names the Grande Grammaire and Académie française but supplies no pinpoint locators; independent claim-level validation remains open.


## Reverse-disposition check — FR-731 specialist owner (2026-12-01)

Compared `src/content/fr/concessive-avoir-beau.md` (FR-731) with `src/content/fr/concession.md` (FR-484). The two pages overlap in explaining the concessive meaning of `avoir beau + infinitif`, but the canonical matrix explicitly assigns them separate IDs and routes: FR-484 is the broad concession overview; FR-731 is the focused `avoir beau` specialist page. The specialist page contributes a concise construction schema, additional person/tense examples (`Il a beau essayer`, `Ils auront beau protester`) and Ukrainian translation alternatives. The canonical overview now contains the expanded tense paradigm and learner warning migrated from the separate legacy `avoir-beau.md` file; this does not make FR-731 an orphan or justify collapsing its distinct canonical identity.

**Disposition:** retain FR-731 as a canonical specialist article, not as a reverse-gap/orphan candidate. Do not migrate or delete it. A future navigation refinement may link FR-731 and FR-484 explicitly, but that is separate from content migration and route retirement. No IDs, statuses, routes, or content files were changed in this check.


## Reverse-disposition check — conditionnel-reported.md (2026-12-01)

Compared the legacy `conditionnel-reported.md` body with canonical FR-618 `reported-speech-conditionnel.md` and FR-608 `conditionnel-evidential.md`.

- The legacy page's core *futur dans le passé* contrast (`Il a dit qu'il viendrait`) is covered in FR-618.
- Its generic *conditionnel passé* illustration is now made more precise in FR-618 by the direct/indirect pair `J'aurai terminé avant midi` → `Il a dit qu'il aurait terminé avant midi`, with the source's temporal interpretation explained.
- Its journalistic distancing example (`Le ministre aurait annoncé sa démission`) belongs to FR-608, which separately explains evidential/distance function and cautions that conditionnel does not mean the claim is false.
- Its warning that conditionnel is not invariably conditional meaning is covered in both canonical explanations, each within its own scope.

**Disposition:** the legacy file contributes no distinct learner-facing claim that lacks a canonical owner; its material is represented across FR-618 (reported-speech temporal backshift) and FR-608 (evidential/distance function). Recommend classifying this legacy source as deprecated after the remaining link/route checks in Task 8; do not delete it, alter its route, or change its status in this pass. This is a body-level disposition only; inbound-link integrity and source-metadata consolidation remain open.


## Reverse-disposition check — pronoun-shift-reported.md (2026-12-01)

Compared the full legacy/support body `src/content/fr/pronoun-shift-reported.md` with canonical FR-611 `reported-narrative.md`. FR-611 already covers referent-sensitive subject-pronoun interpretation (`je`, third-person ambiguity), temporal perspective and deixis. The B1 page adds a more explicit learner-facing sequence for `tu` as addressee, `nous/vous` reference, object-pronoun shifts (`m' / t'` → `l'` in `Marie m'a dit : « Je t'aiderai. »` → `Marie m'a dit qu'elle l'aiderait.`), and the distinction between tonic forms and neutral reporting. These are useful diagnostic details not fully developed in FR-611.

**Disposition:** retain as a support/reference page for the FR-611 reported-narrative owner and related pronoun topics (not a separate canonical topic and not deprecated). It should remain explicitly linked as a specialist learner aid; the current frontmatter has `canonical_ids: []` and empty `related`, so navigation/metadata linkage remains an open follow-up. Both pages remain `review`; the source list is bibliographic rather than pinpointed, so this comparison does not validate every linguistic claim. No IDs, routes, statuses or article bodies were changed.


## Reverse-disposition check — indirect-speech.md (2026-12-01)

Compared the complete legacy `src/content/fr/indirect-speech.md` body with canonical FR-611 `reported-narrative.md`, FR-612 `indirect-question.md`, FR-618 `reported-speech-conditionnel.md`, and the reported-speech cluster's direct-speech and directive owners. The legacy overview's core claims are now represented across these specialist pages: integration with `que`; direct/indirect yes-no and wh questions; no retained direct-question inversion in neutral embedded questions; subject/reference-sensitive pronouns; typical temporal backshift including futur → conditionnel and futur antérieur → conditionnel passé; deictic shifts; and `de + infinitif` for directives. These are split by function rather than all repeated in FR-611.

The legacy overview also has two areas that are not fully mirrored in the inspected canonical bodies: (1) a concise introduction to `discours indirect libre` with a narrative example, and (2) a broad end-to-end transformation checklist plus integrated exercise set. These may be valuable as a learner-facing overview, but this pass did not validate their full distinctiveness against every canonical reported-speech page or migrate them.

**Disposition: retain temporarily as support/reference; not a separate canonical owner and not yet deprecated.** Its specialist content is mostly distributed among FR-611/612/618 and the directive/direct-speech pages, while the free-indirect-discourse and integrated practice material need a targeted follow-up. Keep the legacy file and route intact. No canonical ID, status, route, redirect or article body changed. The legacy frontmatter currently has `canonical_ids: []` and an empty `related` list; metadata/navigation linkage remains an open Task 8 item. Its sources include pinpoint Académie française and Cambridge references, but this comparison is not a claim-level validation of every example.

### Reverse-disposition refinement — indirect-speech.md: unique narrative and practice material (2026-12-01)

A second, narrower comparison checked the full legacy `src/content/fr/indirect-speech.md` against the current canonical `reported-narrative.md` (FR-611), `indirect-question.md` (FR-612) and `reported-speech-conditionnel.md` (FR-618).

- The legacy overview's main transformation checklist is substantially duplicated by FR-611's ordered transformation algorithm and error list.
- Its embedded-question practice items are now represented by FR-612's direct/indirect contrasts, including `est-ce que` → `si` and the neutral embedded word order.
- Its future-in-the-past and futur antérieur practice items are represented by FR-618.
- The integrated exercises remain a convenient practice sequence, but their example claims are not, by themselves, evidence of a missing canonical grammar topic.
- The one clearly distinct conceptual item in the legacy overview is its short introduction to `discours indirect libre`, with a narrative example. FR-611 explains syntactic integration, referents, tense perspective and deixis but does not explain free indirect discourse.

**Disposition refined:** retain `indirect-speech.md` temporarily as a support/reference page, not a separate canonical owner and not yet deprecated. Treat the free-indirect-discourse paragraph as a distinct literary/narrative topic whose long-term owner and scope still need a source-pinned decision; treat the exercise sequence as optional practice material rather than a unique grammar claim. Keep the file and route intact until Task 8 verifies inbound links and redirect behaviour. No content, frontmatter, canonical ID, status or route changed.

This is a reverse-content comparison, not independent validation of every example or of the Cambridge source's full treatment.

### Migration follow-up — 2026-12-01: free indirect discourse in FR-611

Migrated the distinct `discours indirect libre` explanation from the legacy overview into canonical FR-611 `reported-narrative.md`. The new subsection distinguishes direct, indirect and free indirect forms; explains the lack of obligatory reporting-verb/subordination, the narrator/character double perspective and the role of narrative context; and uses an original contrastive example. Added Le Robert and Sorbonne Université ÉLIS (2023) source locators. Added a regression test in `test/reverse-content-migration.test.mjs`; it was first run RED on `a0c2546` and passed after the content migration on exact head `5506be8`. [PR QA run](https://github.com/ClippyFirst/French-Grammar/actions/runs/46653671890) passed, including canonical-matrix verification and the repository QA suite. FR-611 remains `status: review`; no review status or canonical ID changed. The legacy `indirect-speech.md` remains intact as support/reference until Task 8 verifies inbound links and route/redirect behaviour; no deprecation, deletion or route change is made.


**Progress record (2026-12-01):** Checked the live French dynamic article route before considering any legacy-page retirement. `src/pages/fr/[category]/[topic].astro` implements `getStaticPaths()` by returning every entry from `getCollection('fr')`; there is no current lifecycle filter or redirect branch in this route. Therefore `indirect-speech.md` continues to generate a public route while it remains in the collection, even though its role is support/reference rather than canonical ownership. This is not an inbound-link audit and does not justify deprecation or deletion. Keep the legacy file and route intact until inbound references are enumerated and a base-path-safe redirect/exclusion change can be tested together. No route, file, metadata or status changed.


## Progress record — 2026-12-01: direct-speech reverse-disposition correction

A live check of `docs/canonical_topic_article_matrix.md` confirms that `src/content/fr/direct-speech.md` is the canonical owner of FR-609, alongside separate canonical owners FR-610 (`quotation.md`), FR-611 (`reported-narrative.md`), FR-057 (direct/indirect-speech punctuation) and FR-620 (quotation punctuation). The prior reverse-disposition table incorrectly listed `direct-speech.md` among orphan candidates. Corrected that classification: FR-609 is not an orphan and should remain canonical. Its conceptual overlap does not justify merging or retiring it; keep direct-speech deixis/perspective distinct from citation framing and punctuation. No article, ID, route, status or link changed.


## Progress record — 2026-12-01: link reported-pronoun support to FR-611

The prior reverse-disposition check found that `pronoun-shift-reported.md` remains a useful B1 support/reference page for canonical FR-611, but its frontmatter had an empty `related` list. Added reciprocal generated-navigation metadata: the support page now links to `reported-narrative`, and FR-611 links back to `pronoun-shift-reported`. The page remains support/reference (`canonical_ids: []`); FR-611 remains the sole canonical owner of FR-611. No canonical ID, status, route, redirect or article-body claim changed. Exact-head QA is pending.


## 2026-12-02 focused comparison — control-infinitive.md against FR-724

Rechecked the complete legacy `src/content/fr/control-infinitive.md` (8,285 characters) against canonical FR-724 `infinitive-control.md` (3,433 characters) and adjacent FR-511 `infinitive-subordination.md` (4,104 characters). The canonical page is the correct primary owner for control relations; FR-511 remains the separate owner for non-finite subordination and clause structure. Neither page alone is a complete replacement for the legacy learner treatment.

**Shared content already present in FR-724:** shared vs separately expressed infinitive participants; contrast with a finite `que\)-clause; perception and causative examples; and Ukrainian-L1 comparison. The overlap is real, so the legacy article should not become a second canonical control overview.

**Distinct legacy teaching material not demonstrated in FR-724/FR-511:**

- explicit `PRO` notation as an analytical representation, with a warning that it is not pronounced or inserted into the sentence;
- a broader organized set of control predicates, including `promettre`, `décider` and `refuser`, rather than only a small illustrative set;
- a dedicated `laisser + infinitif` explanation contrasting the permitter with the infinitive-event participant;
- prepositional infinitives (`avant de`, `pour`, `sans`) and a warning that the shared-subject tendency must not be generalized into an absolute rule;
- the information-structural/word-order contrast `J'entends Paul chanter` vs `J'entends chanter Paul`, including the warning not to infer roles from linear position alone;
- an eight-step diagnostic algorithm, common-error taxonomy and a broader minimal-pair set.

The legacy source also contains perception/causative material that belongs in the dedicated FR-721/FR-722 owners rather than being copied wholesale into FR-724. The adjacent FR-511 page explains infinitival subordination, non-finite predication, clitic position, negation and past infinitives; it does not replace the control-specific diagnostic sequence above.

**Disposition:** retain `control-infinitive.md` intact as a high-value support/migration candidate. Before any migration or retirement, validate the legacy examples and theoretical claims against pinpoint sources, add regression assertions for the unique diagnostics, and decide whether the PRO notation belongs in this learner reference. Then migrate only the validated control material to FR-724 and any construction-specific material to FR-721/FR-722/FR-511. Keep the legacy route and frontmatter unchanged until Task 8 independently verifies inbound references and safe route/redirect behaviour. This comparison changes no learner-facing content, metadata, canonical ID, route, redirect or review status.


## Implementation update — perception + infinitive cluster (2026-12-06)

The two review-state legacy pages `perception-infinitive.md` and `perception-verbs-infinitive.md` have now been consolidated into the canonical FR-721 owner, `perception-infinitive-complement.md`.

- The canonical guide now preserves the participant/infinitive-subject diagnostics, postposed nominal participant, contrast with infinitive control, infinitive vs `que` + finite clause, tense/aspect interpretation, clitic placement, Ukrainian contrast and the past-participle agreement distinction.
- The agreement examples distinguish an antecedent COD that performs the infinitive action (`Les personnes que j'ai vues sortir`) from one that is the object of the infinitive (`Les chansons que j'ai entendu chanter`).
- Both legacy pages now have `status: deprecated`, `canonical_ids: []` and one explicit `related: [perception-infinitive-complement]` target. The shared route helper generates the legacy redirect; deprecated pages are excluded from active navigation and search.
- Inbound related references in `infinitive-control.md` and `causative-faire-infinitive.md` now point to FR-721 rather than the deprecated page.
- Regression coverage checks the preserved contrasts, both legacy dispositions and both inbound-link updates. Exact-head CI is pending for this content batch; do not mark the consolidation QA-green until the full PR workflow passes.



## Implementation update — infinitive control cluster (2026-12-06)

The legacy support page `control-infinitive.md` has been consolidated into canonical FR-724 `infinitive-control.md`.

- Added the missing subject-control predicate set (`promettre`, `décider`, `refuser`), object-control contrast (`demander à Paul de venir`), theoretical `PRO) notation with an explicit warning that it is silent analytical notation, and prepositional-infinitive examples with a non-absolute subject interpretation.
- Kept the dedicated perception, causative and permissive treatments in FR-721, FR-722 and FR-723 rather than duplicating them in FR-724.
- The old support page now has `status: deprecated`, `canonical_ids: []) and one target `related: [infinitive-control]`. Code search found no remaining inbound references to the old slug.
- Added regression coverage for the migrated examples and legacy disposition. Exact-head CI is pending; do not mark this consolidation QA-green until the full PR workflow passes.



## Latest migration checkpoint — 2026-12-06

- FR-724 control consolidation was followed by a QA failure caused only by a brittle regression assertion: the test expected unformatted prose `Це не французьке слово`, while the canonical page correctly bolds the diagnostic phrase. The assertion was corrected to match the authored Markdown; the article content was not weakened.
- FR-484: migrated the `avoir beau + infinitif` support page into `concession.md`. Preserved sentence-position variation, temporal forms, the fixed/non-literal value of `beau`, Ukrainian equivalents, the transformation exercise and malformed-form diagnostics. The legacy page now has one canonical related target and is deprecated.
- Outside-matrix disposition after FR-484: **45 review / 9 deprecated** (54 files total). FR-724 and FR-484 each have one canonical destination.
- Latest content/test commit: `77a48e9ef4d8c3fdef69d21b4809670956763a1c`. Exact-head QA has not yet been observed for this commit; no pass is claimed.


## Additional migration checkpoint — FR-048 (2026-12-06)

- Compared the full `capital-letters.md` support article with canonical `capitalization.md`. The canonical article already covered the core rules in greater depth; the migration retained the legacy page's official-organization naming caution and its focused noun/adjective diagnostic.
- The legacy page is now deprecated, has no canonical IDs, and points only to `capitalization`. A regression test covers the retained distinctions and legacy disposition.
- Outside-matrix inventory after FR-048: **44 review / 10 deprecated** (54 total).
- Latest code/test checkpoint: `9c61ef2b60f54dfd0077439d876872070e5e7780`; exact-head QA is not yet recorded.


## Additional migration checkpoint — FR-719 (2026-12-06)

- Compared the complete `complex-verbal-expressions.md` support page with canonical `verbal-periphrases.md`. The canonical owner already covered the core `aller`, `venir de`, `être en train de` and modal patterns; the legacy article added a broader phase-verb inventory, a clear lexical/periphrastic contrast, temporal layering, fuller negation/clitic examples and a stepwise learner diagnostic.
- Migrated those distinct elements into FR-719 while retaining the distinction between a grammatical periphrasis, ordinary infinitive government, perception/causative constructions and lexical multiword expressions. Added contrasts for `commencer à` vs `cesser de`, `aller à Paris` vs `aller travailler`, and `venir de Lyon` vs `venir de partir`.
- The legacy page is now deprecated, categorized under `verbs`, has no canonical IDs and points only to `verbal-periphrases`. Added regression coverage for the preserved examples and legacy disposition.
- Outside-matrix inventory after FR-719: **43 review / 11 deprecated** (54 total). Exact-head QA is pending; this migration is not yet QA-green.


## Additional migration checkpoint — FR-188 (2026-12-06)

- Compared the full `pronouns-indefinite.md` support article with canonical FR-188 `indefinite-pronouns.md`. The canonical page had only a short overview; the legacy page supplied the core paradigms and learner diagnostics for `quelqu’un`, `personne`, `quelque chose`, `rien`, `chacun/chacune`, `aucun/aucune`, `plusieurs`, `certains/certaines` and `tout/tous/toutes`.
- Expanded FR-188 with examples, agreement notes, pronoun-vs-determiner contrasts, standard negation patterns, Ukrainian equivalents, common-error corrections and a five-item self-check with answers. Kept the distinction between a grammatical masculine form and the real-world sex of the referent.
- The legacy page is now deprecated, categorized under `pronouns`, has no canonical IDs and points only to `indefinite-pronouns`. Added regression coverage for the migrated forms and legacy disposition.
- Outside-matrix inventory after FR-188: **42 review / 12 deprecated** (54 total). The first regression run found one assertion that expected a final period outside a Markdown bold span; the assertion was aligned with the authored sentence. A fresh exact-head run is pending.


## Additional migration checkpoint — FR-619 (2026-12-06)

- Compared the full `modality-reported.md` support page with canonical FR-619 `reported-speech-modality.md`. The canonical page already established preservation of modality and temporal perspective; the legacy page supplied explicit examples for `devoir`, `pouvoir`, `vouloir`, `falloir que + subjonctif` and the distinction between temporal backshift and evidential distance.
- Expanded FR-619 to distinguish deontic necessity from epistemic inference with `devoir`, ability/permission/possibility with `pouvoir`, desire with `vouloir`, embedded yes/no questions with `si + il faut que + subjonctif`, and future-in-the-past from journalistic/evidential `conditionnel`. The evidential example is cross-linked to FR-608 rather than treated as an ordinary backshift.
- The legacy page is now deprecated, has no canonical IDs and points only to `reported-speech-modality`. Added regression coverage for the migrated examples and disposition.
- Outside-matrix inventory after FR-619: **41 review / 13 deprecated** (54 total). Exact-head QA is pending; this migration is not yet QA-green.


## Additional migration checkpoint — FR-139 (2026-12-06)

- Compared `pronouns-subject.md` with canonical FR-139 `pronouns-personal.md`. The canonical owner already contained the full subject-pronoun inventory, explicit-subject requirement, `on/nous` and `tu/vous` distinctions; the support page added focused error corrections and the agreement contrast `On est prêts` / `On est prêtes`.
- Migrated the examples and clarified that **on** takes a third-person singular verb while adjectives/participles may agree with the actual referent group when **on** means «we». Kept generic/indefinite **on** distinct from inclusive first-person plural **on**.
- Removed the retired slug from the canonical page's prerequisite/contrast metadata and replaced its outbound legacy link with an in-page pointer. The old page is now deprecated, has no canonical IDs and points only to `pronouns-personal`.
- Added regression coverage for the agreement distinction, explicit-subject examples, common errors and legacy disposition.
- Outside-matrix inventory after FR-139: **40 review / 14 deprecated** (54 total). Exact-head QA is pending; this migration is not yet QA-green.


## Additional migration checkpoint — FR-422 (2026-12-06)

- Compared `ne-dropping.md` with canonical FR-422 `spoken-ne-dropping.md`. The canonical page already explained frequent spoken omission and register; the support page added the negative-operator structure, the distinction from `ne explétif`, a fuller Ukrainian contrast and an explicit learner algorithm.
- Reorganized FR-422 into a complete sequence: what is omitted, channel/register, different negative operators and their positions, `ne explétif`, Ukrainian contrast and a practical listening/writing algorithm. Kept **Personne ne répond** distinct from **Je ne vois personne** and avoided a universal claim that `ne` can simply be removed from every negative construction.
- The old page is now deprecated, has no canonical IDs and points only to `spoken-ne-dropping`. Added regression coverage for the examples and legacy disposition.
- Outside-matrix inventory after FR-422: **39 review / 15 deprecated** (54 total). Exact-head QA is pending; this migration is not yet QA-green.


## Additional migration checkpoint — FR-422 (2026-12-06)

- Migrated the full `ne-dropping.md` learner explanation into canonical FR-422 `spoken-ne-dropping.md`: full vs spoken forms, the role of negative operators, the position contrast between `Personne ne répond` and `Je ne vois personne`, the distinction from `ne explétif`, register boundaries and a Ukrainian-L1 listening/writing algorithm.
- Rewrote the canonical article as a coherent progression rather than appending duplicate headings. It avoids the overgeneralization that `ne` can simply be removed in every negative construction.
- The legacy page is deprecated, has no canonical IDs and points only to `spoken-ne-dropping`; added regression coverage.
- Outside-matrix inventory after FR-422: **39 review / 15 deprecated** (54 total). The first regression run passed the FR-188, FR-619 and FR-139 cases but exposed one FR-422 fixture that expected the oral variant `Je sais rien` while the canonical page at that point documented only the full form `Je ne sais rien`. The assertion now matches the documented example; a fresh exact-head run is pending.
- The preceding exact-head run on `bf2ad416d70d1ebbbf7addf1e4742703f7094341` passed 63/65 tests but found two regression-fixture mismatches: FR-619 expected a period after a list item, and FR-139's old page still had its historical multi-topic `related` list. The test punctuation and legacy redirect target have both been corrected in later commits. No content claims were weakened.


## Additional migration checkpoint — FR-740 (2026-12-06)

- Compared the full `hesitation-self-correction.md` support page with canonical FR-740 `spoken-disfluency.md`. The canonical page already covered hesitation, repetition, self-repair, reformulation, fillers and the distinction between oral process and grammatical error. The legacy page added focused examples of syntactic restart, lexical/referential precision, explicit correction markers and interruption by another speaker.
- Migrated those examples and distinctions into FR-740: `Je voulais… est-ce que tu peux m’aider ?`, `C’était à Lyon… enfin, près de Lyon`, `Il est arrivé mardi… non, mercredi`, and a two-speaker interruption. Clarified that transcription punctuation is not a universal orthographic rule.
- The legacy page is now deprecated, has no canonical IDs and points only to `spoken-disfluency`. Added regression coverage for the migrated examples and legacy disposition.
- Outside-matrix inventory after FR-740: **38 review / 16 deprecated** (54 total). The first run passed FR-422 and found one FR-740 assertion wording mismatch in the transcription/punctuation note; the assertion now matches the article's exact wording. A fresh exact-head run is pending.


## Additional migration checkpoint — FR-616 (2026-12-06)

- Compared `temporal-markers-reported.md` with canonical FR-616 `reported-speech-time-markers.md`. The canonical page already listed the core context-dependent pairs; the legacy page added the `maintenant → à ce moment-là` example, preservation of weekday names, a concrete ambiguity where `demain` may refer to the original or reporting moment, and a fuller Ukrainian learner algorithm.
- Migrated those examples and cautions into FR-616. The canonical article now explicitly warns against automatically replacing every time marker or adding calendar detail not required by context.
- The legacy page is now deprecated, has no canonical IDs and points only to `reported-speech-time-markers`. Added regression coverage for the migrated examples and legacy disposition.
- Outside-matrix inventory after FR-616: **37 review / 17 deprecated** (54 total). Exact current HEAD `1aa34699218cfe5ff7df0eb765d05e510903ab56` passed PR QA run 47630880497: 68/68 repository tests, 4/4 supplementary tests, canonical coverage 100%, site-category audit with 0 missing/unknown categories and 0 duplicate routes, production build (616 indexed pages) and alpha audit.


## Additional migration checkpoint — FR-614 / FR-601 (2026-12-06)

- Compared `reported-sequence.md` with canonical FR-614 `reported-speech-sequence-of-tenses.md` and general temporal-concordance owner FR-601. The legacy page's reported-speech scope belongs to FR-614; FR-601 remains the broader owner for temporal relations outside reported speech.
- Expanded FR-614 with explicit `simultanéité`, `antériorité` and `postériorité` examples from present and past reporting frames, `futur dans le passé), and preservation of present tense for an ongoing general truth. Added links to FR-601 and FR-616.
- Corrected FR-601's metadata and instructional mismatch: the article now has Ukrainian/French titles, the `tense-aspect` category, related links to FR-614/FR-616 and a temporal rather than modal diagnostic algorithm. Its broader scope was not merged into FR-614.
- The legacy page is deprecated, has no canonical IDs and points only to `reported-speech-sequence-of-tenses`. Regression coverage checks both the migrated content and FR-601's metadata/algorithm.
- Outside-matrix inventory after this batch: **36 review / 18 deprecated** (54 total). Exact current HEAD `006608fd45b649c2c171921b15479eac1731bcad` passed PR QA run 47631285667: 69/69 repository tests, 4/4 supplementary tests, canonical coverage 100%, site-category audit with 0 missing/unknown categories and 0 duplicate routes, production build (615 indexed pages) and alpha audit.


## Additional migration checkpoint — FR-010 (2026-12-06)

- Compared `grammatical-functions-cod-coi-complement.md` with canonical FR-010 `cod-coi-complements.md` and positional owner FR-445 `cod-coi-cc-position.md`. The legacy page duplicated the core COD/COI distinction but added examples of `de)-government, complements of nouns/adverbs and the Ukrainian `aider quelqu’un` vs «допомагати комусь» contrast.
- Migrated those unique distinctions into FR-010. Kept word-order/position material under FR-445 rather than conflating grammatical function with constituent placement.
- The legacy page is deprecated, has no canonical IDs and points only to `cod-coi-complements`. Added regression coverage for the examples and legacy disposition.
- Outside-matrix inventory after FR-010: **35 review / 19 deprecated** (54 total). Exact current HEAD `7ae2cd0892a88ffb61230d984f308011b8648021` passed PR QA run 47631594555: 70/70 repository tests, 4/4 supplementary tests, canonical coverage 100%, site-category audit with 0 missing/unknown categories and 0 duplicate routes, production build (614 indexed pages) and alpha audit.


## Additional consolidation — FR-615 (2026-12-06)

- Compared the full `pronoun-shift-reported.md` support page with canonical FR-615 `reported-speech-pronoun-shift.md`. The canonical page already covered subject, addressee, group and possessive shifts; the support page added object-pronoun roles, tonic/emphatic forms, clearer referent diagnostics and examples distinguishing polite singular `vous` from plural `vous`.
- Expanded FR-615 with consistent examples for `je`, `tu/vous`, `nous`, object clitics, possessive determiners and tonic forms. Corrected the legacy object-clitic example so its reporting frame and quoted addressee agree; the new examples preserve the distinction between narrator, speaker and addressee.
- The support page is now `status: deprecated`, has no canonical IDs and points only to `reported-speech-pronoun-shift`. Added regression coverage for migrated examples and the single-target disposition. The canonical FR-615 page remains `status: review`; migration does not certify all its claims.
- Outside-matrix inventory after FR-615: **34 review / 20 deprecated** (54 total). Exact-head QA is pending; no pass is claimed until the full PR workflow succeeds.


## Additional consolidation — FR-618 / FR-608 boundary (2026-12-06)

- Compared the full `conditionnel-reported.md` support page with canonical FR-618 `reported-speech-conditionnel.md` and separate evidential owner FR-608 `conditionnel-evidential.md`.
- Expanded FR-618 to distinguish a present reporting frame (`futur` remains `futur`), a past reporting frame (`futur → conditionnel`), the `futur antérieur → conditionnel passé` relation, a conditionnel already present in the quoted conditional clause, and journalistic/evidential distancing. The latter is cross-linked to FR-608 rather than merged into the temporal rule.
- Deprecated the support page with one legacy destination to FR-618 and added regression coverage for the contrasts and disposition. FR-618 and FR-608 remain review-state; migration is not a blanket linguistic sign-off.
- Outside-matrix inventory after this batch: **33 review / 21 deprecated** (54 files total). Exact-head QA is pending.


## Additional verification — FR-724 control infinitive (2026-12-06)

- Rechecked canonical FR-724 `infinitive-control.md` against legacy `control-infinitive.md` and adjacent FR-511. The current canonical page contains shared-subject and object-control distinctions, `demander à quelqu'un de`, PRO notation, infinitive vs finite clause, prepositional infinitives, the distinction from perception/causative/permissive constructions, Ukrainian contrast, common errors and a practical diagnostic sequence. Construction-specific detail remains linked to FR-721/FR-722/FR-723; clause-level subordination remains under FR-511.
- The legacy page already carries `status: deprecated`, `canonical_ids: []`, and exactly one related target (`infinitive-control`). The register's former `review` label was stale. Added regression coverage; no learner-facing prose or route changed.
- Corrected live outside-matrix count to **31 review / 23 deprecated** (54 total). Exact-head QA for this test and register correction is pending.


## Additional consolidation — FR-457 inversion outside questions (2026-12-06)

- Compared the full support page `inversion.md` with canonical FR-457 `inversion-outside-questions.md` and question-inversion owner FR-426.
- Migrated the distinct non-interrogative examples and diagnostics into FR-457: inversion after `ainsi` and `peut-être`, narrative and locative inversion, postposed new-information subjects, and direct-speech tags (`dit Marie`, `cria-t-il`). Clarified that `-t-` is *t euphonique* and that these patterns are register- and construction-sensitive.
- Kept ordinary and wh-question inversion under FR-426; FR-457 remains the owner of non-interrogative inversion. The old `inversion.md` page is now deprecated with one destination, `inversion-outside-questions`.
- Added regression coverage for the migrated examples and single-target legacy disposition.
- Outside-matrix inventory: **31 review / 23 deprecated** (54 total). Exact-head QA is pending; no pass is claimed for this checkpoint.


## Additional consolidation — FR-726 body parts and clothing (2026-12-06)
- Compared `possession-body-parts-clothes.md` with canonical `body-parts-definite-contrast.md` and the broader `possessive-determiners.md` (FR-099).
- Moved the unique state/clothing examples, contrastive `mes mains` example, and postverbal COD / past-participle diagnostic into FR-726. Kept general possessive morphology in FR-099 and detailed pronominal agreement in its dedicated owner.
- Deprecated the legacy page with one destination. Outside-matrix inventory: **27 review / 27 deprecated** (54 total). Exact-head QA pending.

## Additional consolidation — FR-722 faire + infinitif (2026-12-06)
- Compared the full `faire-infinitive.md` tutorial with canonical `causative-faire-infinitive.md`, including the embedded FR-535 periphrastic-causative section.
- Kept FR-535's broader comparison of faire, laisser and lexical causatives in the canonical destination. Added the legacy-only lexical-`faire` contrast, omitted-agent example, tense series, distinct agreement examples and a short diagnostic check to FR-722; existing role, clitic, perception, laisser and passive treatments were not duplicated.
- Retired `faire-infinitive.md` with the single destination FR-722; its route remains as a legacy page.
- Outside-matrix inventory: **28 review / 26 deprecated** (54 files total). Exact-head QA is pending; no pass is claimed.

## Additional consolidation — FR-735 extraction overview (2026-12-06)

- Compared both legacy pages, `extraction.md` and `extraction-long-distance.md`, with canonical FR-735 `extraction-constructions.md` and the separate FR-688 `long-distance-dependencies.md`.
- FR-735 already contained the substantive taxonomy: interrogative and relative extraction, clefts, long-distance dependencies, extraction vs dislocation/inversion, prepositional relatives, comparative `que`, Ukrainian contrast and diagnostics. The short legacy page added no distinct construction class. The longer overview supplied two concise examples clarifying final-position vs fronted interrogatives and subject-relative `qui`; these are now retained in FR-735.
- Kept intervening-phrase agreement and nested-dependency diagnostics under FR-688; the two extraction overviews now have one legacy destination, FR-735.
- Added regression coverage for the migrated examples and both single-target dispositions.
- Outside-matrix inventory: **29 review / 25 deprecated** (54 files total). Exact-head QA is pending; no pass is claimed.


## Additional consolidation — FR-733 / FR-734 nominal and verbless utterances (2026-12-06)

- Compared both `nominal-utterances.md` and `verbless-nominal-utterances.md` with canonical FR-734 `elliptical-utterances.md` and adjacent FR-733 `phrase-enonce.md`.
- Kept the terminology and structural distinction among `syntagme`, `phrase`, `proposition`, `énoncé` and `énonciation` under FR-733. Consolidated the actual nominal, verbless, fragment-answer and elliptical constructions under FR-734.
- Added to FR-734 the unique counter examples (`Deux billets pour Paris`, short answer fragments), the distinction between nominal exclamatives and verbal exclamatives, negative/evaluative fragments, prosodic interpretation and a diagnostic warning against reconstructing an unexpressed verb where context does not require it.
- Both legacy overviews are now deprecated, have no canonical IDs and point only to FR-734. Added regression coverage for preserved examples, the one-target redirects and the FR-733/FR-734 ownership boundary.
- Outside-matrix inventory: **25 review / 29 deprecated** (54 files total). Exact-head QA is pending; no pass is claimed.


## Additional consolidation — FR-590 / FR-705 passé composé and aspect (2026-12-06)

- Compared `passe-compose-vs-aspect.md` with FR-590 `tense-vs-aspect.md` and FR-705 `tense-vs-aspect-ukrainian.md`.
- Kept the general tense/aspect distinction under FR-590 and the French–Ukrainian mapping under FR-705. Preserved the orphan's unique paired examples (`Hier, j'ai lu le livre`; `Quand j'étais enfant, je lisais beaucoup`) and its contextual decision sequence in FR-705, without duplicating the general theory.
- Retired `passe-compose-vs-aspect.md` with one destination, FR-705, and no canonical IDs. Added regression coverage for the examples, interpretation and redirect.
- Outside-matrix inventory: **24 review / 30 deprecated** (54 files total). Exact-head QA pending.


## Additional consolidation — FR-555 pronominal participle agreement (2026-12-06)

- Compared `pronominal-participe-agreement.md` with canonical FR-555 `pronominal-participle-agreement.md` and broader overview FR-168 `pronominal-agreement.md`.
- Added the orphan's unique COD/COI diagnostics (`succéder à`, `reprocher quelque chose à quelqu'un`), examples with essentially pronominal verbs and passive-pronominal meaning, Ukrainian `-ся` contrast and a boundary note for infinitive constructions. Kept the broader pronominal-verb overview under FR-168.
- Deprecated the legacy page with one FR-555 destination and no canonical IDs; added regression coverage.
- Outside-matrix inventory: **23 review / 31 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-098 / FR-182 demonstrative forms (2026-12-06)

- Compared `pronouns-demonstrative.md` with FR-098 `demonstrative-determiners.md` and FR-182 `demonstrative-pronouns.md`.
- Split by syntactic function: expanded FR-098 with *h aspiré* and nominal *-ci/-là* details; expanded FR-182 with neutral *ce*, *ceci/cela/ça*, *ce qui/que/dont*, the contrast with *celui qui/que* and Ukrainian translation diagnostics.
- Deprecated the combined legacy overview with one FR-182 destination; the canonical pronoun article retains the cross-reference to FR-098. Added regression coverage for both owners and the single redirect.
- Outside-matrix inventory: **22 review / 32 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-446 / FR-178 clitics with infinitives (2026-12-06)

- Compared `pronouns-infinitive.md` with FR-446 `object-pronoun-position.md` and FR-178 `y-en-infinitive.md`.
- Migrated general two-verb clitic placement, verb-government diagnostics, split valency, double clitics, negated infinitives and pronominal infinitives into FR-446. Migrated *y/en* government, replacement and placement contrasts into FR-178; kept causative, permissive and perception constructions under their dedicated owners.
- Deprecated the combined overview with one FR-446 destination and added regression coverage for both canonical owners.
- Repaired literal escaped `\\n` sequences in FR-446 into actual Markdown line breaks and added a regression assertion.
- Outside-matrix inventory: **21 review / 33 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-610 citation overview (2026-12-06)

- Compared `quoting.md` with canonical FR-610 `quotation.md`, punctuation owner FR-620 and direct/indirect-speech punctuation owner FR-057.
- Kept the distinction between full and integrated quotations, and added the explicit warning not to present editorial adaptation as literal quotation to FR-610. Punctuation and typography remain with FR-620/FR-057.
- Retired the duplicate `quoting.md` page with one FR-610 destination and added regression coverage. Confirmed `quotation.md` itself remains the live canonical owner of FR-610, not an orphan.
- Outside-matrix inventory: **20 review / 34 deprecated** (54 files total). Exact-head QA pending.


## Additional consolidation — FR-492–506 relative clauses (2026-12-06)

- Compared `relative-clauses.md` with FR-492 `relative-clause-structure.md`, FR-493 `defining-relatives.md`, FR-494 `nonrestrictive-relatives.md` and FR-505–506 `relative-antecedent.md`.
- Split the diagnostics by topic: relative function and non-duplication of *de/où* in FR-492; restrictive identification and punctuation contrast in FR-493/494; remote antecedents, competing referents, *lequel* agreement signals and proposition-level *ce qui* in FR-505. FR-492 now links the specialized owners.
- Deprecated the combined legacy overview with one FR-492 destination; added regression coverage across all owners.
- Outside-matrix inventory: **19 review / 35 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-482 temporal conjunctions (2026-12-06)

- Compared `temporal-conjunctions.md` with canonical FR-482 `time-clauses.md`.
- Preserved the unique future/future-anterior sequence, the warning that *pendant que* does not mechanically require imparfait, *avant que* / *après que* mood distinction, temporal vs conditional *quand / si* and *depuis que* perspective in FR-482.
- Deprecated the legacy overview with one FR-482 destination and added regression coverage.
- Outside-matrix inventory: **18 review / 36 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-009 / FR-441–450 sentence structure and word order (2026-12-06)

- Kept `sentence-structure.md` as the broad clause-structure hub and linked FR-009, FR-441–450, FR-717 and FR-627.
- Consolidated the duplicate `word-order.md` overview: baseline SVO remains with FR-441/442; predicative distinction with FR-444; clitic position with FR-446; adverbs with FR-447; circumstantial framing with FR-448; cleft/focus and dislocation remain with FR-717/FR-627.
- Deprecated `word-order.md` with one FR-441 destination. Repaired literal escaped newline sequences in the canonical articles touched and added regression coverage for both navigation and real Markdown line breaks.
- Outside-matrix inventory: **17 review / 37 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-014 / FR-059–060 / FR-696 semantic gender (2026-12-06)

- Compared `semantic-gender.md` with FR-014 `grammatical-gender-number.md`, FR-059–060 `noun-gender.md` and FR-696 `fr-gender-vs-ukrainian-gender.md`.
- Split the content by function: grammatical gender vs semantic sex and inanimate nouns under FR-014; person-noun morphology and profession forms under FR-059–060; Ukrainian gender mismatches and the absence of a French neuter noun gender under FR-696.
- Deprecated the legacy overview with one FR-014 destination and added regression coverage across the three owners.
- Outside-matrix inventory: **16 review / 38 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-028 / FR-029 final silent letters (2026-12-06)

- Compared `silent-final-vowels.md` and `silent-final-consonants.md` with FR-028 `final-silent-vowels.md` and FR-029 `final-silent-consonants.md`.
- Preserved the *petit/petite* and *grand/grande* contrasts, final-*e* morphology and distinction from schwa in FR-028; added the C/R/F/L mnemonic caveat, common consonant patterns, *sud* exception and silent written verb morphology in FR-029.
- Both legacy pages are deprecated with one matching canonical destination each. Added regression coverage for examples and redirects.
- Outside-matrix inventory: **14 review / 40 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-617 spatial markers in reported speech (2026-12-06)

- Compared `spatial-markers-reported.md` with canonical FR-617 `reported-speech-place-markers.md`.
- Preserved the *là / là-bas* distance distinction, stable prepositional place groups and the deixis-vs-anaphora diagnostic in FR-617; the canonical article already covered the context-sensitive *ici/là* and *venir/aller* shift.
- Deprecated the legacy page with one FR-617 destination and added regression coverage.
- Outside-matrix inventory: **13 review / 41 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-068–070 singular and plural (2026-12-06)

- Compared `singular-plural.md` with FR-068 `regular-plural.md` and FR-069–070 `irregular-plurals.md`.
- Kept the regular -s model and unchanged -s/-x/-z forms under FR-068; preserved *pneu*, *bal/festival*, *œil/yeux*, *monsieur/messieurs* and *madame/mesdames* with the irregular patterns under FR-069–070. FR-068 now links the irregular owner.
- Deprecated the combined legacy overview with one FR-068 destination and added regression coverage.
- Outside-matrix inventory: **13 review / 41 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-027 schwa / e caduc (2026-12-06)

- Compared `schwa-e-caduc.md` with canonical FR-027 `schwa.md`.
- Consolidated the *petite* example, tempo/register variability, syllable/rhythm explanation and slow-vs-natural listening practice into FR-027; the canonical page already owns the phonological constraints and distinction from silent final *e*.
- Deprecated the legacy overview with one FR-027 destination and added regression coverage.
- Outside-matrix inventory: **12 review / 42 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-016 / FR-653 / FR-665 register and variation (2026-12-06)

- Compared `register-variation.md` with FR-016 `register-variation-parameters.md`, FR-653 `grammatical-variation.md` and FR-665 `norm-vs-variation.md`.
- Split the channel/social-situation/genre framework into FR-016; distribution of attested variants, including *nous/on* and spoken *ne* omission, into FR-653; and norm vs frequency/geography/genre diagnostics, including *soixante-dix/septante*, into FR-665.
- Deprecated the broad legacy page with one FR-016 destination and added regression coverage across the three owners.
- Outside-matrix inventory: **11 review / 43 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-292–294 verb conjugation groups (2026-12-06)

- Compared `verb-groups.md` with FR-292 `first-group-er.md`, FR-293 `second-group-ir.md` and FR-294 `third-group.md`.
- Corrected the earlier candidate mapping: the legacy page describes morphological conjugation groups, not syntactic *groupe verbal* (FR-007/FR-450). Added the three-group overview and cross-links to the canonical morphology owners.
- Deprecated the legacy page with one FR-292 destination and added regression coverage.
- Outside-matrix inventory: **10 review / 44 deprecated** (54 total). Exact-head QA pending.


## Additional consolidation — FR-177–179 / FR-703 y and en (2026-12-06)

- Compared `y-en.md` with FR-177 `y-en-cod-coi.md`, FR-178 `y-en-infinitive.md`, FR-179 `y-en-spoken.md` and FR-703 `y-en-contrast.md`.
- Split the overview by function: COD/COI and person-vs-thing replacement in FR-177; infinitive placement in FR-178; spoken clitic rhythm in FR-179; Ukrainian non-equivalence and varied translations in FR-703.
- Deprecated the broad legacy overview with one FR-177 destination; FR-703 now cross-links the specialist pages. Added regression coverage.
- Outside-matrix inventory: **9 review / 45 deprecated** (54 total). Exact-head QA pending.
