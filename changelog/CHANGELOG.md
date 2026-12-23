# Push Change Log

## 2026-12-23 - main

Commits included in this push:

- `5c19def` - Scoped CCNA practice-lab and topology-sandbox progress storage by
  signed-in user so different users do not share saved local progress.
- `c8008a4` - Removed an extra trailing blank line from the progress-storage
  module.

Validation before push: 5 practice-lab storage tests, targeted ESLint, and
`git diff --check` passed.

## 2026-12-23 - main

Commits included in this push:

- `f148216` - Recovered ENCOR answer keys only for exact, source-verified
  question fingerprints and hid unresolved questions from the All Questions
  exam instead of presenting them as review-only.

Validation before push: 116 targeted ENCOR and question-bank tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-18 - main

Commits included in this push:

- `e1863db` - Enlarged the Why Choose MATEKK poster in the page and added a
  lightbox with fit-to-screen and original-size viewing controls.

Validation before push: `npm run build` passed.

## 2026-12-18 - main

Commits included in this push:

- `4caa384` - Fixed the Why Choose MATEKK ASEAN portrait crop to preserve the
  full top and bottom of the poster with `object-contain`.

Validation before push: `npm run build` passed.

## 2026-12-18 - main

Commits included in this push:

- `67d65f7` - Replaced the Why Choose MATEKK homepage image with the
  Engr. Mark Anthony Melendres ASEAN Philippines 2026 portrait poster and
  updated the image alt text.

Validation before push: `npm run build` passed.

## 2026-12-18 - main

Commits included in this push:

- `eee50d0` - Improved CCNA and Fortinet Google search metadata for Philippines
  searches, added FortiOS 8.0.3 metadata, and strengthened organization-level
  location and training structured data.
- Updated the visible FortiOS page to identify FortiOS 8 and 8.0.3.
- Removed an unrelated CCNA FAQ block that was present in the working changes.

Validation before push: `npm run build` passed.

## 2026-12-18 - main

Commits included in this push:

- `5dfb701` - Recovered ENCOR review-only items using a unique same-part
  reviewed-question match when the live prompt is incomplete or polluted by
  exhibit text.

Validation before push: 115 targeted ENCOR and question-bank tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-18 - main

Commits included in this push:

- `d89b68c` - Restored the missing Catalyst Center hostname-code question as a
  scored, self-contained item instead of a review-only placeholder.

Validation before push: 113 targeted ENCOR and question-bank tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-18 - main

Commits included in this push:

- `5741d54` - Recovered repeated ENCOR questions by matching their choice text
  to the unique reviewed question, instead of leaving them as review-only
  placeholders.

Validation before push: 112 targeted ENCOR and question-bank tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-18 - main

Commits included in this push:

- `17f89b6` - Fixed truncated CCNP ENCOR exhibit prompts falling through to
  review-only placeholders by matching unique reviewed prompt fragments.

Validation before push: 109 targeted ENCOR tests and `npm run build` passed.

## 2026-12-18 - main

Commits included in this push:

- `e8d9dbd` - Moved the ENCOR All Questions finish action to the low-emphasis
  link position and added admin-only direct question navigation.

Validation before push: 108 ENCOR tests, targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-18 - main

Commits included in this push:

- `5ea512b` - Enlarged exam exhibits while preserving expansion, formatted
  terminal-style choices correctly, recovered exhibit-prefixed ENCOR questions,
  and added an early Finish Exam action for the ENCOR All Questions exam.

Validation before push: 108 ENCOR tests, targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `22ebd87` - Reverted the ENCOR scoring and exam-availability fixes from
  `bf895cc` and `816e5d8`, restoring the prior question-handling behavior.

Validation before push: 107 focused ENCOR and question-bank tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `bf895cc` - Kept CCNP ENCOR exams available when a Supabase row cannot be
  scored, excluded ungradable rows from exams, and surfaced their IDs and
  bank-load errors on the dashboard.

Validation before push: 106 focused ENCOR tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `816e5d8` - Recovered repeated ENCOR prompts using their part and choice
  data, rejected ungradable bank rows, and prevented review-only questions in
  v1.1 and v1.2 exam sessions.

Validation before push: 111 focused tests, targeted ESLint, `npm run build`,
`git diff --check`, and direct Supabase validation (v1.1: 73 questions;
v1.2: 680 exam questions; all gradable).

## 2026-12-14 - main

Commits included in this push:

- `ad3519d6` - Added Network+ page-specific SEO, added Smart Home to the
  sitemap, clarified Smart Home service copy, added CCNA FAQs, and removed the
  CCNP location section.
- `2186c709` - Merged the latest main updates, including CCNP switching and
  router-password lab changes.

Validation before push: `npm run build`, targeted ESLint for changed source and
test files, 8 focused CCNP tests, generated SEO/canonical and sitemap checks,
and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `740bf8e` - Added unique Philippines-focused SEO titles and descriptions for
  all six Fortinet training pages.

Validation before push: `npm run build`, targeted SEO ESLint, generated metadata
and canonical checks for all six Fortinet routes, and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `c3363b22` - Removed arrows from CCNP practice lab cards and made each full
  card clickable.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `d25d509` - Generated self-canonical static pages for every sitemap URL,
  added route-specific SEO metadata, and redirected the obsolete Fortinet NSE4
  URL to the current FortiOS page.

Validation before push: targeted SEO ESLint, `npm run build`, static canonical
checks for 45 sitemap/service routes, Vercel rewrite coverage (44/44 sitemap
routes), and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `3755883` - Added CCNP ENCOR v1.1/v1.2 exam-version selection and renamed the
  Supabase ENCOR bank to `CCNP ENCOR v1.2`.
- Resolved the merge with `origin/main` while preserving the promoted Part 8
  exam questions and live Supabase question-bank loading.

Validation before push: 105 focused ENCOR tests and `npm run build` passed,
with no remaining merge conflicts.

## 2026-12-14 - main

Commits included in this push:

- `b017ae5` - Added IndexNow notifications for changed pages and moved ENCOR
  Part 8 into standard exams, including Supabase-loaded exam formats.

Validation before push: ENCOR exam-format tests (104/104), `npm run build`,
targeted ESLint (with the existing `react-hooks/set-state-in-effect` finding
suppressed), and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `9cafd11` - Organized CCNP ENCOR materials under `CCNPEncor` and added the
  separate `CCNPEnarsi` folder.
- `e20f05d` - Matched the ENCOR Start Quiz button sizing to the other hero
  buttons and updated imports for the new folder structure.
- `803862f` - Merged current `origin/main`, moved the newly added Part 8
  question bank into the ENCOR folder, and fixed static SEO generation to read
  the newly written build output.

Validation before push: `npm run build`, ENCOR/CCNA focused tests (113/113),
targeted ESLint, and `git diff --check` passed.

## 2026-12-14 - main

Commits included in this push:

- `0364abf` - Added editable keyword metadata for Cisco, CompTIA, and Fortinet
  course pages.
- `48745e7` - Recorded the SEO keyword metadata changes in the changelog.
- `0ac73e5` - Merged main updates before the SEO changes.
- `69125c9` - Added CCNA FAQs and page metadata, corrected the CCNA badge
  description, updated exam matching behavior, and added ENCOR Part 8 content
  and exhibits.
- `adbb103` - Merged the latest main changes and combined ENCOR prompt recovery
  with numbered matching support.

Validation before push: CCNP/ENCOR test suites (149/149), targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-12-13 - main

Commits included in this push:

- `5c9574bd` - Restore choices for incomplete Supabase ENCOR questions when a
  unique matching bundled question is available.

Validation before push: ENCOR exam-format tests (92/92), targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-12-13 - main

Commits included in this push:

- `70707b72` - Fill ENCOR module quizzes from the bundled bank when Supabase
  has insufficient questions for a module, and show a friendlier load error.

Validation before push: ENCOR module quiz tests (4/4), targeted ESLint,
`npm run build`, and `git diff --check` passed. The build reported the
existing chunk-size warning.

## 2026-12-13 - main

Commits included in this push:

- `ba4053e1` - Classify ENCOR module quiz questions using Supabase topic labels
  before falling back to prompt keywords.
- `c3b98293` - Merged the latest origin/main updates with the ENCOR quiz fix.

Validation before push: ENCOR module quiz tests (3/3), targeted ESLint,
`npm run build`, and `git diff --check` passed. The build reported the
existing chunk-size warning.

## 2026-12-13 - main

Commits included in this push:

- `1f6a4f4f` - Reverted the ENCOR Part 4 review preview.
- `e760ab86` - Reverted the Supabase-backed ENCOR exam loader.
- `d54b32aa` - Reverted ENCOR module resources and exhibits.
- `804d21b8` - Reverted ENCOR preview exhibit fixes.
- `bcbd7809` - Reverted ENCOR preview exhibit polish.
- `822f6ebf` - Reverted the ENCOR module 6.2 addition.
- `856bcdee` - Reverted the ENCOR module 6.1 addition.
- `988f8ff9` - Reverted ENCOR preview redraws and early-finish behavior.
- `5f620f52` - Reverted ENCOR modules 6.4-6.8.
- `995b6916` - Removed a stale build entry.
- `d78edc31` - Connected ENCOR exams to the live Supabase question bank.
- `dd2ad39d` - Initialized live ENCOR exam formats.
- `45194334` - Waited for live exam formats before rendering the exam UI.
- `494c74b2` - Separated CCNP exam implementation from shared code.
- `a72ece4c` - Rendered Supabase exhibit content.
- `98818caf` - Split embedded ENCOR choices into structured options.
- `a5a60170` - Merged origin/main and resolved CCNP ENCOR route, question-bank,
  and exhibit conflicts.

Validation before push: ENCOR tests (93/93), targeted ESLint, `npm run build`,
and `git diff --check` passed. The build reported the existing chunk-size
warning.

## 2026-12-13 - main

Commits included in this push:

- `83d5a45` - Moved embedded ENCOR A-D choices into native single-choice
  questions, corrected drag-and-drop matching behavior, and added a
  cross-bank regression audit.

Validation before push: ENCOR exam-format tests (93/93), `npm run build`, and
`git diff --check` passed. The build reported the existing chunk-size warning.

## 2026-12-13 - main

Commits included in this push:

- `6019d63` - Fixed ENCOR drag-and-drop question formats, matching direction,
  answer mappings, and a RESTCONF response exhibit across Parts 5-7.

Validation before push: ENCOR exam-format tests (92/92), `npm run build`, and
`git diff --check` passed. The build reported the existing chunk-size warning.

## 2026-12-13 - main

Commits included in this push:

- `e90ae6f` - Audited ENCOR Part 7 exhibits, corrected question data and
  redraws, removed unused exhibit assets and the duplicate question, and added
  coverage checks.

Validation before push: ENCOR exam-format tests (89/89), `npm run build`, and
`git diff --check` passed. The build reported the existing chunk-size warning.

## 2026-12-12 - main

Commits included in this push:

- `188037c` - Added the ENCOR Part 4 review preview with redrawn exhibits.
- `8e5b7cb` - Corrected ENCOR Part 4 question content and validation.
- `3eaa071` - Added ENCOR Parts 5-7, related exhibits and tests, updated the
  course catalog and SEO metadata, and restored the CCNA page to its
  pre-SEO version.
- `26d6536` - Integrated current main updates with Noah's ENCOR changes.
- `44dfcac` - Removed trailing whitespace from the restored CCNA page.

Validation before push: ENCOR exam-format tests (88/88), `npm run build`, and
`git diff --check origin/main..HEAD` passed. The build reported the existing
large-chunk warning.

## 2026-12-12 - main

Commits included in this push:

- `3fbdb5f` - Routed the CCNP Enterprise catalog and legacy dashboard to ENCOR,
  and added a confirmation switch between ENCOR and ENARSI.
- `a9cd3a5` - Merged the latest `origin/main` updates while preserving the
  course switch and integrating the live ENCOR exam and quiz bank.

Validation before push: 90 focused ENCOR tests, targeted ESLint,
`npm run build`, and `git diff --check` passed. The build reported the existing
large-chunk warning.

Tracking begins 2026-10-17.

## 2026-12-11 - main

Commits included in this push:

- `9d72d2f` - Corrected ENCOR Part 4 question exhibits, answer explanations,
  and ambiguous or inaccurate question wording.

Validation before push: ENCOR exam-format tests (83/83) and `git diff --check`
passed.

## 2026-12-11 - main

Commits included in this push:

- `927617b` - Added the 83-question ENCOR Part 4 review preview with
  interactive question types and eight redrawn exhibits, keeping Part 4 out of
  standard exam formats.

Validation before push: ENCOR exam-format tests (77/77), targeted ESLint,
`npm run build`, and `git diff --check` passed. The build reported the existing
large-chunk warning.

## 2026-12-11 - main

Commits included in this push:

- `a254a060` - Kept questions with missing exhibits or unparseable answers out
  of timed ENCOR formats, appended them to All Questions with review warnings,
  and preserved distinct variants while removing exact duplicates.

Validation before push: ENCOR exam-format tests (75/75), targeted ESLint,
production build, and `git diff --check` passed.

## 2026-12-11 - main

Commits included in this push:

- `e7fd2b38` - Preserved the missing-exhibit marker when an item also has
  unparseable choices, so those questions remain labeled in All Questions.

Validation before push: ENCOR exam-format tests (75/75), targeted ESLint,
production build, and live-bank verification confirmed all 240 flagged
questions appear only at the end of All Questions.

## 2026-12-11 - main

Commits included in this push:

- `fcd116b5` - Connected the ENCOR exam picker to the usable live Supabase
  question bank, so All Questions includes and shuffles the complete available
  bank. Added regression coverage for all 624 imported questions.

Validation before push: ENCOR exam-format tests (73/73), targeted ESLint,
production build, and `git diff --check` passed.

## 2026-12-11 - main

Commits included in this push:

- `b0391d28` - Merged the latest remote `main` updates, including new ENCOR
  modules, with the exam UI alignment.
- `5ae11857` - Aligned the ENCOR question heading, exhibit spacing, and final
  submit action with the shared CCNA exam UI.
- `601715f8` - Added the live Supabase CCNP ENCOR question-bank loader to the
  composite exam, with the bundled ENCOR bank retained as a fallback. Added
  `multiple_select` support to the shared bank converter.

- `6ddb8856` - Updated the ENCOR/CCNP module integration and local exhibit
  coverage before the final main synchronization.
- `fe3b69d2` - Added the complete staged CCNP ENCOR knowledge-hub resources,
  tutorial articles, exhibit images, curriculum routes, and the main-branch
  build configuration fix.
- `249528df` - Merged the latest `origin/main` history with the ENCOR module
  updates while preserving the newer remote ENCOR curriculum and routes.

Validation before push: production `npm run build` passed after removing the
missing `pandesal.html` build entry and resolving the merge. `git diff --check`
passed before the merge commit.

## 2026-12-11 - main

Commits included in this push:

- `a3196a2` - Refined ENCOR VLAN and WLAN exhibits, and replaced the incomplete
  NETCONF item with an illustrative unknown-namespace error reply.

Validation before push: ENCOR exam-format tests (72/72), targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-12-11 - main

Commits included in this push:

- `4e012ec` - Fixed ENCOR preview SVG dimensions so exhibit diagrams render in
  the exam and full-screen viewer, removed a misattributed exhibit, and marked
  incomplete exhibits for review.

Validation before push: ENCOR exam-format tests (72/72), targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-12-11 - main

Commits included in this push:

- `6d1bdfc` - Replaced ten ENCOR preview exhibits with local SVG redraws,
  marked the incomplete NETCONF error exhibit, and added preview-only early
  finish-to-score.

Validation before push: ENCOR tests (71/71), ESLint on changed exam files,
`npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `dfdeae3` - Added a Finish exam action to the submitted-answer review that
  returns to the score summary without discarding the completed attempt.

Validation before push: targeted ESLint, ENCOR exam-format tests (69/69),
`npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `5fc0d44` - Separated Part 3 CLI/API exhibits from question text and
  displayed the TACACS+ log output in a terminal-style panel.

Validation before push: targeted ESLint, ENCOR exam-format tests (69/69),
`npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `d536db1` - Added the ENCOR Part 3 question bank, interactive question
  types, exhibits, and latest-addition review preview.

Validation before push: targeted ESLint, ENCOR exam-format tests (67/67),
`npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `8cec09a` - Integrated the current ENCOR Knowledge Hub lessons on `main` and
  reconciled sidebar and route conflicts while preserving 5.2–5.4.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `90bde95` - Added CCNP ENCOR Security tutorials 5.2 CoPP, 5.3 AAA, and 5.4
  MACsec, with Knowledge Hub routes and configuration guidance.

Validation before push: targeted ESLint, editor diagnostics, `npm run build`,
and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `37744020` - Lowered and centered the side-by-side CCNA and CCNP ENCOR hero
  cards under the person holding the laptop, revealing more of its screen.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `922db82f` - Added CCNP ENCOR tutorials for SD-WAN, virtualization, and
  infrastructure topics, with figures and searchable sidebar navigation.

Validation before push: targeted ESLint for CCNP routes, articles, and
curriculum, `npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `202a79e` - Restored rotation of the hero passer boxes within their selected
  certification groups.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `8e8196b` - Lowered and shifted the CCNA and CCNP ENCOR hero cards left so
  they overlap the hero circle more.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `18db0fd` - Added selectable CCNA and ENCOR passer categories to the
  homepage testimonials, filtering the rotating cards by certification.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `0a8b67f` - Removed the full-width passer section and placed the CCNA and
  CCNP ENCOR cards together on the left side of the homepage hero.

Validation before push: targeted ESLint and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `b0faf35` - Added a homepage section with compact CCNA and CCNP ENCOR passer
  cards and bold certification labels.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `f2a0644` - Clarified the CCNA page's face-to-face and online training options
  and corrected the certification badge alt text.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `fcf1374` - Generate route-specific initial HTML metadata and canonical URLs
  for CCNA and CCNP Enterprise pages, and route Vercel requests to those files.

Validation before push: targeted ESLint, `npm run build`, generated route HTML
checks for titles/descriptions/canonicals, Vercel JSON validation, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `06a2db1` - Added CCNA 200-301 and CCNP Enterprise ENCOR/ENARSI exam names
  and codes to route-specific SEO metadata; moved reviewed ENCOR Part 2 into
  standard exam formats and removed it from the owner-only latest-addition
  preview.

Validation before push: targeted ESLint, ENCOR exam-format tests (65/65),
`npm run build`, and `git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `c1451ea` - Protected the CCNA practice lab behind sign-in with a return to
  the requested page, and updated the CCNA landing page with course details,
  passer testimonials, and beginner and duration FAQs.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-08 - main

Commits included in this push:

- `3a43b75` - Updated CCNA page SEO title, heading, and description to emphasize
  certification training in the Philippines, hands-on practice with real Cisco
  equipment in Marikina, and an online training option.
- `d226aec` - Merged the latest `origin/main` changes into Noah before pushing
  the CCNA SEO update.

Validation before push: targeted ESLint for the two SEO files and
`git diff --check` passed.

## 2026-12-06 - main

Commits included in this push:

- `7ed03ff` - Added all 83 CCNP ENCOR Part 2 questions and native exhibits,
  including drag-and-drop interactions, and integrated the bank into standard
  exam formats and the owner-only latest-addition preview.

Validation before push: focused ENCOR exam-format tests (64/64), targeted
ESLint, `npm run build`, and `git diff --check` passed. Vite emitted a
non-fatal large-chunk advisory.

## 2026-12-06 - main

Commits included in this push:

- `779fb88` - Added an owner-only ENCOR latest-part review preview, kept
  unfinished exam formats visible but disabled, restored CCNA native exhibits
  and saved prompts, and highlighted terminal blank markers.

Validation before push: focused CCNA exhibit regressions (5/5), focused
ENCOR/session/access/route/blank-marker regressions (15/15), targeted ESLint,
`npm run build`, and `git diff --check` passed. The full CCNA bank-converter
suite remains red (46/156 passed; 110 failures), primarily from legacy exhibit
mapping and question-order assertions. VS Code test discovery did not find
matching test items, and the CCNA composite test cannot be run directly with
Node because its module graph uses Vite-only imports. The build completed with
non-fatal chunk warnings.

## 2026-12-06 - main

Commits included in this push:

- `6b646dc` - Convert all 12 ENCOR Part 1 drag-and-drop prompts to actual
  draggable controls, preserve each prompt's source/target direction, and
  support repeated choices where required.

Validation before push: ENCOR Part 1 tests (4/4), targeted ESLint,
server-rendered checks for all 12 draggable controls, `npm run build`, and
`git diff --check` passed. Build reports the existing non-fatal large-chunk
warning.

## 2026-12-06 - main

Commits included in this push:

- `489e585` - Replace all 17 screenshot-based ENCOR Part 1 exhibits with
  native text/SVG exhibits, correct quoted answer choices, and refresh saved
  exam sessions from the current question bank.

Validation before push: ENCOR Part 1 tests (3/3), targeted ESLint,
`npm run build`, and `git diff --check` passed. Build reports the existing
non-fatal large-chunk warning.

## 2026-12-06 - main

Commits included in this push:

- `57f8c5a` - Added the CCNP ENCOR Part 1 bank with 86 unique questions and
  17 exhibits, plus dedicated exam routes and Short/All Questions formats.
  Medium and Long remain unavailable until the bank has enough unique questions.

Validation before push: five focused exam and route tests, targeted ESLint,
`npm run build`, and `git diff --check` passed. Vite emitted a non-fatal
large-chunk warning.

## 2026-12-06 - main

Commits included in this push:

- `c7e1c88` - Kept the View All Modules link disabled on the general CCNP
  Enterprise and ENARSI dashboards, enabling it only for ENCOR.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-06 - main

Commits included in this push:

- `8f4351f` - Added the CCNP ENCOR Knowledge Hub with searchable modules,
  responsive jump navigation, tutorial resources, and a dashboard entry point.
- `0a4ef51` - Integrated the latest `origin/main` history while preserving the
  CCNP ENCOR hub and the ENCOR/ENARSI specialization routes.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-06 - main

Commits included in this push:

- `7d43d1e` - Added the CCNP Enterprise ENCOR/ENARSI selection modal and
  specialization-specific dashboards with exam descriptions and focus areas.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed.

## 2026-12-06 - main

Commits included in this push:

- `9f88f4e` - Hide source, replacement, and offline exhibit screenshots
  from student-facing CCNA short, medium, long, and All Questions exams while
  preserving native text/diagram exhibits.

Validation before push: focused screenshot-suppression regression, targeted
ESLint, production build, and `git diff --check` passed. The broader CCNA bank
converter suite still reports unrelated exhibit-mapping assertion failures.

## 2026-12-06 - main

Commits included in this push:

- `50b569b` - Also hide raster exhibit screenshots from administrators
  inside CCNA exam views, including All Questions exams.

Validation before push: focused screenshot-suppression regression, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-12-05 - main

Commits included in this push:

- `6847e88` - Replace the oversized four-router subnet after-exhibit image
  with a compact native topology, correct the subnet labels, and suppress
  stale images across online, bundled, and offline question banks.

Validation before push: targeted ESLint, production build, `git diff --check`,
and Vite runtime checks for rendering and stale-image suppression across
question-bank paths.

## 2026-12-05 - main

Commits included in this push:

- `71b5a81` - Resolve live CCNA exhibit mappings across database and legacy
  IDs so native replacements suppress stale images, and trim/center the
  remaining oversized exhibit layouts.

Validation before push: targeted ESLint, production build, `git diff --check`,
and a Vite runtime check confirming the mapped native exhibit replaces the
linked legacy screenshot.

## 2026-11-23 - main

Commits included in this push:

- `49dfa43` - Resolve legacy question 852's EIGRP topology by prompt when the
  live database ID differs, and remove the obsolete exhibit lead-in when a
  mapped native topology is available.

Validation before push: all 151 CCNA bank-converter tests, all 51 CCNA
composite-exhibit tests, and `git diff --check` passed.

## 2026-11-23 - main

Commits included in this push:

- `e935517` - Added native diagrams for 48 legacy topology exhibits, retained
  source comparisons where needed, removed unrelated images from two matching
  questions, and rebuilt the router-on-a-stick exhibit by prompt.

Validation before push: all 151 CCNA bank-converter tests, all 50 CCNA
composite-exhibit tests, and `git diff --check` passed.

## 2026-11-23 - main

Commits included in this push:

- `6a8abae1` - Resolve CCNA exhibit mappings by prompt when live database IDs
  differ, restore five source-matched image exhibits, and clarify Q24's
  alternate-route details.

Validation before push: 48 CCNA composite tests, 151 CCNA bank-converter tests,
and `git diff --check` passed.

## 2026-11-23 - main

Commits included in this push:

- `89e4bd8` - Restore question 624's partially reconstructed OSPF terminal in
  the legacy and database-backed banks, strip its unsupported exhibit lead-in,
  and preserve its options and answer.

Validation before push: all 150 `ccnaBankConverter.test.js` tests, targeted
ESLint, `npm run build`, and `git diff --check` passed.

## 2026-11-23 - main

Commits included in this push:

- `beff369` - Remove the unsupported exhibit lead-ins from self-contained CCNA
  questions 702 and 809 in the database-backed bank, and restore question
  1148's recreated terminal in the legacy/offline bank.

Validation before push: focused CCNA suites, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-23 - main

Commits included in this push:

- Pending commit - Added a React render error boundary and replaced the empty
  unknown-route page with a responsive 404 screen, preventing routing and
  hydration failures from leaving users on a blank view.
- Pending commit - Fixed the online CCNA JSON-object exhibit by applying the
  existing illustrative text replacement to database bank ID 682, preventing
  the stale missing image URL from rendering.

Validation before push: production build passed; targeted changes verify the
application root and unknown-route fallback.

## 2026-11-22 - main

Commits included in this push:

- `37d9cfa` - Restored the original matching question type for all 13 legacy
  questions marked with unused options or values, removed the drag-and-drop
  progression override, and bumped the offline question cache to v6.

Validation before push: 192 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `680ce50` - Let grouped drag-and-drop questions advance once each category
  has an assignment, while retaining original unused-option wording and
  grading incomplete mappings as incorrect.

Validation before push: 193 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `83e191c` - Prefer bundled exhibit images over stale database URLs for mapped
  CCNA exhibit questions and bump the offline question-bank cache to v5.

Validation before push: 147 focused CCNA tests, targeted ESLint, and
`npm run build` passed. The build emitted a non-fatal chunk-size warning.

## 2026-11-22 - main

Commits included in this push:

- `2aa65bc` - Converted 13 legacy matching questions that mark unused options,
  values, commands, or answers into drag-and-drop while preserving their
  answer mappings and offline behavior.

Validation before push: 192 focused CCNA tests, `npm run build`, and
`git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `3d93d79` - Initially changed repeated-answer dropdowns to drag-and-drop.
- `b39487c` - Reverted that interaction change; repeated-answer questions use
  the existing numbered input mode.
- `2ddc245` - Expanded legacy 39's two-switch configuration exhibit to fill its
  display box.
- `6b65e71` - Removed a redundant offline interaction override.

Validation before push: 190 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `d98e525` - Fixed the DC-1/HQ-1 Question 299 live and offline drag-and-drop
  rendering and bumped the offline CCNA bank cache so stale dropdown data is
  refreshed.

Validation before push: 189 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `3888ec1` - Reverted the overbroad drag-and-drop normalization changelog.
- `e498434` - Reverted the overbroad conversion of prompts containing drag
  instructions. Numbered and instruction-only matching questions remain unchanged.
- `a30e235` - Preserved the image-based DC-1/HQ-1 Question 299 as drag-and-drop
  across live and offline banks.

Validation before push: 189 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `27dbd44` - Fixed legacy 617's drag-and-drop interaction, removed duplicated
  text from five mapped exhibits, and changed the SW11 VLAN exhibit canvas to
  white.

Validation before push: 43 CCNA exhibit tests, 146 bank-converter tests,
targeted ESLint, `npm run build`, and `git diff --check` passed.

## 2026-11-22 - main

Commits included in this push:

- `5568021` - Completed the CCNA CLI terminal-exhibit audit across the
  All Questions and offline paths, corrected legacy 909/816/1159 handling,
  redrew legacy 50/59, and preserved answer data.

Validation before push: 187 focused CCNA tests, targeted ESLint,
`git diff --check`, and the production build passed. The build emitted
non-fatal chunk warnings.

## 2026-11-22 - main

Commits included in this push:

- `6bd8d62` - Completed the CCNA exhibit corrections, including matching
  exhibits and offline bank rendering/grading fixes.

Validation before push: 196 CCNA tests, `npm run build`, and the production
offline-cache check passed (789/789 image assets cached; 20 CCNA exhibit
images rendered with network access disabled). The authenticated exam route
could not be verified because the test browser had no valid session.

## 2026-11-21 - main

Commits included in this push:

- `c7fd1d2` - Prewarm the complete CCNA question bank when users open the
  CCNA page while online, so database-backed offline exams are prepared
  without requiring the All Questions exam to be opened first.

Validation before push: targeted ESLint and production build passed.

## 2026-11-21 - main

Commits included in this push:

- `aed7bc7` - Merged the completed Noah CCNA exhibit rollout into main.
- `b675698` - Fixed stale offline cached-bank and saved-session exhibits.
- `fa76c09` - Completed and aligned the refer-to-exhibit audit fixes.
- `7f84f2d` - Aligned Noah's exhibit subsystem with main and added cache
  invalidation for offline CCNA exams.
- `6e9c729` - Clarified the remaining partial exhibit/source conflicts.

Validation before push: 139 CCNA bank-converter tests, 37 shared exhibit
tests, targeted ESLint, production build, and `git diff --check` passed.

## 2026-11-21 - main

Commits included in this push:

- `c594b56` - Completed the CCNA refer-to-exhibit audit fixes across the
  offline, live/legacy, and shared exam paths. Hid mismatched raw exhibits,
  added source-backed and clearly labeled partial redraws, and added focused
  375-item bank consistency regressions.

Validation before push: 137 CCNA bank-converter tests, 37 shared exhibit
tests, targeted ESLint, production build, and `git diff --check` passed.

## 2026-11-21 - main

Commits included in this push:

- `a64fd79` - Removed the Refer-to-Exhibit offline exam card and its
  availability note from the CCNA exam selector; the audit route remains
  development-only.

Validation before push: targeted ESLint, `npm run build`, and
`git diff --check` passed. Verified the production bundle contains no
Refer-to-Exhibit card or offline-availability message.

## 2026-11-21 - main

Commits included in this push:

- `74d1156` - Completed the CCNA exhibit redraw audit, added source-backed
  topology and terminal corrections with regression tests, and redrew the
  R14–R86 PC10 host-route exhibit from the supplied screenshot. Kept the
  audit-only exam route development-gated.

Validation before push: 136 focused CCNA tests, targeted ESLint,
`npm run build`, and `git diff --check` passed.

## 2026-11-20 - main

Commits included in this push:

- `ce17cc8` - Hid the Refer-to-Exhibit card and route from production builds
  while keeping them available in development.

Validation before push: focused exam-route tests, targeted ESLint, production
build, and `git diff --check` passed. The production bundle contains neither
the offline-exhibit route nor its exam-card summary.

## 2026-11-20 - Noah

Commits included in this push:

- `9c59c37` - Bundled the supplied CCNA exhibit images and mapped them to the
  offline Refer-to-Exhibit question bank.
- `d45d827` - Recorded the rebased offline exhibit push.
- `7accf1a` - Added the Refer-to-Exhibit exam card and route to main.
- `398dbc4` - Kept the Refer-to-Exhibit exam offline-only on main.
- `c58277a` - Added corrected exhibit panels and legacy image mappings,
  redrew native exam exhibits, and aligned live and offline question data.
- `aa7c59c` - Merged the latest main exam rollout into Noah.

Validation before push: 83 focused CCNA tests, targeted ESLint, production
build, and `git diff --check` passed. ESLint disabled the existing
`react-refresh/only-export-components` rule for the CCNA question-bank module.

## 2026-11-20 - main

Commits included in this push:

- `c58277a` - Added corrected exhibit panels and legacy image mappings,
  redrew native exam exhibits, and aligned live and offline question data.
- `aa7c59c` - Merged the latest main exam rollout into Noah.

Validation before push: 83 focused CCNA tests, targeted ESLint, production
build, and `git diff --check` passed. ESLint disabled the existing
`react-refresh/only-export-components` rule for the CCNA question-bank module.

## 2026-11-20 - main

Commits included in this push:

- Restored Refer to Exhibit as an offline-only main-deployment exam; hidden when the app is online.

- Bundled Refer to Exhibit exam on public main deployments, including the CCNA exam card and route.

- `9c59c37` - Bundled the localhost/offline-only CCNA exhibit images and mapped them to the Refer-to-Exhibit question bank.

Validation before push: `npm run build` passed. Focused CCNA tests passed 47 of 48 checks; the remaining question 1321 PAT assertion is unrelated to the offline exhibit mapping.

## 2026-11-20 - main

Commits included in this push:

- `0d73e7b` - Simplified CCNA practice-lab cards to show titles and descriptions
  without difficulty, lab-number, or bonus badges, and removed the topology
  difficulty badge.

Validation before push: 17 practice-lab regression tests, targeted ESLint, and
the production build passed. Vite reported a large-bundle warning.

## 2026-11-20 - main

Commits included in this push:

- `967854a` - Added device-local autosave and restoration for CCNA practice
  labs and the topology sandbox, preserved separate worksheet and terminal
  attempts when switching views, and surfaced local-storage failures.

Validation before push: 21 practice-lab and storage tests, targeted ESLint,
production build, and browser checks for worksheet drafts, terminal state, and
sandbox topology surviving reloads passed. Vite reported a large-bundle warning.

## 2026-11-20 - main

Commits included in this push:

- `ad08531` - Featured Labs 6-11, kept the worksheet as the default, added
  draggable sandbox devices, and blocked unsupported same-device connections.

Validation before push: all 17 practice-lab tests, targeted ESLint, production
build, Packet Tracer build-guide setup and solution replay for all 11 labs
(featured Labs 6-11 first), and browser checks for lab ordering, grid layout,
and connection handling passed.

## 2026-11-20 - main

Commits included in this push:

- `436e69a` - Corrected CCNA practice-lab topology and setup guidance, improved
  Packet Tracer preconfiguration, and expanded topology and simulator regression coverage.
- `5db117d` - Added model-specific device recommendations, cable/interface
  mappings, Packet Tracer notes, and build-guide tests for all 11 labs.
- `15396e9` - Recorded the Packet Tracer build-guide changes in the changelog.
- `00c38ec` - Completed the lab audit and fixes, added matching-question report
  output, and expanded topology, worksheet, and solution regression tests.
- `8dcc9c0` - Integrated the latest main while preserving CCNA exam and
  offline-exhibit changes.

Validation before push: 17 practice-lab tests, CCNA classifier tests, targeted
ESLint, production build, and Git whitespace checks passed.

## 2026-11-20 - fix/ccna-recreate-exhibit-images

Commits included in this push:

- `5db117d` - Improved the Packet Tracer build steps for all 11 CCNA practice
  labs with model-specific device recommendations, cable and interface
  mappings, Lab 11 router-ID corrections, and focused build-guide regression
  coverage.

Validation before push: 15 focused practice-lab tests, production build, and
Git whitespace checks passed.

## 2026-11-16 - main

Commits included in this push:

- `5cf2c9c` - Corrected CCNA practice-lab topology and verification instructions,
  added missing VLAN setup, and removed nonexistent default gateways from the
  Packet Tracer setup guide.

Validation before push: 14 practice-lab tests, targeted ESLint, production
build, and Git whitespace checks passed. Vite reported its large-chunk advisory.
