# Frozen portfolio baseline — 13 November 2026

Status: **FROZEN — local design, content, assets and interaction baseline.**

Danny explicitly requested a careful end-to-end cross-check and complete freeze. No material defect was found in the tested local scope. No application layout, content, animation, dependency or PDF change was needed in this review. The only implementation addition is a read-only checksum verifier and its npm command.

## What is frozen

- Personal employee/professional identity: Engineering Manager at Relfor Labs, Pune; owner-confirmed independent end-to-end delivery of two employer production assistants. Anonymous appointment/reservation examples; no personal-product traces, invented metrics, new title/contact address, formal evaluation or management-scope claims.
- Upright Inter, near-black/charcoal/soft-white/sage/copper palette, compact type and controls, current portrait composition and native scrolling.
- Wave-only navigation, active section pill, hero actions, AI showcase as a separate reading viewport, six-role career journey/year index, three-state Approach, scroll-filled AI/background paths, contact/footer.
- Current resume route, one-page selectable PDF, icon, sharing image, 404 recovery and noindex/nofollow local status.
- Exact source/configuration/runtime-asset files in `frozen-baseline.manifest.json`, with Node22.23.5 and the existing package lock. Retired source stays recovery material; it is not reintroduced into the page.

A later explicit request reopens only that requested scope. Do not redesign, expand copy, swap fonts/palette, add effects/packages or restore older variants merely because a new reference exists. Do not regenerate the manifest just to silence drift. Review the requested change, preserve facts and unrelated accepted choices, verify the affected behavior, then update the freeze record. This is an operating contract, not filesystem locking or a release approval.

## Verification completed in this review

| Area | Current evidence |
|---|---|
| Homepage layout |14 actual Chrome viewport sizes:320×568,360×640,390×844,430×932,540×720,600×800,800×800,801×800,900×800,901×800,1024×320,1024×768,1440×900,1920×1080. No tested text/document overflow, italic styling or visible action target below44px. Portrait loaded. |
| Resume layout |9 actual sizes including320px,700/701px boundary and1024×320. No checked text/document overflow, italic styling or undersized visible links. |
| Navigation |36 native-link actions across390×844 and1440×900, all expected hashes reached. Hero action, milestones, all6year links, primary sections, career return, background career link, footer and home. Year destinations select their own role; Contact active at the bottom. Section outer boxes intentionally include padding above readable headings. |
| Approach states |Code/System/Team checked at320,390,801,1440px; one panel visible, no label overflow, unchanged root height and settled scroll per size. Initial320px offscreen auto-scroll sample was superseded by a settled three-state check. |
| Automatic motion |17 samples over16seconds on each desktop/phone, all3states visited; root height, document height and scroll unchanged. Pause held selected state, Resume works; focus inside controls pauses automatic switching. |
| Keyboard |ArrowRight/Right/Left changes selected/focused radio without scroll/height change. Shift+Tab reaches the visible outlined Skip to content link; Enter focuses main. |
| Scroll and pointer details |Phone retrieval path0→0.6086→1 after actual scrolling; desktop rows show partial progress1/0.8845/0.4971. Full-width wave1512px, header bottom border0px. Portrait pointer rotation0.30/0.66degrees observed; reload cleared pointer state. |
| Resume download |Native Chrome Save dialog completed. Downloaded `/Users/danny/Downloads/dnyaneshwar-garudkar (5).pdf` is23803bytes and SHA25619ffbef6a5fa680f9869694f173a326ad72845c7c73dd5a27c298f04c17cb776, identical to served/source PDF. Browser download-event waits timed out because Save As was pending; a redundant queued save prompt was cancelled. No document changes were made to solve that browser preference. |
| PDF |Visually rendered/inspected1A4page, upright embedded Inter Regular/SemiBold, selectable text, valid LinkedIn link and no text outside page. Extracted PDF text equals the actual resume article text after whitespace normalization. |
| Routes/assets |Actual resume return link and404 Back to portfolio recover to real homepage. Supplemental localhost HTTP: homepage/resume/PDF/icon/OG/portrait200, missing route404; proper image/PDF types, noindex on both HTML routes. Sharing image visually inspected. |
| Facts/privacy |Public HTML has all6role titles and no checked private-product or unsupported title/guarantee/contact strings. Existing content provenance remains authority; employer production delivery is owner-confirmed, not newly audited against employer systems. |
| Runtime/source |PreviewPID25325 uses the exact Node22.23.5 executable. An initial terminal check used the shell default22.23.1; final typecheck was rerun successfully with nvm use22.23.5. Direct installed versions match declarations. npm lists two optional WASM packages as extraneous, but both are represented in the existing lock; no install/prune/version change was performed. |
| Fresh load |Homepage reloaded normally with correct title/name, loaded portrait and upright type; final captured browser error/warning list empty. |

Visual evidence and raw results remain in `.local/qa/freeze-review/`, not release inputs. Current captures include desktop/mobile hero, resume, Approach, AI/background/contact, 404, PDF render and final-desktop.jpg. The source/runtime review covered the mounted components, event/timer/observer cleanup, native controls, server-rendered content and reduced-motion/fallback rules. The preserved existing showcase/career viewport-separation evidence is in design-qa.md.

## Scope limits

This freezes the reviewed **local** portfolio, not a claim of zero possible defects or public release certification. No production build, hosted/social-crawler smoke, physical iOS/Android, formal screen-reader/WCAG/Lighthouse audit or fresh OS reduced-motion/JavaScript-disabled test was performed. Native zoom commands did not change measured browser zoom; therefore a fresh200percent zoom check is **not established**, and narrow-width tests are not substituted for it. Source fallbacks/preferences were inspected; earlier dated QA remains historical evidence only. External LinkedIn destinations were checked for exact href/rel rather than independently certifying third-party availability or signing in. No request was sent to a model/provider or booking system.

Metadata remains noindex/nofollow. No public domain, Git remote, commit, push, tag or deployment is created by this freeze. Source is still the standalone uncommitted `codex/portfolio` checkout. Public-origin metadata and hosted behavior belong to a later explicitly requested release.

## Repeat the freeze check

```sh
nvm use
npm run verify:freeze
```

The verifier checks exact Node, added/missing/changed source/config/asset paths and SHA256 values. It writes nothing, starts no process/server and contacts no network service. Generated .next/TypeScript cache, dependencies, raw QA and research material are excluded. A deliberate expected-hash mismatch failed as required; the exact correct manifest was restored and the check passed again. The pinned npm command also passes.

## Preview and output lifecycle

Existing preview remains available at http://portfolio.localhost:3175/, serverPID25325/session60470, Chrome tab329647524. Default1512×807 viewport restored; final home view retained for owner review. No new server/tab or build directory was created. Other task/user tabs and servers were preserved.

Retained exact generated paths:

- `/Users/danny/Projects/dnyaneshwar-portfolio/.next` —135MiB, required by the live requested preview.
- `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` —199043bytes, continuing incremental verification.

Review/remove them at actual preview/task closure after stopping only the owned server/compiler and confirming no other live consumer; apply exact-path, tracking, symlink and open-file safety checks. No cache cleanup while this preview remains in use. Review screenshots, source inventories, local downloaded/served PDF evidence and the original Stitch ZIP are retained evidence, not compiler caches. No raw material was deleted. Disk617GiB before,616GiB after; no fallback compiler or heap escalation.


## PDF alignment amendment — 13 November 2026

Danny explicitly reopened only the PDF for final alignment polish after freeze. A more exact check found that the previous page-boundary test missed unequal side margins: SimpleDocTemplate adds6pt of Frame padding on each side, but table width had been calculated from outer margins alone. Tables reached12pt beyond the header text width. Also,8.8pt date text sat1.2pt above10pt role baselines. These are the limits of the earlier PDF alignment verdict; the corrected measurements below supersede it.

Corrected shared table width to match the actual499.2756pt text area, adjusted top margin by4pt, changed date type to9pt with1pt top padding, and adjusted inter-row spacing so all6role/date pairs have identical baselines and retain18pt pitch. New left/right margins48pt each; top48.781pt and bottom50.719pt. No wording, facts, font family, section order or page count changed.

Rendered and visually inspected the complete one-page A4 PDF at2×. All text is within the48pt side/44pt vertical safety bounds, all6title/date baseline differences are0pt, right edges agree within0.016pt, Inter is upright/selectable, LinkedIn remains clickable and extracted text is identical to the previous PDF after whitespace normalization. Fresh localhost PDF GET returns200/application-pdf and exact updated23777bytes. CurrentSHA25695fa2fe0aa79c9fb28c1942a7bef8057fa7b808374d53e8a4c63df3408f4172c. The older download/hash in the original freeze review is historical; this pass checks the updated served bytes, not a new browser Save As event.

Only scripts/generate-resume.py and public/resume/dnyaneshwar-garudkar.pdf differ from the original frozen source map. Manifest revision2 records their exact old/new hashes; all other source/assets/config remain frozen. Raw before/after PDF/source/render/validation evidence retained in .local/qa/pdf-final-polish. Existing website layout/content/resume route unchanged. No Next/TypeScript app change, package change, server restart, new build directory, Git operation or deployment. Final freeze verifier is rerun under Node22.23.5. Future PDF finishing checks must include equal margins and title/date baseline agreement, not just page clipping.


## Revision 3 - Experience-led content amendment

Owner's “Then do the needful” follows the market assessment of 8+ years independent of designation. Reopened only profile copy, Approach introduction, metadata and shared-content PDF regeneration. Exactly four frozen files changed: src/content/profile.ts, src/app/page.tsx, src/app/layout.tsx, public/resume/dnyaneshwar-garudkar.pdf. No CSS, component interactions, dependencies, official titles/dates, assets or generator layout changed. The manifest records exact before/after hashes; every other baseline file was checked unchanged before amendment.

Actual existing localhost preview, no backend/provider: home at 320x740,390x844,800x900,1440x900 and resume at320,390,1440 widths fit without checked text/document overflow; desktop and phone screenshots inspected. Native Approach / Resume / Back navigation passed. Resume browser article text matches one-page PDF after whitespace normalization, equal48pt side margins, complete2x render inspected, HTTP-served bytes identical; SHA256 eca01d6b6a5c1ec8b84eaf3b2ac4ea6d587623c0ed517d8161b42e13d177c066 (23,789bytes). Pinned Node22.23.5 typecheck passed, no browser warning/error captured. No fresh animation-wide/OS accessibility/physical-device/hosted/full-build audit claimed; those interactions were unchanged. Evidence: .local/qa/experience-positioning.

Private preparation checklist records evaluation, case-study and operating-metric gaps; writing the checklist does not implement evaluations or verify outcomes. Preview remains live on PID25325/session60470 with reused .next; existing Chrome329647524 restored1512x807 and retained. No new server/tab/build directory or cleanup. Existing exact .next and tsconfig.tsbuildinfo remain needed for ongoing preview; review/remove once preview/task use ends, owned server/compiler stop and no other consumers are verified.


## Revision 4 - Company ownership evidence

Owner supplied actual responsibility across development/support/design and sales/client coordination, with a concrete internal requirement-platform example. Reopened four exact files: src/content/profile.ts, src/app/resume/page.tsx, scripts/generate-resume.py and public/resume/dnyaneshwar-garudkar.pdf. Every other frozen source hash verified unchanged before amendment. Current-role story and resume summary use confirmed scope; Selected work combines both AI assistants into a concise entry and adds internal platform. Separate homepage AI examples remain unchanged. Existing oneA4 layout/fonts/margins/career timeline retained. No40-person direct-report claim or invented business/efficiency outcomes.

Typecheck and scoped actual desktop/mobile career/resume checks passed; full PDF inspected, exact normalized browser/PDF text, equal48pt side margins, bounds and servedbytes match. PDF SHA256 c397865458bcde1ec4507cac1aae506c5606a40fe3b8d9f9bc5d74d7925a4a67, 23887bytes. Evidence/limits in design-qa.md and .local/qa/company-ownership. Same live previewPID25325/session60470 and Chrome329647524 retained1512x807 at#role-2026. No new server/tab/build directory, fullbuild, Git mutation or deployment. Retain exact .next and tsconfig.tsbuildinfo while preview/continued verification need them; review/remove after preview ends, owned process stops and no-other-consumer checks.


## Revision 5 - Internal-tools scope clarification

Owner clarified multiple examples exist; requirement tracking is one example. Only profile.ts and sharedPDF amended. Current role and resume Selected work distinguish broad internal-tools work from that detailed example, without inventing further modules. All other frozen source hashes match revision4; layout/fonts/animations/generator unchanged. Actual320/390/1440career/resume checks, native navigation, desktop/phone/PDF visual review, oneA4 equal-margin bounds, exact browser/PDF text and served bytes pass; Node22.23.5typecheck and freeze guard pass. Current PDF SHA256753866ead9a86056c7c1e7ff25ac994b5f2b75048517882bfecef697c1be1076 (23912bytes). Evidence .local/qa/internal-tools-scope; scope limits in design-qa.md. Existing preview/cache retention unchanged.


## Vertical Atelier amendment — revision 6

Owner selected concept2 and authorized local completion. Homepage hero is now an actual interactive three-floor Three.js workshop with Foundation/Building/Leadership chapters, meaningful objects, native navigation, keyboard support, bounded drag, mobile overview and stable story space. Full design, exact source scope, verification and limitations are in [vertical-atelier.md](vertical-atelier.md). All lower sections, profile, resume/PDF, fonts/palette, wave navigation, dependencies and noindex state remain unchanged. Typecheck under Node22.23.5 passes; six responsive sizes and actual room/control/keyboard/link/resume flows checked. Final screenshot/evidence in .local/qa/vertical-atelier. No release or production certification.

Existing server25325/port3175 and task preview tab329647565 retained. Generated .next158MiB and tsconfig.tsbuildinfo199753bytes remain for live preview/incremental verification; review/remove only at preview closure after confirming no live consumers. No new server/build directory or cleanup. Disk749→747GiB.


## Portrait hero restored; workshop moved below — revision 7

Owner rejected replacing the previous portrait hero and said the workshop does not yet match the visual references. Restored the exact hero markup from `.local/source-snapshots/vertical-atelier/page.tsx`, preserving its original CSS, portrait, copy, actions and milestone row. The workshop follows those milestones as a standalone `#workshop` section before Experience. Removed repeated identity/role/actions and replaced them with a compact section introduction; story headings are h3 under its h2. Existing Three.js scene and floor behavior are unchanged. This explicitly supersedes revision6's hero replacement and any implication of final visual acceptance. Workshop visual refinement remains open.

Actual localhost Chrome: desktop1512px portrait screenshot matches the supplied prior composition; separate workshop renders below; phone390x844 hero inspected; mobile floor selection changes the displayed story; narrow320x740 has no horizontal overflow and chapter controls are64x58px, markers44x44px. One h1, correct section order. Typecheck passes under Node22.23.5; no warning/error logs captured in this check. Manifest revision7 updates only page.tsx and VerticalAtelier TSX/CSS; all other source/runtime assets, including resume/PDF, retain their hashes. No physical-device, new whole-site, deployment or production-build claim.

Evidence retained in `.local/qa/vertical-atelier/restored-hero-desktop.jpg`, `restored-hero-mobile.jpg`, `workshop-section-desktop.jpg`. Existing preview server25325/3175 and tab329647565 remain for user review. No new server or generated build directory. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for that live preview and continuing checks; remove only at preview closure after verifying no active consumers.


## Courtyard workshop revision8 — November14,2026

Owner-directed two-level model implemented: education downstairs, one Relfor floor upstairs with three connected rooms covering all six roles. Original portrait hero and all other frozen source/assets preserved. Scope, actual localhost desktop/mobile verification, evidence limits and live-preview retention are recorded in `docs/design/vertical-atelier.md` under revision8. Only the three workshop source files changed; visual owner acceptance remains pending.


## Workshop refinement — revision 9

Three workshop source files amended after the owner-requested creative cross-check. Coherent stair opening and connected rooms, chronology-appropriate screen illustration, exact education details, hover/focus and reset polish. Desktop/native interaction and390/320px responsive checks pass; typecheck passes. Other38 frozen files, including original hero/profile/resume/PDF, remain unchanged. Full evidence, limitations and active-preview retention are recorded in `docs/design/vertical-atelier.md` revision9. Visual owner acceptance remains pending.


## Workshop object exploration — revision 10

Owner-authorized refinement after live Chrome study of Dominik Fojcik's portfolio. Eight meaningful selectable objects, room-to-object camera transitions, roof reveal, compact desktop scene/story composition and stable mobile story area. Fixed settled WebGL canvas disappearing in Chrome with bounded visible-only rendering. Only three workshop source files changed; other38 frozen files, including portrait hero and resume/PDF, verified unchanged. Node22.23.5 typecheck and scoped actual localhost desktop/mobile checks passed. Full evidence, limits and exact live-preview cache retention are recorded in `docs/design/vertical-atelier.md` revision10. Visual owner acceptance remains pending; no release.


## Workshop interaction cross-check — revision 11

Owner-requested actual desktop/mobile review completed for four rooms and eight selectable objects. Refined camera framing, board sightline, object hover/cursor and consistent mobile object framing; restored desktop drag hint. Only three workshop source files changed; other38 frozen files unchanged. Typecheck passed, stable section geometry measured across all room selections, no horizontal overflow at320/390px and final browser warning/error log empty. Physical-device and forced fallback checks remain unverified. Detailed coverage, evidence and exact ongoing-preview cache retention are in [vertical-atelier.md](vertical-atelier.md), revision11. Visual owner acceptance remains pending; no deployment.


## Meaningful workshop artifacts — revision 12

Replaced decorative screen bars, empty notebook lines and anonymous board cards with distinct educational, engineering and coordination artifacts. Tightened notebook/table close-ups and supplied readable text equivalents. Two workshop source files amended; unrelated homepage work preserved and excluded. All eight object views checked on actual localhost desktop and390px Chrome;320px board/notebook inspected. Typecheck passes; final freeze guard verifies43 files under Node22.23.5. Physical-device/hosted proof and visual owner approval remain separate. Detailed coverage and exact ongoing-preview output retention are recorded in docs/design/vertical-atelier.md revision12.


## Final workshop detail review — revision 13

Preserved the portrait-first personal portfolio and meaningful two-level career workshop. Improved small labels, concise overview copy, selected-object feedback and polite status announcements; corrected mobile story-height movement. Only VerticalAtelier.tsx/CSS changed, other43 manifest files matched. Actual localhost five-room checks at320/390/900/1512px, eight mobile object chains, Escape return, native navigation and mobile resume checks passed; final reload has no new warning/error logs. Maintained Node22.23.5 typecheck passed. Full coverage, limitations, evidence and exact retained live-preview output paths are in docs/design/vertical-atelier.md revision13. No physical-device/hosted certification, release or inferred visual approval.

Final maintained freeze verifier passed under Node22.23.5:45 source, configuration and runtime asset files.


## Camera controls and clarity — revision 14

Added bounded rotate/tilt/zoom/reset controls with44px targets and zoom readout. Improved adaptive canvas resolution, mobile screen framing and unobstructed paper close-ups. Three workshop source files amended; other42frozen files matched. Actual localhost390px eight-object/zoom review,320px control layout and1512px controls/drag/reset checked. Typecheck and45-file freeze guard pass. Physical-device performance remains unverified. Exact evidence and live-preview output retention are recorded in docs/design/vertical-atelier.md revision14. No deployment or inferred owner visual approval.


## Camera-control final cross-check — revision 15

Fixed enabled tilt buttons producing dead clicks near screen/paper camera limits by mapping every step into the selected view's safe range. Scene engine only; other44 frozen files unchanged. Maintained Node22.23.5 typecheck passed. Actual localhost desktop1512px and mobile320/390px checks covered four rooms, eight objects, camera limits/reset, keyboard return/navigation, approach controls, contact/resume navigation and overflow. Final browser warning/error log empty. Exact coverage, evidence limits and live-preview output retention are in docs/design/vertical-atelier.md revision15. Physical-device/hosted certification and owner visual approval remain separate.

Final revision15 freeze verification passed:45 source, configuration and runtime asset files under Node22.23.5.


## Workshop craft refinement — revision 16

Owner-authorized artistry pass: open roofline, distinct room materials, meaningful physical details, improved lighting and chapter chronology. Fixed drafting-model and board-light occlusions found during actual desktop/mobile review. Three workshop source files amended; other42 frozen files including portrait hero and resume remain unchanged. Node22.23.5 typecheck passes. Exact localhost coverage, evidence limits and retained preview output paths are recorded in vertical-atelier.md revision16. No release or inferred owner visual acceptance.

Final revision16 freeze verification passed under Node22.23.5:45 source, configuration and runtime asset files.


## Workshop discovery and detail — revision 17

Owner-authorized detail pass: responsive room lighting, finite meaningful diagram traces and guided chapter actions. Fixed phone next-chapter navigation leaving the changed artwork above the viewport; maintained stable story height. Three workshop source files amended, other42 frozen files unchanged. Actual localhost desktop and320/390px responsive checks cover rooms, objects, chapter navigation and camera actions; typecheck passes. Exact coverage, evidence boundaries and retained preview output paths are recorded in [vertical-atelier.md](vertical-atelier.md), revision17. No deployment or inferred owner visual approval.

Final revision17 maintained freeze verification passed under Node22.23.5:45 source, configuration and runtime asset files.


## Workshop navigation and reading — revision 18

Owner-authorized cross-check fixed a95.57px tablet chapter-height shift, unified phone/tablet scene reveal with measured sticky-header clearance, steadied reading close-ups and enlarged the mobile tabletop document framing. Three workshop files amended; other42baseline hashes unchanged. Actual localhost desktop,320/390px phone and755/899px tablet checks are recorded in [vertical-atelier.md](vertical-atelier.md), revision18. Node22.23.5 typecheck and45-file freeze verification pass. Physical-device/hosted proof and owner visual acceptance remain separate; existing preview/cache retained under the documented removal condition.


## Workshop story finishing — revision 19

Completed the owner-authorized remaining workshop refinements: finite three-stage requirements-board story, subtle material/light detail, one-time object discovery and mobile reading immediately below the scene. Corrected a measured320px board-stage layout shift. Actual localhost chapter checks at320/390/755/899px and eight-object checks at320/390/1512px pass; manual board stages, camera controls and keyboard return/navigation verified. Typecheck and45-file freeze guard pass. Three workshop source files changed; other42 baseline files preserved. Exact coverage, evidence limits and live-preview output retention are recorded in [vertical-atelier.md](vertical-atelier.md), revision19. Physical-device performance remains unverified; no deployment or inferred owner visual acceptance.


## Board text proportions — revision 20

Owner-reported stretching corrected by deriving board texture aspect from its mesh dimensions and reflowing all three layouts. Scene file only; other44 frozen inputs unchanged. Actual localhost desktop1512x807/mobile390x844 visual checks of all three stages and maintained typecheck pass. Evidence, limits and retained live-preview output paths recorded in vertical-atelier.md revision20. No deployment.


## Workshop artifact review — revision 21

Owner-requested end-to-end check corrected aspect distortion on sibling screens/documents and tightened mobile monitor/notebook framing. One scene source amended; other44 frozen inputs unchanged. Actual localhost desktop1512x807, mobile320/390px and tablet755px checks cover rooms, objects, camera/keyboard controls, board stages, resizing and chapter destinations. Maintained typecheck passes. Exact evidence, development-session observation, verification limits and retained preview output paths are recorded in vertical-atelier.md revision21. No deployment.


## Open workshop structure — revision 22

Owner-authorized structure refinement opens the cutaway fronts, connects the foundation studio, reduces upper dividers and roof obstruction, simplifies framing and adds restrained room threshold colors. Portrait hero, two-level career meaning, object navigation and corrected artifact proportions preserved. One scene source changed; other44 frozen inputs unchanged. Actual localhost desktop1512x807, mobile390x844 and320x740 checks cover the overview, rooms, object selection and mobile camera controls. Typecheck passes. Detailed evidence, limitations and exact retained live-preview output paths are recorded in vertical-atelier.md revision22. No deployment or inferred owner visual acceptance.

Revision22 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset files.


## C-DAC staircase — revision 23

Owner-confirmed educational transition is now an inspectable staircase from Mechanical Engineering to the Software craft room and first Relfor role. Overview and Foundations expose the C-DAC object; close-up, native narrative, return and “Enter my IT career” verified in the actual localhost desktop/mobile UI. Two source hashes amended, other43 preserved. Typecheck passed; exact coverage, evidence limits and retained preview paths recorded in vertical-atelier.md revision23. No deployment.


## Warm workshop and reveal — revision 24

Owner-authorized first-reference adaptation adds warm architectural/courtyard detail and an Application screen reveal explaining Interface, Service and Data. Portrait hero, C-DAC educational bridge and same-company upper floor preserved. Three workshop sources amended; other42 frozen hashes unchanged. Actual localhost desktop1512x807 and mobile390x844/320x740 coverage, evidence limits and exact preview/cache retention are recorded in vertical-atelier.md revision24. Maintained typecheck passed. This is a real-time illustration, not a photorealistic reference match. No deployment.

Revision24 final maintained freeze verification passed: all45 source, configuration and runtime asset inputs.


## Courtyard story refinement — revision 25

Owner-authorized creative revision: full-width scene, connected L-shaped career floor and meaningful wheel/staircase/board/request motion. Corrected planter/camera obstruction and reveal header clearance. Original portrait hero, milestone row and other42 frozen inputs unchanged. Actual localhost1512px desktop,755px tablet and390/320px mobile coverage and limits are recorded in [vertical-atelier.md](vertical-atelier.md), revision25. Maintained Node22.23.5 typecheck passed. No deployment or inferred visual acceptance; exact active-preview output retention is recorded there.

Revision 25 final maintained freeze verification passed under Node 22.23.5: all 45 source, configuration and runtime asset inputs.


## Workshop interaction cross-check — revision 26

Corrected board/camera actions scrolling the scene above the sticky header and restored room/object/reveal state when development Fast Refresh recreates WebGL. Only VerticalAtelier.tsx amended; other44 frozen inputs unchanged. Actual localhost desktop1512x807 and mobile390x844/320x740 checks covered selected objects, reveal, board stages, camera limits/reset and Escape navigation. Maintained Node22.23.5 typecheck passed. Detailed coverage, initial transient observation, evidence limits and exact live-preview output retention are recorded in docs/design/vertical-atelier.md revision26. No deployment or inferred visual acceptance.

Revision26 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset inputs.


## Career-first workspace — revision 27

Replaced architectural metaphors with six real dated roles in one evolving workspace. Current chapter includes meaningful shared-requirements and production-AI reveals. Original portrait hero/milestones preserved; three workshop sources amended, other42frozen inputs unchanged. Actual localhost desktop1280px/mobile390/320px checks cover chapters, examples, stable layout, keyboard, camera bounds and career navigation. Maintained Node22.23.5 typecheck passed. Detailed evidence, limitations and exact retained-preview/source-snapshot paths are recorded in docs/design/vertical-atelier.md revision27. No deployment or inferred owner visual acceptance.

Revision27 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset inputs.


## Restore explorable workshop — revision 28

The owner explicitly rejected revision27 because it replaced the intended explorable workshop with an experience journey. Restored the exact three revision26 source files from .local/source-snapshots/workshop-career-r27 after verifying both current and snapshot hashes against revision27 before/after records. No concurrent source changes were overwritten. The portrait hero and other42frozen inputs remain unchanged. Revision27 is superseded, not the accepted creative direction. Continue from the architectural/object exploration model; do not substitute another career timeline. Existing preview .next and tsconfig.tsbuildinfo remain retained for ongoing preview/verification, until the server stops and continued use is ruled out. No new server, build directory, Git mutation or deployment.


## Workshop room meaning — revision 29

Preserved courtyard building geometry, camera behavior and portrait hero. Existing rooms now show actual education/role years and titles; object screens explain engineering perspectives; requirements board and shared table show confirmed employer coordination and production AI examples without product identities. Actual localhost desktop1512x807/mobile390x844 and320x740 checks covered rooms, objects, reveals, camera controls, readable native titles and stable example switching. Node22.23.5 typecheck passed. Exact evidence, test-session transient limitation and retained active-preview output paths are recorded in docs/design/vertical-atelier.md revision29. Only three workshop sources amended; independent ParticleSignature edits preserved. No deployment or inferred owner visual acceptance.

Revision29 final maintained freeze verification passed: all45 source, configuration and runtime asset inputs. The earlier independent ParticleSignature drift was no longer present at this final check; this task amended only its three workshop hashes and did not edit those hero files.


## Workshop personal meaning — revision 30

Mechanical Engineering replaces mechanical-drawing labels; role objects use actual titles/dates. Fourteen existing stairs show owner-supplied Advanced Computing foundations, with a native mobile-readable list and explicit illustrative order. Preserve hero, courtyard and camera targets. Maintained Node22.23.5 typecheck passed; actual localhost desktop1512x863 and responsive390x844/320x740 checks completed for changed content. Details, source limits, screenshot-capture caveat and retained preview paths: docs/design/vertical-atelier.md revision30. No physical-device or deployment claim.

Revision30 final freeze verification passed: all46 source, configuration and runtime asset inputs.


## Staircase sequential reveal — revision 31
Technology labels now fade in bottom-to-top with their tread lights, replay on selection and hide outside inspection. Reduced-motion shows them immediately. Actual localhost desktop1512x863/mobile390x844 partial, completed and reset states verified; typecheck passed. Only atelierScene.ts changed. Evidence and active-preview retention are recorded in docs/design/vertical-atelier.md revision31.


## Personal object labels — revision 32
Remaining generic screen/reveal task labels now use confirmed current software skills. Leadership objects name the shared requirements platform, team coordination and production AI assistants. Preserved hero, building and interaction geometry. Actual localhost desktop/mobile changed-label checks and maintained typecheck passed; only two intended source hashes amended. Evidence and exact active-preview retention paths are recorded in vertical-atelier.md revision32.


## Broader AI applications positioning — revision 33

Owner-requested content refinement across profile, workshop labels/texture, metadata, web resume and PDF generator/output. Eight intended frozen inputs amended; other38 unchanged. Hero/building geometry, styling, interactions and established evidence boundaries preserved. Node22.23.5 maintained typecheck passed. Actual localhost desktop1512x863 and responsive390x844 checks covered revised hero, selected production examples, workshop AI details and resume wording/fit. Regenerated PDF is one A4 page; Poppler render visually inspected without clipping or overlap. Evidence: .local/qa/ai-positioning-r33/desktop-hero.png, mobile-hero.png and resume.png. No physical-device or hosted certification, build, Git mutation or deployment. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next and tsconfig.tsbuildinfo retained for ongoing localhost preview and tooling; remove only after its server stops and continued use is ruled out. No new server, compiler directory or temporary browser tab created; user tab preserved and viewport override reset.


## Personal world introduction — revision 34

Renamed the section to “Step into my world.” and placed the description directly beneath the heading on all viewport sizes. Related overview, loading and accessible scene labels match. Removed only the desktop two-column intro layout; hero and building unchanged by this revision. Maintained Node22.23.5 typecheck passed before the final concurrent-source drift appeared. Actual localhost desktop1512x863 and responsive mobile390x844 screenshots inspected: aligned left edges,14px heading-to-description gap, natural wrapping and no horizontal overflow. Evidence: .local/qa/my-world-r34/desktop.png and mobile.png.

Only VerticalAtelier.tsx and VerticalAtelier.module.css hashes amended. Final whole-repository freeze is not green: concurrent src/app/page.tsx changes and new src/components/WorkflowStory.tsx / WorkflowStory.module.css were preserved and excluded from this amendment. No production build, Git mutation or deployment. User browser tab preserved and viewport reset; no temporary tab or server created. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo remain retained for ongoing localhost preview/tooling; removal only after the preview server stops and continued use is ruled out.


### Introduction width correction
Removed the 52ch summary cap. Actual localhost desktop confirmed1120px available width and24.5px text height equal to its line height: one line. Natural wrapping retained through normal whitespace. CSS-only change; no new server, tab or generated build directory. Existing live-preview retention conditions remain unchanged.


## Future checkpoint — revision 35
Added a selectable exterior-wall checkpoint: “The next chapter / Still learning. Still building.” A rising path continues toward an open checkpoint; native copy frames future growth as an aspiration. Desktop1512x807 and responsive390x844/320x740 selection, readability and return checks passed on the actual localhost preview; maintained Node22.23.5 typecheck passed. Only the two workshop source hashes amended. Concurrent ExperienceTimeline.tsx and ExperienceTimeline.module.css changes remain outside this amendment and prevent an aggregate freeze pass. Exact evidence and active-preview retention paths are recorded in vertical-atelier.md under Future checkpoint. No new generated build directory, server, tab, push or deployment.


### Revision35 placement correction
Owner clarified the open upper-floor rear corner behind the meeting table. Checkpoint moved from the exterior to a courtyard-facing wall in that gap, with a shallow connecting slab, corrected picking/camera and lower leadership marker. Actual localhost desktop/mobile and typecheck passed; only atelierScene.ts hash amended. Concurrent timeline files remain excluded. Evidence and preview retention recorded in vertical-atelier.md under Checkpoint placement correction.


### Checkpoint clarity cross-check
Corrected overview lamp/roof/adjacent-label obstruction and phone lettering shadows; enlarged checkpoint metadata and tightened phone framing. Actual localhost desktop1512x807 and responsive390x844/320x740 interaction/readability checks and final typecheck passed. Only atelierScene.ts hash amended. Separate timeline changes excluded. Exact evidence and ongoing-preview retention recorded in vertical-atelier.md under Checkpoint clarity and navigation cross-check.


## Whole-workshop finishing — revision36
Reviewed four rooms and ten selectable objects across actual localhost desktop/mobile. Moved hotspots off lettering, removed obstructing loose request cards, tightened phone drawing/board cameras and made paper inspection more upright. Preserved content facts, hero, building, staircase sequence and meaningful board/reveal controls. Final maintained typecheck passed; only atelierScene.ts hash amended. Exact coverage, transient-capture investigation, final evidence and ongoing-preview retention are recorded in vertical-atelier.md under Whole-workshop finishing review. No build, push or deployment.

Final freeze readback: the reviewed atelier hash matches. Concurrent src/app/page.module.css and src/components/PageMotion.tsx edits appeared before final readback and were preserved/excluded; aggregate freeze therefore remains open for those two paths. The passing typecheck is the dated final-atelier checkpoint, not certification of subsequently moving unrelated source.


## Workshop frozen after final mobile review — November15,2026
Owner-authorized FROZEN_LOCAL workshop snapshot recorded in manifest sectionFreezes.workshop. Five source/content SHA-256 values match the verified baseline; no runtime source edits in this pass. Actual390px mobile review covered all four rooms, ten objects,120%zoom/reset and overview return, plus320px narrow layout/reveal/44px camera controls and80%zoom-out. No new readability or overlap correction required. Detailed evidence, scope, device limitation and preview retention are in vertical-atelier.md under Final mobile acceptance and workshop freeze. Shared homepage layout changes remain separately owned and do not amend this freeze.


## Management-led wording amendment — 15 November 2026

Explicit owner request reopens content/skills only. Hero, Approach introduction, engineering-scope labels/flows, shared resume expertise/order, social metadata and two workshop object descriptions now represent broader engineering-management responsibility. AI remains a verified technical specialism. No homepage CSS, font size, animation, workshop scene geometry/camera, role date or education change. The PDF retains Inter9–25pt and equal48pt side margins; section/skill/education spacing adjusted by2pt to preserve oneA4 page.

Actual localhost review: desktop1512px hero/scope and workshop coordination paper; phone320px hero/scope;390px scope and coordination/checkpoint descriptions with native return to overview; resume text fit at320/390/768/1280/1512px. A narrow label overflow was corrected with Listen/Align/Track. PDF rendered and inspected;40shared fields match extracted selectable text, bounds48.0–547.2756pt horizontally, bottom786.6709pt on841.8898pt page; served bytes match localPDF. Node22.23.5 typecheck passes. Screenshots and field/fit evidence:.local/qa/management-content/.

All untouched workshop source hashes retained; section freeze amended only for profile.ts and VerticalAtelier.tsx content. Full room/object/camera acceptance remains the prior dated workshop freeze, not a new full-scene certification. Existing previewPID25325/.next and tsconfig.tsbuildinfo retained for ongoing owner review; remove only after preview use ends, owned process stops and no other live consumer remains. No new compiler directory, server, tab, production build, Git mutation or deployment.


## Management content cross-check and responsive marker fix — 15 November 2026

No wording or factual change was needed. Shared homepage/resume/metadata remain management-led: development/design/support, delivery planning, sales/client coordination, process improvement, with full-stack and AI experience retained. Resume PDF is one page;52name/role/focus/profile/skill/career fields match source; actual HTTP PDF bytes match972f2e9598a56967f3c28f87d31156771754445fd8e911d69aae02ae78bf883c. No new employer claims, product identities or inferred hiring/budget/direct-report scope.

A responsive defect was discovered beyond the earlier fresh-mobile check: while the workshop was offscreen, shrinking desktop1512px to390/320px left room markers at old pixel coordinates, creating an804px document. Existing frame gating correctly paused WebGL, but marker positioning was coupled to that frame. Extracted the unchanged marker projection loops into positionMarkers; resize now updates DOM positions immediately after camera projection. Visible frames reuse it. No rendering while hidden/offscreen was added; geometry, camera easing, artwork and object facts stay frozen.

Actual localhost regression:1512→1280→768→390→320px changed copy fit; after fix768/320/1280/390px document widths exactly match viewport while scene remains offscreen. All4rooms and10native object descriptions selected at390px, no text clipping/document overflow. Projected coordination marker click, Team coordination/AI applications switching,120percent zoom/reset, back to room and overview pass. Native2026career→Resume→Back pass; Resume desktop/390/320px copy fits. Normal Node22.23.5 typecheck passes. Screenshots and measured arrays:.local/qa/management-cross-check/. Existing full-scene visual/physical-device/hosted boundaries remain; this is a focused resize/content regression review.

Only src/lib/atelierScene.ts source changed in this pass. Existing frozen hashes amended for this confirmed defect; previous content and every other input retained. ExistingPID25325/127.0.0.1:3175 and user tab329647565 reused. No new server/tab/compiler directory, production build, Git action or deployment. Retain exact /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for the requested continuing preview/typechecks; remove only after preview use ends, owned processes stop and no other live consumer remains. Source snapshot/QA evidence retained for review. Free disk737GiB before pass; no cleanup performed.


## Management-first case ordering — revision38,15 November2026
Owner-authorized market-review implementation: internal-platform selected work first, combined production-AI case second, actual six-role career anchors/current remit, factual shorter intermediate roles and shared resume/PDF alignment. Hero markup and scene geometry/cameras/reveals retained. Nine exact source/runtime hashes amended (eight changed plus one new local CSS module). Workshop amendment is shared description and corresponding paper-case destination only. Detailed actual-localhost desktop/mobile/PDF evidence, remaining fact boundaries and retained-preview conditions: design-qa.md, Management-first work presentation. No build, Git mutation, push or deployment.


## Career-anchor correction — revision39,15 November2026
User-requested cross-check found desktop proximity snapping could land2019on the career section's end while2021stayed active. Excluded career section and intro from snap positions; other chapters and native timeline behavior remain. All six native anchors match active year/landing on1512×807,1135×600 and390×844. Only page.module.css hash amended. Detailed missed-check explanation, verification and retained-preview conditions:design-qa.md, Settled career-anchor cross-check. Workshop snapshot, content and PDF unchanged.


## Next-chapter wording — revision40
Owner explicitly authorized the learning-direction statement at the existing checkpoint. Native title/body/detail in VerticalAtelier.tsx only; accepted hero/scene/wall/cameras/PDF retained. Desktop1512px and phone390/320px reading, contact/Back/room/Overview and maintained typecheck pass. Exact one-file hash amendment and workshop snapshot updated; other50inputs unchanged. Evidence and preview retention:design-qa.md, Next-chapter direction statement.


## Personal working principles — revision41
Owner approved three Code/System/Team description replacements. Single-component text-only amendment; diagrams/timers/CSS and other50 frozen inputs retained. Nine desktop/phone manual states fit with stable height/scroll; automatic progression and Pause/Resume observed, maintained typecheck passes. Full scope/evidence/retention:design-qa.md, Personal working principles. No other design, facts, resume/PDF or workshop changes.


## Proactive finishing — revision42
Owner authorized whole-portfolio judgment and fixes. Shared-platform/Team visuals now explain confirmed work; native compact career replaces unstable sticky stacking while preserving active years/progress/reveals. Career fragment snap guard and reserved world camera-control loading space close actual Back/layout defects. Shared public email added to web resume/PDF/contact. Portrait and3D geometry/cameras/content preserved.13reviewed before/after hashes;38other inputs unchanged. Actual10widths/24anchors/three history chains/four resume widths/PDF67fields/world regression and typecheck evidence:design-qa.md, Whole-portfolio finishing; .local/qa/proactive-finishing. No build/release/device certification. Existing live preview cache retention conditions remain.


## Work presentation refinement — revision43
Owner authorized the Monxdev review recommendations. Four reviewed component/style hashes amended for clearer personal contribution and semantic work illustrations. Other47inputs and workshop snapshot unchanged. Eight widths/both stable comparison states, keyboard, direct-pointer native ResumeBack and world smoke/typecheck pass; evidence and limits:design-qa.md, Reference-led work presentation. No production build, release or physical-device certification.


## Themes and pointer character — revision44
Explicit owner request reopens appearance only. Four existing hashes amended; three runtime inputs added. Original little engineer and local persistent light/dark controls; theme-adapted particle ink/native world labels. Other47frozen inputs and3Dscene source retained.24responsive theme states,40world object views, native pointer/keyboard/persistence and fresh desktop/mobile ResumeBack/console checks pass; maintained typecheck passes. Initial raw-script integration corrected to Next beforeInteractive and rechecked from a fresh tab. Full evidence, source limits and preview/cache retention:design-qa.md, Themes and little engineer.


## Personal explorer — revision45
Owner reopened character creativity. Two reviewed component/style hashes only: original shaded explorer, spring/facing/lean motion, career/contact/world reactions and sitting/sketching idle pose. Other52inputs and all workshop hashes unchanged. Light/dark visuals, seven viewport guards, real native pointer/keyboard/pause/reload/world-control checks, clean final console and maintained typecheck pass. Evidence and limits:design-qa.md, Personal explorer character. Owner visual acceptance separate.


## Character withdrawn — revision46
Owner rejected the human cartoon. Header now mounts AppearanceControls without a companion, leaving light/dark mode available. Character source/artwork remains recovery material, not a live or owner-accepted design. Replacement style is pending the concise preference question; do not mount another self-portrait or silently choose a new mascot. One-line Header change only;53other runtime inputs/world snapshot unchanged. Actual fresh localhost desktop: zero character nodes, both themes work, clean console; typecheck passes. Existing user Chrome329647565 stays at#main/light. Evidence .local/qa/character-withdrawal/preview.jpg.


## Tiny cat companion — revision47
Owner explicitly selected a tiny animated animal. Original34px ivory cat replaces rejected human source;delayed spring following,click perk,quiet idle/curl and saved native Pause/Resume. Keep themes,native cursor/input,keyboard/visibility/drag/selection cleanup and narrow/coarse/reduced-motion/forced-colors/print/short-height guards. No reference sprite/code copied. Hero,world,resume and professional facts preserved. Focused actual localhost evidence and limitations:design-qa.md,Tiny original cat. Two concurrent timeline edits remain outside this scoped amendment and prevent an aggregate freeze claim.


## Cat clearance and world controls — revision48
Owner explicitly authorized overlap correction and simpler desktop/mobile room controls. Preserve hero and courtyard scene. Cat rests in clear space and fades around content on scrolling;native input and motion guards remain. World navigation uses five48px destinations,one desktop/two mobile rows;exact dates/titles stay in selected-room details. Building pins reveal full labels on desktop hover/focus. Only four component/style inputs amended;no professional-claim changes. Actual20object navigation views,eight widths,camera/keyboard/theme/native ResumeBack,typecheck and56-file freeze pass. Full evidence/limits:design-qa.md,Cat clearance and compact world controls.

Latest closure: four revision48 runtime hashes match. Subsequent independent WorkLight/case-study/shared-style edits make the aggregate freeze pending;they were not absorbed. See design-qa.md closure readback.


## Free cat overlay — owner preference, revision49
Owner explicitly reversed the content-clearance part of revision48:the tiny cat should freely overlap and remain visually above page content because this feels creative. Removed collision avoidance,fading,safety observers and reserved bottom band by restoring the original cat component/style. Keep native pointer-events:none,saved Pause/Resume,keyboard/narrow/coarse/reduced-motion/visibility guards and calm motion. Compact world controls,hero/building and factual content remain unchanged. Do not classify intentional visual overlap as a defect or silently reintroduce collision avoidance.

Actual localhost desktop:cat stays opacity1 atx634/y638 before and after scrolling the page;z-index30,pointer-events:none,no obstruction flag. Education control opens its room and Overview returns normally. Node22.23.5 maintained typecheck passes. Two cat hashes only amended;both world hashes unchanged. Screenshot/source recovery .local/qa/cat-overlay-restored. No new tabs,servers,build directory,dependency,Git,push or deployment. Existing user tab329647565 retained withOverview;shared previewPID81648 remains active. Retain exact /Users/danny/Projects/dnyaneshwar-portfolio/.next170MiB and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo200KiB for ongoing preview/checks;review/remove after preview ends,owning processes stop and no other live/tooling consumer remains. No cache cleanup while active.


## Pixel T-Rex companion — revision50
Owner explicitly selected a tiny original pixel dinosaur replacing the cat. Keep free overlay above content with native click-through,crisp integer positioning,directional walking feet,short click hop and quiet idle. Shared dinosaur artwork owns the header icon;native Pause/Resume retains existing saved preference. Preserve all keyboard/narrow/coarse/reduced-motion/visibility guards. Companion component/style renamed;AppearanceControls consumer updated;hero,world and claims unchanged. Current code/provenance/actual localhost limits:design-qa.md,Original pixel dinosaur. Do not restore the cat or collision avoidance silently.


## Dinosaur gaze and seated idle — revision51
Owner explicitly requests front-facing click eye contact,left/right/up/down mouse gaze and sitting while idle. Pointer-relative head/facing now updates during movement and after arrival;whole-pixel up/down head/eye poses preserve sharpness. Click briefly displays a two-eye frontal head with the existing hop;repeat stationary clicks preserve its1100ms greeting.1600ms idle uses a separate folded-leg seated sprite;6500ms sleep remains seated with closed eye. Preserve free overlay,native click-through,pause/input/keyboard/motion guards. Only DinosaurCompanion component/style changed;hero/world/professional facts/resume unchanged. Current implementation,evidence and browser-capture limits:design-qa.md,Dinosaur gaze and seated idle.


## Dedicated conversational-AI section removed — revision57
Owner requested removing the dedicated two-conversational-assistant homepage section. Removed its ProductionAIWork import/mount,#ai-work section,ProductionAI sidebar shortcut and section-only atmosphere selector. Internal-tools Selected work now directly precedes career history;its orphan01numbering is removed. Existing Engineering scope retains the broader Applied AI flow. The world AI-paper link now says Engineering scope and targets#capabilities. No live links point to the retired anchor. Compact confirmed AI examples in world/resume/PDF and all profile/hero/building/career facts remain unchanged. ProductionAIWork source/styles are intentionally retained unmounted as recovery material,consistent with this repo's retired-source convention;no dormant section is rendered.

React review checklist applied: server page/story composition stays server-rendered,removed import leaves no runtime mount,world change only affects truthful href/label,no new hook/effect/state/provider/dependency or payload. Native anchor destinations and selected-work semantics remain valid. Source search has no#ai-work links/selectors left in active code. README current component/positioning notes updated;historical design/provenance entries preserved and superseded here.

Actual reused localhostPID81648/127.0.0.1:3175 in isolated IAB: fresh homepage contains0ai-work nodes,0old links,all same-page fragments resolve;workflow-story.nextElementSibling is experience. Desktop1280 Experience anchor displays heading/current remit;Internal tools and Before/After remain functional.390px Experience title clears header and0document overflow;worldCoordination->AIapplications->Engineering scope resolves#capabilities with broader Applied AI content.320px current-role anchor settles with heading below header and0overflow. Resume route retains Selected work,internal-tools and compact productionAI summary. Maintained Node22.23.5 typecheck passes as a standalone command. A prior combined typecheck/search shell exited1because rg correctly found no retired anchor,not because tsc reported an error;standalone gate was rerun to disambiguate. Four reviewed runtime hashes amended,other54inputs preserved. No full production build,physical-device/hosted certification,push/deploy or provider calls.

Evidence .local/qa/ai-section-removal:before-source,actual desktop/mobile captures and acceptance.json. Final browser console/history/cleanup readback below.


### Revision72 — November17,2026
Owner-reported blank Chrome scene repaired with a native-context availability check,19genuine courtyard still states pertheme and manual preserved-state retry. Three reviewed world files and38newruntimeWebPs;59prior frozen inputs unchanged.100-input freeze/typecheck pass. Actual Chrome fallback and healthy IAB graphics tested separately;Chrome GPU is not claimed repaired. Exact evidence/provenance:design-qa.md,.local/qa/webgl-recovery-72/report.md,docs/design/world-stills-provenance.json.


## Revision80 — November18,2026
Owner-authorizedconnectedexperiencepass. Exactly11reviewedruntimeinputs amended;89retained unchanged,100total. Sourcefreeze/typecheck andactualdesktop/phonechecks pass. Currentcandidate is not owner visualacceptance. Profile,resume/PDF,portrait/runtimeassets,dependencies andcourtyard-owned hashesunchanged. Scope/craft/failed-and-correctednativehistorychecks/limits:.local/qa/every-angle-80/report.md anddocs/design/every-angle.md.

## Internal Tools case study — revision 107

The homepage Internal Tools section links to a separate requirement-tracking case study at `/work/internal-tools`. It uses the confirmed meetings and spreadsheets history and explains what sales and development could see on the shared platform. The CSV export request and due date are illustrative, with a visible Sample data label. The route uses the shared header and theme tokens. The example is readable server-rendered content with a semantic current delivery step.

Actual localhost Chrome review covered the Selected work entry, homepage case-study link, sample jump, browser Back, explicit return, Applied AI destination and Resume. The headline and delivery stages fit without horizontal overflow at widths of 320, 390, 600, 760, 761, 1024 and 1512 pixels. Dark and light states were reviewed. The desktop headline wrap and the 320px status wrap found during QA were corrected and rechecked. The final browser pass showed zero warnings or errors. Typecheck and the 109-file freeze pass. Phone widths were tested in Chrome responsive mode.

The shared 3175 preview remains available for review. Its existing `.next` and `tsconfig.tsbuildinfo` are retained for the running preview and checks. Reassess when the preview ends and its outputs have no active consumers. Both temporary Chrome tabs were closed and the viewport override reset.

## Landscape footer — revision 108

The homepage closes with grouped links to the portfolio, selected work and contact destinations. The decorative Sahyadri-inspired landscape was generated for this footer and encoded to a 107,124-byte WebP at 2040 × 680. The image loads lazily, with a theme-aware fade and a phone crop centered on the road. The footer is directly reachable at `/#footer`.

Actual Chrome checks covered the image, light and dark themes, 320–1512px reflow across six widths, 44px link targets, keyboard activation of the local links, both local destination pages and Back to top. The final direct footer load had no console warnings or errors. Phone sizes were tested in responsive mode. Captures are in `.local/qa/portfolio-footer-108/`. The existing preview and its build output are retained for local review.

## The scroll line meets the road — revision 109

The journey's closing stroke follows the homepage gutter into the footer, traces a bend of the landscape road and fades at the bottom. The road points use the source image coordinates, remapped through the current cover crop and object position. The decorative stroke uses the native scroll timeline and is hidden for reduced motion, forced colors and print.

Actual Chrome verified the final trace at 1512 × 807 in both themes and at 320 × 568 in responsive mode. At the bottom the stroke has zero opacity, and scrolling back restores it. Keyboard activation of Back to top returned to scroll offset zero. The final Chrome console showed no warnings or errors. Captures are in `.local/qa/footer-road-109/`. The existing preview and its build output are retained for local review.

## Footer motorbike — revision 110

The closing stroke hands off to an overhead motorbike on the road. The bike and its trail share one path and native scroll range. The approach line fades as the bike advances, and the bike and finished trail remain visible at the bottom. Road control points were checked against the WebP source and map to its cover crop. The effect starts after the landscape has loaded and retains the existing reduced-motion, forced-colors and print guards.

Chrome confirmed matched bike and trail progress mid-ride, at the bottom and on reverse scrolling at 1512 × 807 and 390 × 844. At 320 × 568 the bike finishes within the image and keyboard Back to top resets the animation. No horizontal overflow, console warnings or errors in the tested flow. Captures are in `.local/qa/footer-bike-110/`. The existing local preview and its build output are retained for review.

## Photoreal footer motorbike — revision 111

The road uses a generated photographic overhead motorcycle and rider cutout, encoded as a 160 × 72 transparent WebP of 4,710 bytes. The artwork follows the existing road path and grows slightly as it approaches the foreground. The shadow is restrained and the trail continues to follow the same scroll progress.

Chrome showed the asset on the road at 1512 × 807 and at 390 × 844 and 320 × 568 in responsive mode. The trail rewound with the rider, the endpoint fit in light and dark mode, and Chrome reported no warnings or errors. Captures are in `.local/qa/footer-motorbike-111/`. The existing local preview remains available for review.

## Riding note and headlight — revision 112

The footer now ties the illustration to Danny’s favorite hobby with the line “Outside work, I’m happiest on two wheels.” In dark mode, a soft headlight reflection follows the motorcycle’s orientation and perspective. The note uses normal reading order and reflows above the location and Back to top link on narrow screens.

Chrome verified the headlight in dark mode and its absence in light mode, matching bike and trail progress, and the footer note at 1512 × 807, 390 × 844 and 320 × 568. Keyboard Back to top returned to scroll offset zero with no horizontal overflow or console warnings. Captures are in `.local/qa/footer-riding-note-112/`. The existing local preview remains available for review.

## Slower footer ride — revision 113

The larger landscape, riding note, and return link stay together in a sticky frame while the existing bike, trail and headlight follow native scroll progress. The overlay renders inside the frame, keeping the road crop and drawing in the same coordinates during the hold. The photo has a short hold after the bike reaches the end. The added scroll distance requires supported motion and a usable road crop.

Actual Chrome measured about 466px of ride travel at 1512 × 863, 454px at 390 × 844 and 326px at 320 × 568. The full image stayed in view during the measured ride, and the 390px endpoint left over 110px below the bike. The 844 × 390 crop fit the rider above the photo edge, and 1512 × 260 used the still layout with zero added scroll distance. Keyboard Back to top reached scroll offset zero. No horizontal overflow or console errors in the tested flow. Captures are in `.local/qa/footer-ride-pacing-113/`. The existing local preview stays available for review.

## Slower journey drawings — revision 114

The Workshop stairs, Internal Tools steps and Contact paper plane each draw over a dedicated scroll range. The SVG stroke moves evenly through each drawing while the artwork crosses the middle of the viewport. The pen stays aligned with the stroke, and reversing scroll rewinds the drawing. Native scroll continues to drive the thread with no added page height.

Actual Chrome wheel input matched the drawing progress at 1512 × 863, 390 × 844 and 320 × 568. Each drawing used 311px, 304px and 204px of scroll respectively. The paper plane completed in view at all three sizes. Captures and measured samples are in `.local/qa/journey-drawings-114/`. The temporary Chrome tab was closed. The existing localhost preview and its `.next` directory remain available for review.

## Full-bleed footer ending — revision 115

The landscape absorbs the 60px previously used by the footer exit strip. Pune, India appears with the footer identity. The sticky DG link still returns to the top. The larger crop and its road use the same image coordinate mapping.

Chrome verified the photo at the page edge at 1512 × 863, 390 × 844, 320 × 568 and 844 × 390. At each size the bike and trail progressed together and the bike finished in frame. The 1512 × 260 window used the still photo with no added scroll distance. Keyboard activation of DG returned to scroll offset zero. Captures and measurements are in `.local/qa/full-bleed-footer-115/`. The temporary tab was closed and the existing localhost preview remains available for review.

## Hero angle diagram — revision 116

The decorative mark makes “from every angle” literal. The period is the vertex of a 45-degree arrow and a horizontal baseline, with a small arc highlighting the angle. Both lines start at the circle's center in one inline SVG. The original punctuation remains in accessible text.

Chrome verified the hero artwork from 320px through 1512px, including both sides of the stacked-to-split layout. The compact artwork cleared the headline, portrait and description. Mobile activation of Enter my world reached the Workshop. Typecheck passed. The temporary browser tab was closed. Captures and measurements are in `.local/qa/hero-angle-116/`.

## Applied AI artwork assembly — revision 117

Nine paper and glass pieces traced from the original illustration begin apart and align on a native scroll timeline. The ribbon appears at the end as the complete original image comes into view. Scrolling back separates the pieces. The complete image is the default for reduced motion and browsers without the timeline. The artwork is decorative and has one shared raster source.

Live Chrome verified the scattered, in-progress, assembled and reversed states at 1512 × 863, 390 × 844 and 320 × 568 with no horizontal overflow. At 320px, the Tools & workflows deep link and native keyboard traversal showed exactly one panel at a stable height. Typecheck passed. Captures and measurements are in `.local/qa/ai-art-assembly-117/`. The temporary test tab was closed and the existing localhost preview remains available.

## Slower homepage scrolling — revision 118

Fast vertical pixel wheel gestures on the homepage and scenic footer move less far. Small wheel adjustments, touch, keyboard, reduced motion, nested scrollers and native anchors follow browser behavior. The adjustment adds no scroll timer or animation loop.

Chrome at 1512 × 863 measured 345–346px before and 242–243px after for the same fast input. A 14px input stayed at 14px. The guided Workshop and footer ride progressed and rewound normally. The palette menu moved its full 97.5px without moving the page. At 390 × 844, Page Down and the Work link worked, and a direct click followed by browser Back restored the exact reading offset. Typecheck passed. Test tabs were closed. Measurements are in `.local/qa/scroll-pace-118/` and the existing localhost preview remains available.

## Homepage text entrances — revision 119

Homepage content headings reveal once with a short rise. Labels, descriptions, skills, education records and footer text enter with shorter fades or rises. Action rows stay in place and appear immediately on focus. The heading reveal replaces the older scroll-linked title tilt. The Workshop heading and preview description animate on selection, and the Applied AI panel title leads its copy and flow on selection. Static content remains available without entrance motion.

Actual Chrome swept all 78 marked elements at 1512 × 863 and 390 × 844. Text skipped by a fast sweep entered on its first visible pass in the reverse direction. The 320 × 568 Contact heading and keyboard-focused actions were visible. Workshop Education selection animated its room title and description. All four Applied AI keyboard selections showed one animated panel at a stable height. Typecheck passed. The temporary tab was closed. Captures and measurements are in `.local/qa/text-entrances-119/`.

## Slower Workshop tour — revision 120

The guided Workshop uses about two-thirds more scroll travel per transition. Its existing eased movement and brief holds therefore last across more of the reader’s scroll. The change uses the existing stage sizing and pause behavior.

Chrome measured 1389px → 2296px of tour travel at 1512 × 863, 1063px → 1772px at 390 × 844 and 784px → 1295px at 320 × 568. Every stop appeared in order and selected stops rewound correctly. Direct pause and resume kept the same offset on the narrow viewport. The short 844 × 390 view had zero added scroll travel, and the Applied AI destination was reachable. Typecheck passed. Captures and measurements are in `.local/qa/workshop-tour-pace-120/`.

## Sky is the limit — revision 121

The overview offers Future goals beneath “Built one chapter at a time.” A separate upward marker focuses the upper-floor checkpoint, and the guided tour visits the checkpoint after Lead and manager before returning to the courtyard. The original wall artwork supports the story. Its trace now travels through the dashed continuation to the arrow. A staggered three-goal list describes the author’s ambitions. The additional guided stop uses the same measured scroll distance per leg as revision 120.

Chrome verified the overview entry by keyboard, the projected 44px marker at 320px, the 7 → 8 → 9 → 8 sequence on desktop and phone, and the phone tour link to the goals. The Contact link and browser Back restored the future viewpoint at the original reading offset. Both existing stills returned HTTP 200. Live browser captures and measurements are in `.local/qa/workshop-future-121/`. Typecheck passed. The temporary tab was closed and the existing local preview remains available.

## Workshop roadmap — revision 122

The future goals wall now carries a framed slate-blue drawing with the same visual language as the Workshop’s engineering plans and screens. “Sky is the limit” sits above a route through reliable software, practical AI and mentorship. The existing close-up trace runs along the new route. The courtyard hotspot and its reading panel remain the entry and explanation.

Chrome localhost review covered the courtyard, the poster hotspot and settled close-up at 1512 × 863, plus the overview card, close-up and room return at 390 × 844. Eight matching stills were refreshed in both themes for the overview, future goals, Senior Product Developer screen and layer view. See `world-stills-provenance.json` and `.local/qa/workshop-poster-122/` for the captures and crop coordinates.

## Brava Blue footer ride — revision 123

The footer rider now uses a photoreal overhead cutout based on the supplied Royal Enfield Guerrilla 450 Brava Blue reference. The silver tank and mudguard, blue tank stripes, blue frame and front wheel, and circular lamp carry the model's design into the existing aerial composition. The 160 × 72 transparent WebP is 6,476 bytes and renders at up to 36 CSS pixels before the mobile scale. The built-in ImageGen prompts and review captures are in `.local/qa/footer-brava-blue-123/`.

Local Chrome verification covered the endpoint at 1512 × 863, 390 × 844 and 320 × 568 in light mode. Reverse scroll kept bike and trail progress matched at desktop and 390 px. The endpoint stayed fully inside the photo and Chrome reported zero console warnings or errors. The HTTP response matched the updated asset hash. The existing localhost preview remains available.

## Footer road alignment — revision 124

The rider enters after the rocky outcrop and follows the center of the visible lower road. Both sprite views pivot around the tire line. A short crossfade between views as the path turns left keeps the overhead rider upright relative to the landscape. The Brava Blue cutout was regenerated with built-in ImageGen for a more upright seated posture and compressed to a 7,076-byte transparent WebP.

The localhost Chrome pass sampled the turn, the previously reported section, and the finish at 1512 × 863, 390 × 844 and 320 × 568. The rider stayed in frame, the trail matched the rider's progress when scrolling back, and Chrome recorded no warnings or errors. The path annotated over its source and the browser captures are in `.local/qa/footer-road-alignment-124/`.

## Footer mountain entrance — revision 125

The ride begins behind the distant cliff and follows the upper bend before joining the previously traced lower road. The same image-space silhouettes hide the rider, headlight and trail behind each intervening rock. The bike starts smaller in the distance, switches viewing sides through the turns and grows as it approaches. The guide line fades during the first part of the ride so the road takes focus.

The local Chrome review covered the upper bend on desktop and at 390 px, the hidden and re-entry frames on the phone, and the lower segment and finish at 320 px. Bike and trail progress matched when scrolling back. The browser reported zero warnings and errors. Evidence is in `.local/qa/footer-mountain-entry-125/`.

## Road-only footer trail — revision 126

The landscape takes over after the contact illustration. The rider begins at the distant bend and draws a thin, muted trail along the pavement. The darker distant section leads into a slightly clearer foreground stroke. The rock silhouettes still hide the trail and the rider at the blind bend.

Local Chrome verified the ride’s distant entrance and finish on desktop and a 390px phone viewport, the lower bend on the phone, and the 320px finish. Reversing scroll kept the rider and trail synchronized. Browser captures and measurements are in `.local/qa/footer-road-only-126/`.

## Footer guide restored — revision 127

Keep the guide line across the landscape. It directs the eye to the far bend before the rider emerges. The two footer motion files match revision 125 byte for byte. Local Chrome confirmed the restored line meets the road at the mountain entrance.

## Curved footer handoff — revision 128

The guide curves in from the left and meets the distant road where the rider begins. The curve's final segment and the first road segment share the entrance coordinate and direction. Local Chrome confirmed the visual handoff.

## Footer switchback — revision 129

The guide follows the owner's S-curve sketch across the ridge and meets the distant road at the rider's entrance. The curve scales to the available space in the landscape crop and shares the road's starting point and direction. The rider and trail follow the traced road.

Local Chrome captures at 1512 × 863 and 390 × 844 are in `.local/qa/footer-switchback-129/`. The phone-sized view confirmed no horizontal overflow and matched rider and trail progress while scrolling back to the entrance. Typecheck passed.

## Footer ridge reveal — revision 130

The guide disappears at the ridge crest. Across the gap, the rider and trail emerge from behind the cliff on the first paved turn. The guide endpoint and road are aligned to the same image crop.

Local Chrome showed the concealed and emerging frames at 1512 × 863 and the first visible turn at 390 × 844. Rider and trail progress agreed at both widths. Captures are in `.local/qa/footer-ridge-handoff-130/`. Typecheck passed.

## Footer guide visibility — revision 131

The wider guide carries the theme accent farther across the sky. It finishes drawing before the rider appears and retains 68% opacity at the end of the ride. The gap behind the ridge still separates the guide from the road trail.

Local Chrome in the light Cobalt palette showed the guide at the first bend and at the end at 1512 × 863, and at the end at 390 × 844. Captures are in `.local/qa/footer-guide-visibility-131/`. Typecheck passed.

## Footer turn alignment — revision 132

The guide turns sharply at the saddle on the mountain edge. The last visible guide segment and the first section of the rider's trail lie on the same line across the hidden span.

Local Chrome path measurements give 6.3402° for the guide, the gap and the trail entrance at both 1512 × 863 and 390 × 844. Captures of the rider emerging are in `.local/qa/footer-turn-alignment-132/`.

## Footer guide trim — revision 133

The guide ends after the switchback, before the circled stretch across the rock face. The rider and trail still emerge together at the first paved bend. Local Chrome captures at 1512 × 863 and 390 × 844 are in `.local/qa/footer-guide-trim-133/`. Typecheck passed.

## Follow one request — revision 134

Internal tools presents one request through People, Systems and Code. The case study and homepage share the existing sample values. The field names in the Code view illustrate the relationship between a request, deadline and delivery status. The controls are native radios, with CSS keeping the record and selected view in place.

Local Chrome confirmed one visible perspective at a time, fixed record and section heights while changing selection at 1512 × 863 and 320 × 740, and keyboard arrow selection on desktop. All three workflow fragments resolve inside the section. The case-study link leads to the same sample and returns to Internal tools. Final evidence is in `.local/qa/follow-one-request-134/` under `desktop-code.jpg`, `desktop-systems.jpg` and `mobile-code.jpg`. Typecheck passed.

## Scroll-driven hero angle — revision 135

The arrow pivots about the dot to meet the horizontal guide. The arc closes as the arrow rotates. Reduced motion and unsupported scroll timelines use the original static mark.

Local Chrome showed a full 45° rotation and clean reversal at 1512 × 863 and 390 × 844. An in-motion check at 320 × 740 showed no horizontal page overflow. Typecheck passed. Screenshots are in `.local/qa/hero-angle-scroll-135/`.

## Two-wheel footer — revision 136

The footer guide draws two wheels around the caption as the caption fades in. A single curve leaves the front wheel and reaches the ridge before the rider emerges on the road. The existing bike sprite renders brighter, slightly larger, and with more visible blue paint. The caption reads normally with reduced motion.

Dark-mode Chrome at 1512 × 807 and 390 × 844 showed partial wheel and caption reveals, the complete route, and a rider and trail that stayed in sync while scrolling back. Captures are in `.local/qa/footer-two-wheels-136/`. Typecheck passed.

## Desktop footer wheel spacing — revision 137

The desktop footer caption wraps into two centered lines. Chrome measured a reduction from 368 to 240 CSS pixels between wheel centers at 1512 pixels wide. The 390-pixel layout retained its 314-pixel wheel spacing. Both views reached the end of the ride. The desktop capture is in `.local/qa/footer-wheel-spacing-137/`.

## Desktop footer caption rows — revision 138

The desktop caption places “Outside work,” above “I’m happiest on two wheels.” Both lines sit centered between the wheels, with 4 CSS pixels of clearance on each side of the text box.

Local Chrome at 1512 × 863 measured 235.45 CSS pixels between the wheel centers. The 390 × 844 mobile view kept its natural two-line wrap and 314-pixel wheel spacing. Both views showed the completed path and rider. The desktop capture is in `.local/qa/footer-caption-rows-138/desktop.jpg`.

## Footer caption typing — revision 139

The caption reveals one character per step over the existing native scroll range for the wheel drawing. Spaces leave a short beat between words, and the complete caption reserves its width and line breaks throughout. Assistive technology receives the full sentence as one text node. The static sentence is visible with reduced motion or without scroll timeline support.

Local Chrome at 1512 × 863 confirmed the blank start, partial second line, complete sentence, and reversal. At 390 × 844, partial and complete frames kept the same caption dimensions and 314-pixel wheel spacing. Sampled character opacities were 0 or 1. Mid-scroll captures are in `.local/qa/footer-typing-139/`.

## Footer wheel clearance — revision 140

The caption box sits 12 CSS pixels from the center of each wheel’s stroke at its nearest point. A slightly larger minimum side inset keeps the phone wheels clear of the outer guide line.

Local Chrome at 1512 × 807, 390 × 844 and 320 × 740 measured 10.625 CSS pixels of clearance on each side after subtracting the wheel stroke. The caption fit in two lines at all three widths. At the desktop mid-scroll sample, 23 of 35 characters were visible with the same spacing as the completed caption. Captures are in `.local/qa/footer-wheel-clearance-140/`.

## Contact line continuity — revision 141

The paper plane exits from its folded tail and returns to the left gutter at the start of Contact. The stroke continues past the signature and reaches the footer at the scroll position where the wheel stroke starts. The strokes overlap by two CSS pixels to keep the join solid. The Contact label uses the page inset so its short rule clears the gutter on phones.

Local Chrome at 1512 × 863 and 390 × 844 showed the continuation on entering Contact. The desktop handoff showed the joined stroke, and the mobile ride reached 100%. The SVG endpoints shared the same horizontal position at both sizes. Captures are in `.local/qa/contact-line-141/`.

## Restored footer ridge turn — revision 142

The guide leaves the front wheel, touches the far ridge and turns back across the slope before disappearing ahead of the cliff. The turn uses the same image coordinates as the road to stay aligned across viewport crops.

Local Chrome showed the ridge contact and emerging rider at 1512 × 863 and the full turn and ride at 390 × 844. The route fit at 320 × 740 and the ride reached 100%. Captures are in `.local/qa/footer-ridge-turn-142/`.

## Slower portfolio journey — revision 143

Large desktop wheel gestures travel a shorter distance, with small adjustments, touch, keyboard and fragment navigation using the browser's normal behavior. More scroll distance between Workshop stops gives both the camera movement and the settled room views more time. The footer stays in view longer and gives the ridge drawing space before the rider emerges.

In local Chrome, the same desktop wheel gesture moved 202.5px after the change, down from 282px. At 1512 × 807 and 390 × 844, the Workshop travel increased from 2,453px to 3,357px and from 2,026px to 2,903px, respectively. Rider travel increased from about 431px to 599px on desktop and 454px to 631px on mobile.

The live desktop tour reached all nine stops and returned to the future goals on reverse scroll. Clicking Pause and Resume kept the same reading offset. On the 390px layout the live tour reached the staircase, and at 844 × 390 the tour added zero scroll distance. The rider and trail stayed synchronized on reverse scroll at desktop and phone widths. Evidence is in `.local/qa/journey-pacing-143/`.

## Scroll-driven staircase labels — revision 144

The guided staircase stop reveals each riser label and its tread light from the bottom up. The reveal uses scroll progress through arrival, the camera hold and the start of departure. Scrolling back within that range rewinds the sequence. All 14 labels can be seen together before the camera moves on to the first software roles.

Local Chrome at 1512 × 863 and 390 × 844 showed the partial and complete states in the live scene and rewound to the partial state on reverse scroll. At 390px the completed staircase had blank risers before the reveal started. The manual staircase inspection opened its readable 13-subject course list. Evidence is in `.local/qa/stair-labels-144/`.

## Workshop typography — revision 145

The controls and room descriptions share the site’s Inter font and use a consistent scale for navigation, metadata, body text and room titles. The renderer waits for the page fonts before drawing and uses the same computed font family on monitors, posters, documents, boards, diagram layers and every stair riser. The type scale preserves the hierarchy within each surface and fits long lines within their artwork.

Local Chrome showed the poster and controls at 1512 × 863, all guided stair labels and their reverse-scroll reveal at 390 × 844, and chapter controls without horizontal overflow at 320 × 740. The stills were recaptured at 1300 × 1000 for all 20 workshop views in each theme. Evidence is in `.local/qa/workshop-typography-145/`. See [the stills provenance](world-stills-provenance.json) for the source and digest of each image.

## Workshop readability check — revision 146

Checked the four career chapters, both education spaces and each of the ten close-ups in live local Chrome at 1512 × 863 and 390 × 844. The site body and workshop scene use the same loaded Inter family. The close-ups include all three board pages, both table pages, the software layer reveal and the future goals poster.

The risers use larger, heavier Inter and the upper two labels sit clear of the rail in the manual reading view. The guided staircase links to the expanded 13-subject course list, which uses 14px Inter and receives focus. Checked the link by keyboard on desktop and by click at 390px. Also measured the list and checked both tighter senior monitor views at 320 × 740. The document did not overflow at the checked widths. Captured and verified both updated staircase fallback stills. Screen captures are in `.local/qa/workshop-text-final/`. The mobile evidence is responsive Chrome.

## Consistent scroll pacing — revision 147

The homepage paces vertical wheel input over the content and sticky header, including small trackpad events. Each step uses 40% of its normalized distance and is capped at 18% of the viewport height. Direction changes take effect immediately. Finger scrolling, keyboard navigation, links, nested scroll areas, and reduced-motion preferences keep browser handling.

Local Chrome at 1512 × 863 measured 321px before and 155.5px after for the same gesture over the hero. Over the header, the same gesture went from 328px to 155.5px. The smaller test gesture moved 31px after, down from 49px. Reverse changed direction on the next gesture. The workshop scroll range grew from 3,590px to 4,557px on desktop and from 2,903px to 4,119px at 390 × 844. All nine desktop stops played in order. Phone pause and resume kept the same staircase position. The 844 × 390 layout used no tour runway.

The footer sticky range grew from 811px to 1,208px on desktop and from 793px to 1,182px on the phone layout. The rider reached 100% at both widths and rewound in sync with the road trail. Evidence is in `.local/qa/scroll-pace-147/`. Mobile verification used responsive Chrome with wheel input.

## Slower overall homepage scroll — revision 148

Vertical wheel travel now uses 28% of the input delta with a cap of 12% of the viewport height. Local Chrome at 1512 × 863 measured 103.5px per repeatable larger gesture over the hero, header, Work and workshop, down from 155.5px in revision 147. The smaller hero gesture moved 21.5px, down from 31px. The same larger gesture moved 101.5px at 390 × 844 using a wheel. On desktop the tour reached all nine stops and the footer bike rewound with reverse scrolling. Measurements are in `.local/qa/overall-scroll-148/measurements.json`.

## Portfolio finishing review — revision 149

The desktop and mobile review covered the hero, selected work, workshop, applied AI, workflow, experience, approach, skills, education, contact, and footer, plus the case study, resume and missing-page recovery. The footer now keeps Contact active once it reaches the same reading line used for the main sections. The highlight stays active while the rider follows the road. The exact source change is recorded in the manifest.

Checked live at 1440 × 900 and 390 × 844, with a further 320 × 740 fit check on the homepage, case study and resume. The current one-page A4 resume PDF is served byte for byte. Local typecheck and the freeze check pass. The existing preview stays available on port 3175 for review. Screenshots, results, and scope limits are in `.local/qa/final-finishing/report.md`.

## Applied AI and Internal Tools drawings — revision 150

The continuous guide draws two loose sheets and an aligned stack on entering Applied AI. At Internal Tools, three request paths merge into a single checked record. The stroke returns to the page gutter after each drawing. Both sections reserve room for the line above the heading and clear the sticky header on direct section links.

Checked the drawings in the live local browser at 1440 × 900, 390 × 844 and 320 × 740. At 390px, both drawings rewound and returned to their original stroke positions with reverse and forward scrolling. Selected Work reached the expected destinations, Applied AI opened Act, and the footer rider reached 100% with Contact active. Screenshots and measurements are in `.local/qa/section-drawings-150/`.

## Self-explanatory section drawings — revision 151

Applied AI shows a folded document and an image turning into structured rows. Internal Tools shows a conversation bubble and a spreadsheet coming together as one shared request. The caption underneath each group uses the site type. The pen passes through the gap between the captions, then returns below them to the page gutter. The source label appears first as the drawing progresses, followed by the result. The full text is available in the document reading order.

Checked live at 1440 × 900, 390 × 844 and 320 × 740. The 320px entry keeps the two-line meetings label clear of the pen. At 390px, reverse and forward scroll returned both drawings to the same positions, with the source label fully visible before the result appeared. The case-study link opened, the rider reached 100%, and no console warnings or errors were captured. Captures and measurements are in `.local/qa/section-stories-151/`.

## Text-free section drawings — revision 152

Applied AI retains the document, image, and structured rows. Internal Tools retains the conversation, spreadsheet, and shared request card. The arrows and contours show each transformation. The line returns to the gutter through a compact curve. The sections provide the written explanation in their existing copy.

Checked the finished drawings in the live local preview at 1440 × 900, 390 × 844, and 320 × 740. Both strokes rewound and redrew to the same position at 390px, the Systems panel responded to selection, and the footer rider reached 100% with Contact active. Screenshots and measurements are in `.local/qa/line-art-152/`.

## Connected chapter drawings — revision 153

The guide draws six rising checkpoints for the six roles in Experience. Code brackets, a connected system, and two people lead into Approach. A gear flows into a terminal prompt at Background, reflecting the move from mechanical engineering into software. Each drawing rejoins the gutter. The existing headings and body copy give visitors the details.

Checked the live local homepage at 1440 × 900, 390 × 844, and 320 × 740. All three anchors cleared the sticky header and matched the page width. At 390px, reversing the scroll rewound each stroke and scrolling forward to the same position restored it. The footer rider was visible at the bottom of the homepage. Screenshots and browser measurements are in `.local/qa/chapter-drawings-153/`.

## Engineering toolkit drawing — revision 154

The scroll line draws a combination wrench and screwdriver above Engineering scope and returns to the gutter before the section copy. The section uses the same entry spacing and alignment as the other illustrated chapters. The hero’s Systems link lands with the full drawing in view.

Checked the live local section at 1440 × 900, 390 × 844, and 320 × 740. The drawing cleared the sticky header, all four skills groups rendered, and the measured document widths matched the viewports. At 390px, reversing the scroll rewound the stroke and returning to the same position restored it. Screenshots and browser measurements are in `.local/qa/engineering-toolkit-154/`.

## Homepage artwork finishing — revision 155

Applied AI reads as a sequence from documents and images into structured data. Internal Tools now has two distinct paths for meetings and spreadsheets that meet at one checked request. The Background terminal rejoins the gutter from its outer frame. Selected Work keeps its small corner so the three destinations stay prominent.

Reviewed the live homepage from hero to ride at 1440 × 900 and 390 × 844, including light-mode work and Background checks and a 320 × 740 fit check on tight transitions. The hero arrow rotated with scroll. The Internal Tools drawing rewound and redrew to its original position. All three Selected Work links landed correctly, Act selected on the Applied AI link, and Systems opened the shared-status explanation. Sky is the limit opened and returned to the Lead & manager room. The rider reached 100% on desktop and the mobile viewport, and reversed with the trail in the mobile viewport. Screenshots and measurements are in `.local/qa/artwork-finishing-155/`.

## Final local audit of revision 155

The source freeze stays at revision 155. Current browser and HTTP evidence is in `.local/qa/final-audit-156/`.

1. **Homepage and closing ride.** Reviewed desktop at 1440 × 900, mobile at 390 × 844, narrow navigation and contact at 320 × 740, and the workshop at 844 × 390. The captured routes fit their viewports. The 320px primary navigation targets measured 44px high, and Selected Work targets measured 71px. The rider reached 100% with Contact active on both main viewports.
2. **Interaction.** The Skip to content link appeared on keyboard focus and moved focus to main. Arrow keys selected the next Applied AI and Internal Tools options. The four workshop room controls and Overview worked with the live scene. The staircase detail exposed 13 subjects, and Sky is the limit opened. Approach playback paused and resumed. Light mode persisted from contact to the résumé.
3. **Supporting routes.** The case study opened from Internal Tools, its sample link reached the sample, and its return link reached Internal Tools. The résumé opened from Contact and returned home. The served PDF matched the bundled one-page A4 file byte for byte. The missing page returned HTTP 404 and its recovery link reached home. The icon and sharing card returned PNG responses.
4. **Freeze and handoff.** The 113-input freeze and TypeScript checks passed with Node 22.23.5. The checked pages had no broken images or unresolved same-page link targets. The final browser error and warning sample was empty. The audit did not require a runtime change. The temporary audit tab was closed and its viewport reset. The existing preview PID 3813 at `127.0.0.1:3175` remains available. The existing `.next` and `tsconfig.tsbuildinfo` support that preview and its local checks. Review them for removal after the preview ends and live use is ruled out.

Public release still requires the canonical domain, production build and deployment, and hosted checks for navigation, résumé download, indexing, and sharing previews. Preview pages currently send `noindex, nofollow`. Browser emulation and focused keyboard checks leave physical devices, a fresh OS reduced-motion run, and a full accessibility audit unverified.

## Higher-resolution footer landscape — revision 156

The footer uses a 4080 × 1360 WebP, 367,426 bytes, resampled from the original 2172 × 724 ImageGen master `exec-45137372-2ba4-482e-ad41-ad45204658e7.png` with Lanczos3 and encoded at quality 86. It keeps the original 3:1 composition and lazy load. The animation uses its original 2040 × 680 tracing grid and checks that the loaded image matches its aspect ratio.

The live browser loaded the new dimensions at 1512 × 863, 390 × 844, and 320 × 740. Before and after, the image bounds and crop, all closing SVG paths, the rider path, scroll timings, and mid-ride and end positions matched exactly at the sampled scroll offsets. The rider reached 100% at all three widths. Screenshots and alignment measurements are in `.local/qa/footer-resolution-156/`.

## Résumé verification on revision 156

Checked the live résumé at 1440 × 900, 390 × 844, and 320 × 740. The actions remained on one row and the article fit the viewport. At 320px, keyboard Skip to content focused main and the bottom Education entry was readable. Back to portfolio returned to the homepage. The actual Download PDF control saved a file matching the bundled PDF byte for byte.

The PDF was rendered and inspected at 144 DPI. It fits one A4 page with selectable text. The extracted content matches the web résumé apart from the PDF's separator between the contact links, and both contact destinations match. Source and PDF bytes required no amendment. Screenshots and results are in `.local/qa/resume-final-156/`.

## Concise work evidence — revision 157

The Internal Tools case explains the decision to keep the request, deadline and status in one record. The two sample annotations explain what sales and development each see in that record. The Applied AI production note names the owner's end-to-end role, tool calling and booking workflows in one sentence. Both edits draw on previously confirmed employer work. The Project Lead chapter retains its verified title and dates pending a firsthand example.

Checked the case on desktop and at 320px. Its sample link lands below the sticky header and the return link reaches Internal Tools. The Selected Work link opened Act with the production note visible at 320px, 390px and 1440px. The captured console had no warnings or errors. Screenshots and measurements are in `.local/qa/work-copy-157/`.

## Final owner freeze — revision 157

Revision 157 is the final local baseline. The two work examples retain their verified contributions in compact copy. Project Lead keeps its verified February 2023 to May 2026 dates. The career evidence checklist still has no confirmed example tied to that specific role. A firsthand story can be considered if the owner later reopens content.

The live career index reached Project Lead on desktop. The same deep link cleared the header at 390 × 844. The web résumé shows all six roles and the served PDF matched the bundled copy byte for byte. The 113-input freeze and typecheck passed. Current browser evidence is in `.local/qa/final-freeze-157/`.

The preview remains available on port 3175 using the existing `.next` and `tsconfig.tsbuildinfo`. Review those generated outputs when the preview ends and live use is ruled out. Public launch is a separate milestone.

## Engineering Notes — revision 158

The Notes index and first article reuse the shared header, Inter, palette controls and ruled layout. Links from Approach and the footer reach the index. The article explains how the footer maps its fixed tracing grid onto an image cover crop. The comparison shows the same 580 × 290 region of the previous export and corresponding 1160 × 580 region of the current export. Both crops are presented at the same size. The previous crop is resampled to match the displayed dimensions. The current live footer still uses its existing primary image and SVG route.

Live verification covered the Approach and footer entry points, index-to-article navigation, article back link, keyboard skip, light-mode persistence, and fit at 1440 × 900, 390 × 844 and 320 × 740. A header mismatch during development was resolved by reusing the existing shared header configuration. Final browser runs showed zero warnings or errors. The article link returned to the live footer and the rider completed its route at 320px. Evidence is in `.local/qa/engineering-notes-158/`. This is a local content preview.

## My Notebook — revision 159

The writing index is titled My Notebook and opens with “Notes on building software, making engineering decisions, and leading teams.” The Approach, footer and article return links use Notebook. The index and article retain their existing URLs. The live HTML check verified the heading and browser title, both homepage links, and the index and article destinations.

## Engineering practice notes — revision 160

Three new Notebook articles draw on earlier thread reviews of shared selection and summary reads, cached public readback, and overlapping upload and autosave. They use illustrative data and describe reusable engineering decisions without business names, private identifiers, or claims of measured savings. The Firestore article links to the official transaction and single-document design guidance. The four articles now share the same reading layout, and the previous footer image article keeps its URL and comparison.

Checked the live index and article entry and return paths, text and code fit at 320px, desktop at 1440px, and the autosave example in light mode at 390px. Final browser output had no warnings or errors. Screenshots and measurements are in `.local/qa/notebook-architecture-160/`. The writing remains a local preview.

## Notebook technical cross-check — revision 161

The Firestore note explains why follow-up work waits for commit and links to the read-time aggregation option. The save verification note refers to cache invalidation and checks a second instance with an already warmed cache. The autosave guidance was reviewed against the earlier implementation evidence.

All four article and return links worked from the live index at 1440 × 900, 390 × 844 and 320 × 740. Article headings, copy, code and lists fit the viewport. The reader could reach the Firestore reference links in light mode at 320px. The five Notebook routes returned 200 and passed a scan for known private names and identifiers. Browser evidence is in `.local/qa/notebook-crosscheck-161/`.

## Contact frame spacing — revision 162

The Contact heading, description and location share responsive horizontal padding inside the frame. The heading stayed on two lines at 320, 390, 800, 801, 1024 and 1512 pixels in the live local portfolio. The Sage screenshots show about 40 pixels of left heading clearance at 1512px and about 15 pixels at 320px. Evidence is in `.local/qa/contact-frame-162/`.

## Personal Notebook notes — revision 163

Three first-person notes connect the confirmed move from Mechanical Engineering into software, the requirement handoff described in the internal-tools case study, and the artwork decisions in this portfolio to exercises a student or practitioner can try. The lab checkout is an illustrative project. The new copy uses confirmed career milestones and previously cleared work examples.

The live Notebook index opened all seven articles and returned from each at 1440 × 900 and 320 × 740. The three new article links reached the workshop, request walkthrough, and footer, and browser Back returned to each article. The new artwork note also fit at 390 × 844 in light mode. No warnings or errors appeared in the checked browser tab. Evidence is in `.local/qa/notebook-personal-163/`. The preview continues to use the existing server on port 3175.

## Personal Notebook voice review — revision 164

The career note links the staircase subjects to the author’s transition and gives the sample checkout a two-window test. The handoff note follows the owner-described meeting, spreadsheet and deadline sequence, then tests a changed due date on a sample request. The artwork note grounds the layout in staying at one company across roles and explains the alignment across the ridge gap.

All three articles and return links passed at 1440px and 320px in the local browser. The article copy and metadata were reviewed for product names, and the three portfolio links reached their anchors. Evidence is in `.local/qa/notebook-final-164/`.

## Personal Notebook UI — revision 165

My Notebook opens on ruled paper with a taped print of the existing footer photograph beside the contents. At smaller widths the two panels read top to bottom. All seven articles use the same paper, handwritten headings, and Inter reading text. The preview descriptions, article copy, and routes remain in place. The local Patrick Hand Latin WOFF2 is 23,944 bytes and is used only by Notebook styles. The font comes from the [Google Fonts distribution](https://fonts.gstatic.com/s/patrickhand/v25/LDI1apSQOAYtSuYWp8ZhfYe8XsLL.woff2) and ships beside the [SIL Open Font License](https://raw.githubusercontent.com/google/fonts/main/ofl/patrickhand/OFL.txt).

The contents fit at 320, 390, 760, 761, 1024, and 1440px in the local browser. All seven notes opened and returned at 1440px and 320px. Keyboard focus and Enter, the workshop link and browser Back, and 390px light-mode reading passed. The two comparison images loaded at both reading widths. No browser warnings or errors were captured. Evidence is in `.local/qa/notebook-paper-165/`.

## Pen marks in My Notebook — revision 166

Each of the seven Notebook articles underlines an existing line that captures a decision or a step readers can try. The stroke follows wrapped text, with a standard underline for print and forced colours.

Actual local browser checks at 1440px and 320px confirmed one mark per article, wrapping within the viewport, and return to the contents. The handoff note was captured at both widths. No browser warnings or errors appeared. Evidence is in `.local/qa/notebook-ink-166/`.

## Three reliability notes — revision 167

Three new notes expand engineering decisions into illustrative reader exercises. A slow export shows how to test cancellation around completion. A sample booking confirmation shows how to check an uncertain send. A project-folder drill checks the recovered copy and where work can resume. Each uses the existing ruled article layout and one underlined takeaway. Background references include [cooperative cancellation](https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads), [HTTP retry semantics](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2), and [backup testing guidance](https://csrc.nist.gov/pubs/other/2020/04/24/protecting-data-from-ransomware-and-other-data-los/final).

All ten links and contents returns passed in the local browser at 1440px and 320px. The new articles passed checks for text fit, one underline, three exercise steps, and product or account references in rendered copy and metadata. No browser warnings or errors were observed. Evidence is in `.local/qa/notebook-reliability-167/`.

## Reliability notes cross-check — revision 168

The cancellation note now ties file availability to the completion decision. The timeout drill verifies a single accepted confirmation in both cases, using the original reference. The restore note records a sample folder result and describes the wider dependencies a full drill covers.

The Approach link and all three Contents round trips worked on the local preview. At 1440px, 390px, and 320px, the three notes showed the revised lines, one underline, three exercise steps, and no horizontal overflow. The article copy and metadata passed the privacy scan. No browser warnings or errors were recorded. Evidence is in `.local/qa/notebook-reliability-168/`.

## Applied AI wording — revision 169

The homepage and both résumé formats describe end-to-end conversational chatbots alongside broader experience with Firebase-backed RAG, embeddings, vector search and tool calling. The workshop uses the same scope on its AI exhibit, including the canvas and both still assets. The Notebook timeout exercise uses an illustrative report-ready email.

The local browser showed the revised homepage at 1300px and 390px, and the copy fit at 320px. Native workshop controls opened the AI table and showed the new caption. The fallback images use the same 868 × 600 frame because the live scene uses the same lighting in both page themes. The online résumé and the Notebook article showed their updated wording. The regenerated A4 PDF fits on one page and was checked visually. Evidence is in `.local/qa/applied-ai-language-169/`.

## Company project privacy review — revision 170

The homepage and workshop board present a fictional request with a link to the example. The existing internal-tools route explains how the workflow could be designed. The résumé describes internal tools and AI as capabilities, and the Notebook handoff note keeps its practical exercise.

Checked 14 local page responses including all ten Notebook articles, and reviewed their metadata and article links. In the local browser, all ten notes opened from Contents and returned to it. The workflow example opened at 1440px and through the handoff note at 390px. The live workshop opened the example and showed each board step. The public PDF download matched the visually reviewed one-page file. Reviewed the workshop texture source and scanned the public images for text. Evidence is in `.local/qa/portfolio-privacy-170/`.

## Frontend modernization and hands-on engineering — revision 171

The homepage describes the owner's preference for writing core logic and expands its toolkit. Frontend migration and the Konva editor join conversational AI in the résumé's selected work. The résumé profile continues to mention internal tools. The new Notebook entry explains the routing boundary and gives three checks for a gradual migration.

The new note opened from Contents and returned at 1440, 390 and 320px. The homepage toolkit and online résumé fit at 1440 and 320px. The regenerated PDF matches the local download and fits on one page with its existing type sizes. Evidence is in `.local/qa/engineering-experience-171/`.

## Technology logos — revision 172

The homepage toolkit pairs its existing technology names with logos. Firebase and Google Cloud service marks sit under Knowledge & integration. Gemini and OpenAI join the AI tools visually. The new marks have accessible names and hover titles. All artwork is bundled locally.

Firebase marks come from the [Firebase brand assets](https://firebase.google.com/brand-guidelines/). Google Cloud service marks come from the [Google Cloud icon library](https://cloud.google.com/icons). Google Sign-In, Maps, and Gemini marks are from [Google’s product directory](https://about.google/intl/account/products/), and reCAPTCHA is from Google’s static asset library. The Konva mark is the [official site icon](https://konvajs.org/img/favicon.ico), converted to PNG. Development marks come from [Devicon revision 32fe1d3](https://github.com/devicons/devicon/tree/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6), and the remaining AI and MCP marks come from [Lobe Icons revision 9752d96](https://github.com/lobehub/lobe-icons/tree/9752d967494e48d8f83f2808feb2b0207bf70997). The bundled notices are in `public/images/technology/`.

All 34 images loaded at 1440px, 390px and 320px in the local browser. The desktop layout was reviewed in light and dark themes, and the mobile rows fit without horizontal overflow. The browser reported no warnings or errors during this check. Captures are in `.local/qa/toolkit-logos-172/`.

## Career-wide technology toolkit — revision 173

Fifty more marks broaden the toolkit to technologies used in office and personal work, plus the languages and platform covered in coursework. The inventory uses owner-confirmed experience, authored source, direct runtime integrations, build and test workflows, and media delivery records. Coursework marks carry that label in their accessible names and hover titles. The public toolkit shows technology names and logos without tying them to individual projects.

Additional development marks use the existing pinned [Devicon collection](https://github.com/devicons/devicon/tree/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6) and [Simple Icons revision 32e0300](https://github.com/simple-icons/simple-icons/tree/32e030086fdc605196391aab28519b14dc4295b4), with the license included alongside the assets. Framework and utility marks also come from [Fabric.js](https://www.fabricjs.com/), [Tiptap](https://tiptap.dev/), [React Flow](https://reactflow.dev/), [Recharts](https://github.com/recharts/recharts/blob/dfd57301b7f8a4a7fc26b02a3d9485e7768af60f/www/public/logo.svg), [HyperFrames](https://hyperframes.heygen.com/), [React Email](https://react.email/), and [Nodemailer](https://github.com/nodemailer/nodemailer/blob/f2b13c5dfa8c0358a627fa16d2123506009b5778/assets/nm_logo_100x68.png).

The local browser loaded all 84 marks at 1440, 801, 800, 390, and 320px without horizontal overflow. The desktop view was visually checked in both themes. The Systems link navigates to the toolkit. Captures are in `.local/qa/toolkit-breadth-173/`.

## Distinct Firebase service icons — revision 174

The five Firebase service images previously used a prominent Firebase flame with a small badge. The toolkit now shows one Firebase flame under Full-stack development. Firestore, Cloud Storage and Cloud Functions use standalone designs from the [Google Cloud icon library](https://cloud.google.com/icons). Firebase Authentication and App Check use account and verification symbols from [Google Material Symbols](https://github.com/google/material-design-icons/tree/10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7). The [Wikimedia reference](https://commons.wikimedia.org/wiki/Category:Logos_of_Google_products) was consulted for the parent mark. All five service names remain available through alternative text and hover titles.

The local browser confirmed 84 total marks and one Firebase flame at 1440, 390 and 320px. The new glyphs were checked in light and dark mode at desktop width. Captures are in `.local/qa/firebase-marks-174/`.

## Whole-portfolio cross-check of revision 174

- **Homepage.** Exercised all four Applied AI modes, all three Internal Tools perspectives, the fictional example and return links, the six career anchors, and the Approach playback controls. Checked all nine color palettes, theme persistence across routes, dinosaur pause and resume, keyboard Skip to content, and missing-page recovery. The 84 toolkit marks loaded with 84 unique sources, one Firebase flame and no horizontal clipping at 1440px and 390px.
- **Workshop.** All nine desktop tour stops played in order. Reverse scrolling returned to the staircase. Native Pause and Resume kept the same scroll position. The staircase labels advanced at desktop and phone widths, and the manual list showed all 13 subjects in the site's Inter font. Opened all ten live close-ups at 1440px and 390px, including the board, table, and software layer controls. At 844 × 390 the scene stayed live with guided scrolling disabled. All 40 fallback image files served successfully.
- **Contact and footer.** Contact had equal CSS side padding and visible frame clearance at 1440px and 320px. The route continued into the footer. On desktop and phone widths, the two-row caption showed partial and complete typing, the 4080 × 1360 landscape and ridge turn appeared, and the rider and trail reached the end and reversed together. A large native wheel gesture moved 108px in either direction at 900px height after the homepage became interactive. An input before hydration still used the browser's native scroll.
- **Notebook and résumé.** Opened all 11 notes from Contents and returned at 1440px and 320px. Every note showed its pen underline. The online résumé has six roles, and its one-page A4 PDF fits without clipping, matches the web copy and contact links, and downloads the same bytes as the bundled file. Fifteen served pages passed the company-detail scan, all 150 rendered fragment destinations resolved, all 136 image files matched the local files, and the favicon and sharing card returned PNGs.

Typecheck and the 222-file freeze passed. The audit required no runtime changes. Browser and HTTP evidence is in `.local/qa/site-crosscheck-174/`. The temporary browser tab and duplicate test PDF download were cleaned up. The existing preview and its build output still support port 3175. Mobile proof is from responsive browser testing, and the preview is checked locally.

## Workshop and footer pacing — revision 175

The guided workshop gives the camera more scroll distance to rest between rooms. At the rest points, the existing exhibit light picks out the drafting desk, study desk or software workstation. The management room uses the board's own light. The staircase arrives early and leaves late. Its labels and tread lights reveal from the bottom up during that still view, with a brief hold after the last label. Manual exploration and the native course list are still available.

The footer gives the turn at the ridge a beat before the rider emerges. The rider and trail share a longer travel range, and the completed scene holds for about 164 CSS pixels of scroll at the checked sizes. The image crop, route, sprite and occlusion use the existing coordinates.

Local browser checks covered all nine tour stops and an exact-offset Pause and Resume at 1280 × 720, the partial and complete staircase reveal and manual course list at 390 × 844, and manual exploration at 844 × 390. Rider and trail stayed synchronized at the finish and on reverse scroll at both desktop and phone sizes. Typecheck and the 222-file freeze passed. Captures and measurements are in `.local/qa/scene-pacing-175/`.

## College room daylight and lamplight — revision 176

The existing theme switch controls the college room's light sources. In light mode, cool light from a new window in the curved side wall falls across the drafting desk. In dark mode, the pendant lights the paper from above and to the right. Its position keeps the drafting sheet and the gear diagram clear. The scene follows the existing theme preference and applies the change immediately with reduced motion.

The local browser confirmed the room and drafting close-up at 1440 × 900, the guided college stop and staircase handoff at 390 × 844, and the drafting sheet at 320 × 740. The theme switch preserved the scroll position and selected view, with no horizontal overflow in the measured layouts. A controlled initial renderer failure exercised the mobile still view, both theme assets, and the return to live 3D through Try 3D again. The temporary capture and failure controls were removed. Eight stills were refreshed at their original 868 × 600 size. Typecheck and the 222-file freeze passed. Evidence is in `.local/qa/college-lighting-176/`.

## Workshop materials and lighting — revision 177

The 3D rooms use directional ash grain on desks and floorboards, subtle plaster texture, and distinct finishes for upholstery, painted metal and display glass. The modeled workstations have monitor housings and stands, separate keyboard keys, and mice. The cutaway stages the same career exhibits in each room.

Light mode brings cool daylight across the rooms. Dark mode uses softer ambient light and warmer fixtures over working surfaces, so exhibits remain legible in camera close-ups. The lighting follows the site's existing appearance control. The reference was Meng To's [Studio Glass lighting and material walkthrough](https://github.com/MengTo/Skills/tree/main/agent-skills/3d/light-a-threejs-workspace).

All 40 stills were captured through native room, exhibit and theme controls at 1300 × 1000 and converted at the original 868 × 600 asset size. The localhost server returned matching hashes for every file. Normal-route browser checks covered the First roles room at 1440 × 900, the College room and staircase at 390 × 844, and the drafting close-up at 320 × 740. The theme toggle preserved the phone's College room and scroll offset. The browser reported no warnings or errors. Evidence is in `.local/qa/workshop-craft-177/`.

## Workshop final review — revision 178

The workshop releases its scroll listener when the renderer closes. This keeps old renderers from retaining scroll handlers across route changes and WebGL retries.

The actual localhost tour reached all nine stops at 1440 × 900 and 390 × 844. Desktop reverse scroll and Pause/Resume returned to the staircase at the same offset. At phone width the stair labels revealed from the bottom, and the native link opened the 13-subject list in Inter. Both viewport sizes covered every room exhibit, three board pages, both table pages and the software layer reveal. Native Back reopened the same board page at the same scroll position at 320px. All seven desktop camera controls kept the page offset, and keyboard zoom and reset passed at 844 × 390. Room controls measured at least 48px high across eight checked widths from 320px to 1440px.

With a temporary test-only first-start renderer failure, the live application loaded all 40 fallback images through its regular controls. Theme switching selected the appropriate image. Retry rebuilt the live scene at the same exhibit. The temporary trigger was removed and the restored route passed again with zero browser warnings or errors. Typecheck and the 222-file freeze passed. Captures and browser measurements are in `.local/qa/workshop-final-178/`.

## Reference-informed portfolio finish — revision 179

Reviewed Sylva's hero composition and Studio Glass in its daylight and sunset states. The portrait now stays visible throughout its entrance while the frame settles. The workshop's room and exhibit pins share a 24px visual size, centered in 44px controls. An exhibit takes precedence when a pointer is over both the exhibit and its room.

Two-finger touch zoom uses the same 80–200% camera limits as the buttons. A pinch pauses guided motion and keeps the selected exhibit. Single-finger page scrolling stays native. Touch users see a short zoom hint under the canvas. All 40 fallback images retain their recorded bytes.

At 1440 × 900, the portrait stayed opaque through its observed entrance states and the hero link opened the workshop. Six desktop overview pins each measured 44px, and the staircase pin opened the correct close-up. Checks at 390 × 844 covered the live tour, the workflow board, zoom/reset and the hero entry. The drafting exhibit fit at 320 × 740. Synthetic browser touch events exercised pinch zoom, the bounds, and release without activating an exhibit. Physical touch input is still unverified. The restored app recorded no browser warnings or errors. Typecheck and the 222-file freeze passed. Evidence is in `.local/qa/workshop-finish-179/`.

## Selected work preview — revision 180

Selected work leads with the existing fictional request as a visual case preview. It shows the shared record, its deadline, and three delivery stages. The featured link opens the internal-tools case study. Team coordination and Applied AI still point to their homepage sections.

Leo9 uses scroll-linked timelines to move three decorative dots between section anchors. Here, three dots settle onto labelled milestones as the example enters the viewport. A static status line is available where scroll animation is unsupported and when reduced motion or forced colors are enabled. The current step remains In progress throughout. [Leo9 Studio](https://leo9studio.com/)

Local HTTP checks verified the rendered preview, all three destinations, the current step and the compiled CSS. Typecheck and the 222-file freeze passed. Browser access was unavailable for a visual check of the motion or layout.


## Three dots journey — revision 181

Code, Systems and People are marked by three sizes of the same accent dot beside the existing perspective links. The dots follow the page's measured scroll thread and rest on the top rule of the shared request card. The card keeps its original case-study destination and its three static delivery stages.

During the live guided workshop, the thread's dots give way to three small markers that climb with the stair labels. Manual exploration, the course list and still views remain available. At the footer, Code and Systems settle at the centers of the drawn wheels. People follows the ridge approach, disappears behind the landscape, then reappears as the light on the rider. The rider sprite, landscape crop and road trace use the existing assets and coordinates.

The maintained typecheck and actual localhost HTTP checks passed. Geometry checks with modeled layout inputs covered the request dock, caption spacing and wheel-to-road ordering at 320, 390, 768, 1440 and 1920 pixels. Browser access was unavailable in the chat, so live playback, reverse scrolling and rendered mobile and desktop motion still need visual review.


## Three dots cross-check — revision 182

Each dot now crosses the overlapping page and footer strokes individually with its original spacing. The lead enters first, followed by the two wheel-hub dots. Reverse scrolling retraces the same positions. The People dot reaches zero opacity before its headlight appears on the existing rider. On browsers without the shaped timing function, dots match the line's plain linear timing.

The planned request pause, reversible staircase positions, wheel hubs, ridge fade, motion preference and listener cleanup passed supplemental checks against the shipped marker calculations. The current localhost page, linked case study, published ride assets and serving of the compiled motion code passed HTTP checks, and typecheck passed. This chat continues to have no local browser access. Rendered desktop and mobile playback remains unverified.

## Career village — revision 183

The standalone full-width Career village follows the existing Workshop and precedes Applied AI. The village represents Education, First roles, Senior roles, and Lead & Manager through four hillside houses with chapter-specific exhibits. Visitors can tap a house or use the five native radio controls to move the camera or return to the overview. The three existing perspective dots travel along the footpath and the selected house brightens as the camera settles. The existing workshop source, scene and controls retain their frozen hashes.

The original fallback still was made with the built-in ImageGen tool, then encoded as a 1536 × 1024 WebP at `public/images/career-village.webp`. The still is an illustration of the same setting. The browser builds the interactive landscape from Three.js geometry, textured roofs and walls, modeled exhibits, and lighting. The scene loads near the viewport, renders on demand and uses immediate camera changes for reduced motion. The native controls and chapter links are available over the static experience.

ImageGen prompt

> Original stylized-concept landscape still for a portfolio WebGL scene that depicts a career as a miniature Sahyadri village. Wide 3:2 composition suitable for a full-width crop. Elevated aerial-oblique perspective from the south, looking across a green terraced basalt ridge in the Western Ghats at blue hour. Four distinct modest stone and timber homes with red earth clay and slate roofs form a loose, ascending zigzag between mossy terraces, connected by winding amber gravel footpaths. Foreground left, a modest stone house with a broad drafting window and warm lamp. Farther back left a compact timber cottage, right middle a taller slate workshop, upper right a wider low courtyard house. Everything stands on genuine layered basalt and wet meadow, with distant terraced plateaux dissolving into cool blue-green mist. Warm window light at architectural scale and richer shadows under roofs, tiny wild grasses around stone edges. Sophisticated tactile architectural miniature rendering, sophisticated natural lighting with enough visibility to recognize all four homes, spare composition, restrained palette. Keep all four homes concentrated within the middle 65% of image width and middle 60% of height so mobile cropping can favor the hill. Homes have regular human-made architecture. No UI, text, signs, labels, people, brands, framing rectangle or lettering. No ocean, floating islands, oversized fantasy trees, glowing orbs, ships or watercraft. Original setting.

Typecheck and actual localhost HTTP checks passed for placement, native choices, links, stylesheet and WebP. Supplemental tests used the shipped geometry with a renderer stand-in to verify that the full roofs and porches fit at seven sampled viewport sizes, with all four camera stops, ray picking, drag rejection, reduced motion, offscreen behavior and disposal. Local browser access was unavailable. Live WebGL playback and visual layout remain unverified.


## Career village reference pass — revision 184

Hollowmere documents a cinematic camera opening, atmospheric lights and textured homes. The portfolio's Sahyadri still provides the visual direction for the full-width village. The live scene now uses a cooler dusk fill, warmer local window and porch lighting, more pronounced hillside shelves, layered plateau silhouettes, and added relief on stone and tiles. Camera transitions rise gently as they move between houses. The still's WEBP bytes and the original Workshop files retain their earlier hashes.

The actual localhost homepage returned the updated section stylesheet, the five controls and the unchanged still. Supplemental Three.js geometry and animation checks covered the overview and all four house stops across seven widths from 320 to 1920 pixels, light cues, ray picks, reduced motion, offscreen behavior and disposal. Maintained typecheck passed. Local browser access was unavailable, so the Product Design audit could not capture live browser frames or certify visual fidelity.


## Career village exhibits — revision 185

Each house has a physical doorway and lit interior with two labeled objects. Education shows a drafting sheet and study notebooks. First roles shows the original workstation and work notes. Senior roles shows two screens and a simple system sketch. Lead & manager shows the shared table and sample request board. The location, existing Workshop, and village still retain their frozen sources.

Clicking a house or choosing its chapter closes the preceding house, moves the camera to the new entrance and opens both leaves. The camera returns and the doors close on Overview. Reduced motion settles these states immediately. The accessible descriptions are available with the fallback image and keyboard controls. They use the existing career timeline and illustrative workflow.

Actual local browser checks covered desktop at 1280 × 720 and a 390 × 844 viewport override. A direct canvas click opened Senior roles. ArrowRight from the native Overview radio opened Education. Every chapter exposed its two object descriptions and the doors closed when returning to Overview. Open-room captures showed the drafting surface, workstation, screens and request board. The browser log check found zero errors or warnings in the tested session. Typecheck and local HTTP checks passed.

## Hero portrait reveal — revision 186

The right-side hero portrait starts as one sampled circle in the existing frame. Moving over an eligible circle splits it into four smaller circles. After the last split, the original cutout is fully visible. **Reveal portrait** gives direct access by keyboard or touch. The image and its alt text are in the server-rendered page, and the original image is visible when JavaScript is unavailable, reduced motion is requested, or forced colors are active.

Actual localhost checks at 1280 × 720 covered the single circle, four-way splits and full pointer completion. At a 390 × 844 browser viewport, the button worked with Enter and a click, focus advanced to the Code link, and document width matched the viewport. The intermediate mosaic and sharp portrait were inspected. No warnings or errors appeared in the tested browser session. Typecheck and server-rendered portrait checks passed. Native touch hardware and system reduced motion were not exercised.

## Full portrait mosaic — revision 187

A single sampled circle now grows into view. Sweeping through it moves four smaller circles outward from the parent over 300 ms. Seven split levels resolve the existing portrait into 16,384 sampled dots. Fast movement is traced between pointer events, including movements into or out of the canvas. The mosaic stays visible on completion. Source for the interaction and timing [Koalas to the Max](https://github.com/vogievetsky/KoalasToTheMax/blob/master/koala.js).

The keyboard shortcut appears on focus. The photo is also the fallback for reduced motion, forced colors, printing, unavailable canvas, and no JavaScript. A touch gesture begun inside the canvas subdivides dots while the mosaic is active. Page scrolling is available outside the canvas and across it after completion.

Actual localhost desktop verification covered the opening circle and all 5,461 splits. The completion state retained the 128 × 128 mosaic and released the canvas touch restriction. The browser test at 390 px verified the first sweep, keyboard shortcut, and document width. There were no browser warnings or errors. Typecheck passed. Touch behavior on a physical device was not exercised.

## Moving portrait frame — revision 188

The original corner brackets, outline, and angled backdrop are visible around the opening circle and through the reveal. The existing scroll timeline turns the outline as the hero scrolls away. Local browser checks verified visible decoration and changing frame transforms at 1280 and 390 px, and a pointer sweep split the circle with the frame in view.

## Optional portrait mosaic — revision 189

The hero shows the original photo on arrival with its scroll-driven frame. **Play with the portrait** starts the full mosaic. **Show photo** returns to the original and releases the mosaic's listeners. Each replay starts with one circle.

Actual localhost checks at 1280 px covered the opening photo, the full 5,461-split reveal, return from the finished mosaic, and a fresh replay. A 390 px viewport confirmed keyboard activation and return, a 44 px control, and no horizontal overflow. Browser warnings and errors were absent. Typecheck passed.

## Portrait play and pause icon — revision 190

One circular icon button sits 4 px from the bottom and right edges of the portrait. Play starts the mosaic. Pause brings back the original photo. The button gives assistive technology a name for each action.

Actual localhost checks confirmed icon-only rendering, 44 × 44 px button dimensions, both actions by mouse and keyboard, and no horizontal overflow at 1280 and 390 px.

## Portrait button ripple — revision 191

Each play or pause activation sends two staggered rings outward in the theme accent and gives the new glyph a small bounce. The animation only runs under the existing motion and contrast media conditions.

Local browser checks verified both effects on activation and a quiet initial state. Mouse and keyboard activation worked at 1280 and 390 px. The button remained 44 × 44 px with no document overflow, and browser logs reported no warnings or errors. Typecheck passed.

## Portrait particle transition — revision 192

Play sends eleven accent-colored beads along staggered arcs from the icon to the center. The original photo fades as the beads converge and the opening circle grows in the same canvas. Pause sends the stream back as the photo reappears. The portrait's opacity transition uses a separate layer to preserve the image's existing transform interaction. A new Play action during the return cancels the old animation cleanly.

Actual localhost browser checks at 1280 px captured both directions, verified the settled circle split on a sweep, and confirmed the photo returned. At 390 px, keyboard activation, rapid replay, return, 44 × 44 px control size, and viewport width passed. Browser logs showed no warnings or errors. Typecheck passed.

## Portrait dot color and control — revision 193

The moving dots and the opening circle use the same sampled fill. A separate canvas draws the moving dots above the icon so the stream is visible from the button center on launch and can meet it on return. The control has no border and uses an accent fill for keyboard focus.

Local browser checks confirmed both actions, the visible launch, and the borderless keyboard focus state at 1280 and 390 px. A deterministic check verified the flight endpoints and consistent color input. Typecheck passed.

## Career Village hidden — revision 194

Career Village is commented out on the homepage pending a redesign closer to the shared reference. Its component, scene, and assets are retained for rework. The localhost homepage goes directly from the Workshop to Applied AI and has no link to the hidden section. Typecheck passed.

## Wider homepage section spacing — revision 195

The main homepage sections have 24 to 48 px more space after their content. The same spacing separates the career milestones from the Workshop. The existing top padding governs the anchor landing positions.

Local browser checks measured a 44.8 px increase at 1280 px and 24 px at 390 px, with no horizontal overflow. Work, Workshop, and Contact links landed with their headings below the sticky header. The Workshop flows directly into Applied AI.

## Wrench and microchip — revision 196

The line above Engineering scope pairs the original combination wrench with a microchip. The same stroke draws the chip package, its pins, and its signal before returning to the gutter. Local browser checks at 1280 and 390 px confirmed that the artwork sits below the sticky header and fits the viewport. Typecheck passed.

## Engineering scope scroll highlights — revision 197

The accent moves from Engineering foundations through Full-stack development, Knowledge & integration, and AI-assisted engineering as the visitor scrolls. The same order reverses when scrolling back. A short first-person reflection follows the technology list and connects experience across stacks to choosing tools and verifying work with AI in the workflow.

Local browser checks at 1280 × 800 and 390 × 844 in light Blush confirmed one accent-colored title at a time in both directions, readable copy below the AI-assisted engineering row, and no horizontal overflow. The server-rendered section includes the note and the first title’s accent. Typecheck passed.

## Rising Background timeline — revision 198

The desktop timeline rises from Mechanical Engineering to Advanced Computing and then Software Engineer. Both connectors meet their markers and the accent travels uphill as the visitor scrolls. The narrow layout keeps a single vertical column in date order.

Local browser verification at 1512 × 863 confirmed a 28 px rise between consecutive milestone markers and that the scroll fill reaches the final marker. The 390 × 844 check confirmed vertical alignment, chronological order, and no horizontal overflow. Typecheck passed.

## Single footer signature — revision 199

The left footer column contains the role, employer, and location. The dotted signature above it carries the full name. Local browser checks at 1512 × 863 and 390 × 844 confirmed the identity copy fits, the signature renders, and all nine footer links are present. Typecheck passed.

## Internal tools introduction — revision 200

The homepage introduces internal tools in first person, focusing on finding where work slows down, automating repetitive steps, and giving teams one place to follow requests, deadlines, and progress. Local browser checks at 1512 × 863 and 390 × 844 confirmed that the copy fits and the fictional example remains visible. The example link opened the case study on the mobile viewport. Typecheck passed.

## Skills-first homepage — revision 201

The hero describes how I clarify requirements, weigh trade-offs, and stay hands-on through delivery. How I work leads to Approach, followed in page order by Skills and tools, the fictional workflow and applied AI examples, and the Workshop and career record. The main navigation starts with Approach. The Applied AI summary describes conversational, retrieval, and tool-calling capabilities using the existing verified stack. The Workshop scene and resume content retain their frozen sources.

Actual localhost checks at 1512 × 863 and 390 × 844 confirmed the chapter order, the measured journey line, and no horizontal overflow. The hero and Skills links landed below the sticky header at both sizes. Desktop checks reached Applied AI, changed to Act, reached Experience, and opened the fictional internal-tools case. The mobile footer link reached the relocated Workshop, and Education opened the College room. Typecheck passed.

## Shorter skills note — revision 202

The note below AI-assisted engineering now uses two short sentences to emphasize thinking through and solving the problem. Actual localhost checks confirmed it wraps to two lines at both 1512 and 390 px without horizontal overflow. Typecheck passed.

## Background timeline continuation — revision 203

The desktop line rises beyond the Software Engineer marker and fades toward the right edge. Its accent fills after reaching the final milestone. Actual localhost checks verified the scroll fill and fade at 1512 px, the rising layout at 801 px, and the vertical layout at 800 and 390 px. No horizontal overflow at the checked widths. Typecheck passed.

## Contact line reveal — revision 204

The static guide stops at the lead-in to the paper plane. The animated stroke completes the plane and then draws the Contact rail, carrying the dots toward the footer. The static reduced-motion view uses the full route.

At 1512 × 863 on localhost, the gutter beside Contact was clear while the dots entered the plane and the rail drew below the plane on further scrolling. At 390 × 844 the guide and ink endpoints matched the intended geometry and the page had no horizontal overflow. Typecheck passed.

## Footer navigation line — revision 205

The seven portfolio links sit under points along a fine horizontal line. Hover and keyboard focus highlight the destination. LinkedIn and Email sit beside the role and location on wide screens and wrap underneath on phones. Both contact links include a visible icon and label.

Actual localhost checks in dark Blush covered the single desktop row at 1512 × 863, two rows at 390 × 844, and three rows at 320 × 740. All checked links have targets at least 44 px in each dimension with no horizontal overflow. The Approach and Notebook links opened their destinations, LinkedIn received visible keyboard focus, and the contact links rendered the intended profile URL and mail address. The dotted signature and the start of the closing ride rendered. Typecheck passed.

## AI takeaway and Experience cards — revision 206

### AI takeaway

The sentence following AI-assisted engineering uses centered italic type in the theme accent. Letters appear in order as the reader scrolls and rewind on reverse scroll. Reduced motion displays the full sentence immediately. Actual localhost Chrome at 1512 × 863 and 390 × 844 confirmed the empty, partial, complete, reverse and reduced-motion states, centered alignment and no overflow.

### Experience cards

All six roles have their own surface with padded content and a transparent gap of 16 px on desktop and 12 px on phones. Localhost Chrome checks at both viewport sizes verified the six year destinations, the reverse jump from 2018 to 2023, the sticky handoff between roles, and the natural list in reduced motion. Typecheck passed.

## Site-wide Riso palette — revision 208

The Riso Drum portrait inspired the default palette. Two offset ink colors appear on display type, the portrait backdrop, section textures and footer trim. The dark palette uses violet ink and the light palette uses warm paper. The Notebook and web resume carry the same ink accents alongside their existing reading layouts. Returning visitors keep their pinned choice, and the palette picker can still rotate colors on new visits.

Actual localhost Chrome checks covered 1440 × 900 desktop and 393 and 320 px phone widths, both themes, palette choice and persistence, new-visit rotation, Notebook and article pages, Resume, the internal-tools page, non-script rendering, print and contrast preferences. The five checked text and action color pairs each measured at least 5.78:1 in both standard themes. Local screenshots are in `.local/qa/site-riso.5oa92g/`. Typecheck passed. The freeze verifier still reports the existing `package.json` difference.

## Palette-aware print effect — revision 209

The selected palette provides both inks for the halftone, headline offsets and trim. The portrait uses a palette-specific CSS color treatment, shared by its photo, mosaic and flight layers, so visitors can change colors during the reveal and continue where they were.

Localhost Chrome verified all ten palettes in light and dark mode, the picker at 393 px, changing palettes during the mosaic and returning to the photo, saved selection after reload, and the forced-color and higher-contrast fallbacks. Typecheck passed. Screenshots are in `.local/qa/palette-ink.hiMlnd/`.

## Mobile type and print finish — revision 210

Phone screens use a larger name and introduction, 14 px navigation labels and a shared 32–42 px scale for major section headings. Reduced hero spacing brings the portrait about 78 px higher at 393 px. Contact spacing is tighter, and the web résumé and Notebook give more width to reading text. Workshop changes are limited to phone headings, text and controls in CSS. The print texture stays active across all ten palettes. Mobile display type uses a finer ink offset for clearer letterforms.

Local Chromium layout checks covered 320, 375, 393, 430 and 768 px widths across the homepage sections, Notebook, an article, Résumé and internal-tools case study, with selected desktop checks at 1440 px. Touch checks verified all ten palettes in both modes, six career jumps, four workshop rooms and the résumé destination. Playwright WebKit 26.5 with iPhone 13 emulation verified three palettes, light mode persistence, workshop room and CDAC selection, and navigation to the résumé. Typecheck passed. The freeze verifier still reports the existing `package.json` difference. Screenshots are in `.local/qa/mobile-polish.jbx2ZI/`.

## Footer divider removal — revision 212

Removed the thick print divider below the dotted signature. Actual localhost Chromium checks in desktop dark Cobalt and mobile light Riso confirmed no top border or shadow on the footer wrapper and a 1 px rule through the six navigation links.

## Normal appearance — revision 213

Normal is the first choice in the palette picker and the default for visitors without a saved choice. It uses the original Sage colors, original portrait and plain type in both light and dark mode. Saved print palettes remain selected across reloads. Rotation continues to cycle through the ten print palettes.

Local Chromium checked fresh visits, palette changes, light and dark mode, persistence, portrait reveal playback and switching to Normal during playback at 1512 × 863 and 320 × 640. All ten print palettes were checked on desktop. The original portrait and Normal appearance also rendered with JavaScript disabled. Typecheck passed. The desktop capture is in `.local/qa/normal-palette.e3GAul/`.

## Footer ride divider removal — revision 214

Removed the thin line above the “Outside work” caption. Local Chrome checks at 1512 × 863 and 393 × 844 verified the divider was absent and the footer navigation rule remained visible.

## Courtyard entry and phone controls — revision 215

Explore my world opens the Workshop, which now follows the hero. The courtyard opens in the room selector. The scroll tour starts on request and can be paused and resumed. On phones, the room selector and Back lead navigation. Camera controls expand on request, and the selected exhibit has its own details panel.

Local Chrome checked the hero link, guided stops, room and exhibit selection, camera zoom and room return at 1512 × 863, 393 × 844 and 320 × 640. Browser Back restored the selected request board stage after opening the internal-tools case study. Reduced-motion checks covered the career anchor at 699, 700, 999 and 1000 px. With WebGL disabled, the CDAC exhibit showed the matching dark or light still. WebKit with iPhone 13 emulation verified the hero link, CDAC exhibit and room return with live 3D. Typecheck passed. Screenshots are in `.local/qa/courtyard-entry-215/`.

## Drafting reveals — revision 216

The hero statement and six section headings enter with a pair of cursors, a growing selection frame and a horizontal text wipe. Each reveal runs once as its heading enters view. The frame follows the portfolio accent and disappears at the end. Same-group keyboard focus or a first click completes the reveal immediately. Reduced motion, forced colors, print and JavaScript-disabled views keep the text visible.

Actual Chrome checked the seven heading states, frame and cursor alignment, Workshop entry, Notebook navigation and browser Back. Captures at 1512 × 863 and 393 × 844 use dark mode. The 320 × 640 capture uses light mode. WebKit with iPhone 13 emulation checked the heading animation and Workshop touch selection. Typecheck passed. Screenshots are in `.local/qa/drafting-reveals-216/`.

## Viewport assembly — revision 217

Selections frame individual content elements on their first viewport entry. The portrait, introductory copy, Workshop, skills groups, career entries, education and contact actions reveal in short staggered steps. Frames clear when their content leaves the viewport. Visited content stays visible on return. The sequence responds to page scrolling and allows immediate focus and activation.

Actual Chrome at 1512 × 863, 393 × 844 and 320 × 640 verified element reveals, viewport bounds, reverse scrolling and the live Workshop. Keyboard focus immediately revealed its controls, and Notebook navigation returned through browser Back. Reduced motion, forced colors and JavaScript-disabled reading stayed available. Typecheck passed. Screenshots are in `.local/qa/viewport-assembly-217/`.

## Portfolio cross-check — revision 218

The homepage reveals elements once as they enter the viewport. The reveal area now adapts to the space below the sticky header and updates when the window resizes. Chrome reproduced a hidden portrait at 320 × 155 before the correction. The same portrait and the Contact heading now settle at that size, and the Approach heading reveals after resizing to 768 × 300.

Local Chrome checked all 42 marked elements at 1512 × 863, 393 × 844 and 320 × 640. WebKit with iPhone 13 emulation exercised the same sequence at 390 × 844. All four Workshop rooms and ten objects, the scroll tour, the three request stages, browser Back, all 15 local page routes and the résumé PDF were checked. The key layouts fit across 14 widths. Reduced motion, forced colors and JavaScript-disabled reading remain available.

The development command accepts a custom host and port. The README includes the flags for the standard 127.0.0.1:3175 preview. The lockfile matched the previous revision, and typecheck and the 232-file freeze check passed. Checks used the existing localhost preview. Screenshots and coverage notes are in `.local/qa/portfolio-e2e-218/`.

## Portfolio copy trims — revision 219

The homepage now gives Internal Tools and Notebook direct links from Approach. The Skills section retains four named capability groups and 19 accompanying marks, down from 84 images, and drops the general AI reflection. The separate three-role strip is gone. The Experience section retains all six career jumps and uses the current role paragraph for one concrete example of shared requirements tracking.

The Workshop overview and selected room descriptions are shorter. Room and object names, the tour, camera controls and fictional-example disclosures remain available. Contact and the footer drop repeated explanations and identity text. The Internal Tools example, selected Notebook copy, and both résumé formats are shorter. The artwork article identifies the Internal Tools illustration as historical. All six roles and dates, both education records, and résumé selected work remain available.

Actual localhost checks passed in Chrome at 1512 × 863, 393 × 844 and 320 × 640, and in iPhone 13 WebKit emulation. The 40 current viewport reveals, six career jumps, all 15 routes and fragment targets, Workshop navigation, case-study return and PDF download passed. The PDF remained one page with two contact links. Typecheck and the 232-file freeze check passed. Evidence is in `.local/qa/copy-trims-219/`.

## Mobile reading scroll — revision 220

Ordinary vertical swipes on touch-first screens move the portfolio 40% of the finger distance and stop on release. The shared layout applies the pace to the homepage, Notebook, case study and résumé. Native touch handling covers links, controls, nested scrollers, zoomed pages, selection, and dedicated gesture surfaces such as the Workshop. Reduced motion and JavaScript-disabled reading use browser scrolling.

At 393 × 844 in local Chrome mobile emulation, a 300 px swipe settled at 347–349 px with browser momentum before the change and at 120 px after it. A 200 px swipe traveled 80 px at 320 × 640 and 844 × 390. Reverse swipes, native page pinch, the Workshop pinch, the palette scroller and browser Back passed. Desktop wheel input still traveled 84 px for a 300 px event. iPhone WebKit emulation passed a supplemental DOM-event check and a Notebook tap. Native iPhone swipe feel remains unverified on physical hardware. Typecheck and the 233-file freeze check passed. Measurements are in `.local/qa/mobile-reading-220/`.

## Reading area focus outline — revision 221

Tapping DG can focus the main content area. On the published site, iPhone WebKit emulation reproduced the browser’s blue focus outline along the navbar’s lower edge. The shared stylesheet removes the outline from the main content and the Workshop details fragment target. Both still receive focus. The navbar wave and visible keyboard focus on interactive controls are preserved.

Local WebKit at 390 × 844 verified the DG tap and visually checked the navbar in both themes. Desktop Chrome verified keyboard skip-link focus, arrival at the content area, and the next visible keyboard focus indicator on all 15 portfolio pages and the 404 page. Focus on the Workshop details target was also checked. Typecheck passed. Screenshots and focus measurements are in `.local/qa/outline-221/`.

## Slower drafting marks — revision 222

The homepage cursor and selection-frame sequence runs for 1.7 seconds per element, with up to 100 ms between consecutive reveals in the same viewport batch. The frame grows as the content appears, holds at its final size, and fades. Keyboard focus still reveals a control immediately.

Local desktop Chrome at 1512 × 863 and iPhone 13 WebKit emulation at 390 × 844 confirmed frame growth, the hold over readable text, the fade, cleanup when the target leaves the viewport and no replay on return. Keyboard navigation to the Workshop, visible focus, reduced motion and forced colors passed in Chrome. Typecheck passed. Browser evidence is in `.local/qa/draft-pacing-222/`.

## Palette rotation on refresh — revision 223

Normal is the default on a fresh tab. Each browser refresh advances one palette in picker order and wraps back to Normal. The tab keeps its current palette through links, Back and Forward. Choosing a palette applies it immediately and sets the starting point for the next refresh. The picker lists the eleven colors. Light and dark mode continue to follow the system setting or the saved mode choice.

Local desktop Chrome at 1512 × 863 verified the full palette cycle, keyboard selection and Escape, manual selection across résumé navigation and browser Back, rotation on the Notes page, light mode persistence, new-tab isolation and fallback with the legacy auto setting. iPhone 13 WebKit emulation at 390 × 844 confirmed touch selection, refresh, anchor navigation and rotation on the résumé. The no-script homepage used Normal. Typecheck passed. Evidence is in `.local/qa/palette-refresh-223/`.

## DG portfolio mark — revision 224

The earlier portfolio used a peach DG in a complete frame with a square upper-right corner. The new mark uses two open corners with the same asymmetry and upright Inter initials. A shared component draws the mark in the header and 404 page and supplies the geometry for the favicon and sharing card. The visible mark follows the site's active palette.

Actual localhost Chrome checked header clearance at eleven widths from 320 to 1512 px, the eleven dark palettes, keyboard focus, the 44 px home target, forced colors, and the home link from the Résumé and the 404 page. Notes, Internal Tools and the no-script fallback rendered the same mark. iPhone 13 WebKit emulation checked light Normal and Riso and confirmed that tapping the mark leaves only the intended waveform below the header. The generated 64 px icon and 1200 × 630 sharing card were inspected. Typecheck passed. The earlier capture is in `.local/qa/old-portfolio.QmGUTR/` and new evidence is in `.local/qa/portfolio-mark-224/`.

## Experience drafting reveals — revision 225

The Experience intro, employer details, responsibility heading and list items, six year links, LinkedIn link, and each role's year, title, date and description use individual cursor and selection-box reveals. The current-role label also gets its own frame. The role-year text is separate from the timeline marker. Both the journey's running dot and the chapter dots continue to follow scroll. Selection marks clear when a sticky card is covered.

Actual localhost desktop Chrome at 1512 × 863 and iPhone 13 WebKit emulation at 390 × 844 observed all 43 individual entrances, cleanup and no replay on return. All six year jumps worked in Chrome, and keyboard focus and the 2018 jump worked at 320 px. Reduced motion, forced colors and scripting disabled kept the section readable. Typecheck passed. Evidence is in `.local/qa/experience-drafting-225/`.

## Rounded header and DG cursor launch — revision 226

A single continuous round edge replaces the navbar wave and carries the same reading-progress accent. The lower DG corner follows a continuous curve. On a top-of-page load, two cursors travel from the mark to the name and role and join their existing selection-box reveals. Returning via the DG link keeps the page's once-per-entry behavior. Section deep links use the usual local reveals.

Local desktop Chrome and iPhone 13 WebKit emulation measured both origins and travel paths, confirmed the cursors cleared the navbar, and verified the progress accent, refresh replay and DG link. The Résumé, Notes, Internal Tools and a direct Experience link were checked. Reduced-motion, forced-colors and no-script views kept the opening static at 320 px. Typecheck passed. Evidence is in `.local/qa/rounded-header-226/`.

## Neon, Glitch and palette-specific cursors — revision 227

Neon pairs cyan drafting outlines with a blue glow. Glitch uses a pixel-stepped white and black cursor with the reference's pure red and cyan offsets. Riso uses a pink, gold and violet gradient with small trailing droplets. Cobalt, Copper, Butter, Lilac and Blush use glossy cursors in coordinating colors. The cursor artwork uses original inline geometry and local paint definitions. The thirteen palettes are available in the picker and refresh cycle. Normal remains the initial palette for fresh tabs.

Live local Chrome and iPhone WebKit verified the cursor styles during the DG launch and Neon and Glitch during later viewport reveals. The picker worked at 320 px, and refresh, résumé navigation, browser Back and independent light and dark mode passed. Six selected text and action contrast pairs across both new palettes and modes measured at least 5.72:1. Reduced-motion, forced-color and print checks suppressed the drafting overlays. Typecheck passed. Captures and measurements are in `.local/qa/cursor-palettes-227/`.

## Portfolio cross-check and navbar progress — revision 228

The WebKit check exposed a one-pixel vertical seam at the end of the navbar reading-progress accent. The rounded edge now paints progress as a color change on the same curve, with a solid divider in forced colors. Chrome and iPhone WebKit checks at the start, three intermediate positions and the end showed the accent tracking scroll. Sampling the six intermediate captures found no color change inside the navbar at the progress split.

Actual localhost checks covered all 75 configured drafting reveals, the 43 Experience reveals, all six year links, the thirteen-palette refresh cycle, the four live Workshop rooms and ten exhibits, camera and tour actions, workflow selection after browser Back, and the still fallback when WebGL was disabled. All 15 pages and the custom 404 were visited. The 11 Notebook article links, 125 internal fragment destinations, résumé PDF download and both PNG identity routes were checked. A 300 px emulated touch swipe settled at 120 px on the homepage, an article, the case study and the résumé. Reduced motion, forced colors, print and no-script checks passed. Typecheck passed. Evidence is in `.local/qa/end-to-end-227/`.

## Restored wavy navbar divider — revision 229

The full-width wave returns with its original curve and scroll-driven drift. The reading-progress accent and base stroke use a shared wave mask, keeping the accent within the divider. Reduced motion keeps the wave stationary.

Local Chrome at 1512 × 863 and iPhone 13 WebKit emulation at 390 × 844 checked the wave, accent width, DG launch, navigation, and home focus. Notes, Résumé and Internal Tools showed the same divider. Pixel sampling at six intermediate progress positions found no vertical seam. Typecheck passed. Evidence is in `.local/qa/wavy-navbar-229/`.

## Personal hero headline — revision 230

The hero reads “Engineering is how I see the world.” across three lines, with “the world.” enlarged in the active accent. The angle motif sits beside it. The supporting line explains how Danny builds software and helps teams decide what to build and how to deliver it. Explore my world leads into the courtyard, and View résumé opens the résumé. The portrait sits beside the copy on desktop and follows it on mobile.

Actual localhost Chrome checks at thirteen widths from 320 to 1920 px and iPhone 13 WebKit emulation at 390 × 844 verified the headline layout, portrait placement, wavy navbar and both hero links. Chrome checked the DG cursor launch and the 320 px no-script view. WebKit confirmed the Riso text effect. Typecheck passed. Captures and measurements are in `.local/qa/personal-hero-230/`.

## Portfolio cross-check and hero reflow — revision 231

At 320 px with a 200% root text-size setting, the previous hero clipped the angle motif and the portrait links extended past the viewport. The title and motif can now wrap as a line fills up. The three portrait links can also wrap onto another row. The normal-size headline stayed on three lines across thirteen widths from 320 to 1920 px. Chrome and iPhone WebKit at 320 px verified enlarged text without horizontal overflow.

Actual localhost desktop Chrome and iPhone 13 WebKit covered all 75 drafting reveals, all six career links after scrolling settled, the full 13-palette refresh cycle, the ten Workshop exhibits and navigation, the navbar wave and DG home link, and both hero destinations. The internal route audit visited 15 pages and the custom 404, opened 11 Notebook articles and checked 125 fragment links, the résumé PDF and both PNG identity routes. An emulated 300 px swipe moved the page 120 px on four reading surfaces. The portrait reveal, companion toggle, Workshop stills, keyboard focus, reduced motion, forced colors, print and no-script views were also checked. Typecheck and the 234-file source freeze passed. Evidence is in `.local/qa/end-to-end-230/`.

## Rounded DG elbow — revision 232

The lower-left DG stroke uses a rounded elbow with short vertical and horizontal ends. The upper-right corner remains square. The shared mark carries the shape onto the navbar, 404 page, favicon and social image.

Local iPhone 13 WebKit in light Neon verified the mobile header and home link. Desktop Chrome checked the homepage, Notes, Résumé, Internal Tools and 404. Both generated PNGs were inspected. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/rounded-logo-232/`.

## Rounded D letterform — revision 233

The lower-left corner of the D now curves to echo the G. The shared mark uses outlines from the bundled Inter SemiBold font with a custom cut on the D. The outer frame returns to the shape used before revision 232.

Chrome and iPhone 13 WebKit verified the letterform at navbar size and the home target at 44 px. Chrome also verified the DG cursor launch, keyboard focus in forced colors, and the mark on Notes, Résumé, Internal Tools and 404. The generated favicon and sharing image were inspected. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/rounded-d-233/`.

## Opening cursors from DG — revision 234

On a top-of-page load, cursors for the initially visible hero elements emerge from the lower-left stroke of the G. They pause briefly on the letter and leave 100 ms apart, then settle into the existing drafting boxes. Elements first reached by scrolling use the local drafting reveal.

Desktop Chrome and iPhone 13 WebKit emulation measured seven nearby origins and landings, with six at 320 × 568. A Neon refresh, section deep link, logo home link, reduced motion, forced colors and no-script view passed. The full scroll sweep played all 75 reveals, including 43 in Experience, on both browsers. The cold localhost recording shows a brief initial hero paint before hydration kicks off the animation. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/dg-launch-234/`.

## DG corner entrance — revision 235

The square upper-right stroke emerges from the G and the rounded lower-left stroke follows from the D. Each grows as it moves to its existing position over 540 ms. The rounded stroke leaves 65 ms after the square stroke. Favicon and sharing-image bytes match revision 233.

Actual localhost Chrome at 1512 × 863 and iPhone 13 WebKit at 390 × 844 verified that both origins fall inside their letters, the shapes travel outward and settle at navbar size, the seven hero cursors still launch, and the DG home link returns to the top without replaying the corners. Chrome also checked static corners in reduced motion, forced colors, print, no-script and 404 views. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/dg-corners-235/`.

## Open Plan DG mark — revision 236

The selected Open Plan concept supplies the connected DG silhouette, the square accent on the G, and the rounded accent on the D. The header mark follows the active palette, and its frame grows out of those two accents. The favicon, sharing card and 404 use the standalone monogram. The two PNGs pair white lettering with teal on the existing dark background.

Desktop Chrome and iPhone 13 WebKit confirmed the two accent origins, the settled wordmark and its 44 px home target. Seven hero cursors still leave the G in both browsers, with six at 320 × 568 and seven on a Neon refresh. Direct Experience links use the local reveals. Chrome checked Notes, Résumé, Internal Tools, the 404, static motion fallbacks and both PNG endpoints. The favicon was inspected at 64 px and 16 px. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/open-plan-236/`.

## DG accents on the letter strokes — revision 237

The header uses the standalone Open Plan mark. The two accents draw along their existing paths from the exact junctions on the G and D, with a 70 ms stagger. The detached frame is removed.

Local Chrome and iPhone 13 WebKit verified the start, intermediate and final accent geometry, the 44 px home target and the launch of seven hero cursors. Reduced-motion, forced-colors, print, no-script and 404 views show the complete mark. Evidence is in `.local/qa/open-plan-flush-237/`.

## Transparent DG favicon — revision 238

The 64 px favicon uses true PNG transparency and the shared Open Plan mark. Its blue and teal strokes were chosen for visibility against light and dark browser tabs.

The local homepage, Notes, Résumé, Internal Tools and 404 all referenced and served the same PNG. The outer corners and letter interiors have zero alpha. Both stroke colors cleared 3:1 against the sampled light and dark backgrounds, and both 16 px previews were inspected. The sharing PNG bytes match revision 236. Typecheck and the 234-file design freeze check passed. Evidence is in `.local/qa/transparent-favicon-238/`.

## Portrait sharing card — revision 239

The 1200 × 630 card uses the Open Plan DG mark, the full name, Engineering Manager, and the homepage line “Engineering is how I see the world.” The existing portrait sits in a navy and teal panel with a rounded lower-left corner. The local 528 px portrait layer at `assets/identity/og-portrait.png` was derived from `public/images/dnyaneshwar-cutout-v3.webp` using Lanczos resize and a palette PNG export with alpha. The route renders with the bundled Inter and the local portrait.

Chrome on the local homepage, Notes, Résumé, Internal Tools and 404 and iPhone 13 WebKit on the first three confirmed that the Open Graph and X metadata point to the same PNG and describe its text and portrait. The delivered image is 209,200 bytes. The title, role and headline fit inside the checked 16:9 crop. Full-size and 320 px and 360 px previews were inspected. Typecheck passed. Evidence is in `.local/qa/og-card-239/`.

## DG assembly and drafting launches — revision 240

The square G elbow begins six pixels up and right of its assembled position. The rounded D stroke begins six pixels down and left. After a short hold, both join the letters. Each drafting box has one arrow. It starts at the lower-left stroke of the completed G, whether the target is on the first screen, reached by scrolling or loaded through a section link.

The hero avoids an initial content flash while the site loads. A bounded CSS fallback shows the copy after 1100 ms if client scripts are late. Copy already visible at that point stays visible when the scripts finish loading. Reduced-motion, forced-colors, print and no-script views show the complete mark and hero immediately.

Chrome and iPhone 13 WebKit verified the offset, settled geometry and arrow timing. On both browsers all 75 drafting reveals launched from the logo, including the 43 Experience reveals, and the six career links worked. A direct Experience load and delayed scripts also passed. The 64 px favicon remains transparent. The 1200 × 630 sharing card pixel changes are confined to the DG mark. Typecheck passed. Evidence and the mobile browser recording are in `.local/qa/dg-docking-240/`.

## Dotted sharing-card portrait frame — revision 241

The portrait on the sharing card uses an angled teal backing with fine dots and a tilted outline with four corner marks. The approved portrait retains its colors and fades softly along its lower edge. Image comparison confirmed that all changed pixels are within the portrait area.

The local Open Graph and X metadata still resolve to the same 1200 × 630 PNG on the homepage, Notes, Résumé, Internal Tools and 404. The rendered PNG is 272,372 bytes. Actual 320 px and 360 px previews and a centered 16:9 crop were checked. Typecheck passed. Evidence is in `.local/qa/og-portrait-frame-241/`.

## Native touch scrolling — revision 242

The portfolio uses native touch scrolling and momentum on every route. This supersedes the 40% fixed travel from revision 220. On the previously deployed version, the same 240 px gesture traveled 96 px on ordinary content and 225–313 px when started on a link. The difference came from the page-wide listener, which canceled swipes selectively and replaced them with scripted movement.

Local Chrome touch input and iPhone WebKit emulation checked the homepage, Notebook index and article, Internal Tools, and résumé. Chrome finished the slow swipe at 225 px on all five routes, with native momentum on quicker flicks. WebKit confirmed the absence of canceled page swipes and blocking root touch-move listeners. Its viewport checks also passed for the 75 drafting reveals, the interactive Workshop and all six career links. Typecheck and the 234-file freeze check passed. Evidence is in `.local/qa/native-touch-242/`. Physical iPhone touch feel remains unverified.

## Separated Experience cards — revision 243

Each incoming Experience card pushes the pinned card upward while keeping the normal spacing between them. The outgoing card fades as it leaves the stack. The career anchors use the original layout positions, and the line and dots still respond to the active role. Reduced motion and short viewports display the roles as a regular list.

Local iPhone WebKit emulation at 393 × 668 maintained a 12 px gap through all five handoffs in both directions. Desktop Chrome at 1440 × 900 maintained 16 px. The six year links, the iPhone drafting reveals, reduced motion, short layout, and accessibility fallbacks were checked. Evidence is in `.local/qa/experience-separation-243/`. Physical iPhone behavior remains unverified.

## Experience card reading hold — revision 244

An active career card stays fully readable below the navbar for 40 px of native scrolling before the next card pushes it upward. The card fades along the top edge as it passes under the navbar. The 12 px mobile and 16 px desktop gaps still separate the cards during the handoff.

Local iPhone WebKit emulation and desktop Chrome checked all five transitions in both directions, their active states, and all six year links. All 75 iPhone drafting reveals passed. Reduced motion, print, no-script, and the checked short viewport kept the plain card layout. Typecheck and the 234-file freeze check passed. Evidence is in `.local/qa/experience-hold-244/`. Physical iPhone behavior remains unverified.

## One mobile Experience line — revision 245

On single-column layouts through 900 px, the journey stroke bends into the Experience timeline, runs through the centers of the six role markers, and returns to the page gutter after the last card. The moving dot follows that same path. The local career stroke and parallel gutter guide disappear for the shared stretch. No-script, forced-colors, and print retain the local timeline stroke, while reduced motion uses the static shared SVG path.

Local iPhone WebKit emulation checked the entry, the moving dot along the role centers, the exit toward Background, reverse scrolling, and the footer continuation. Chrome verified resize across 900 and 901 px and alignment at 320, 800, and 900 px. All 75 iPhone drafting reveals, six year links on phone and desktop, the Workshop, and the accessibility fallbacks passed. Evidence is in `.local/qa/mobile-career-thread-245/`. Physical iPhone behavior remains unverified.

## Career context — revision 246

The Experience introduction explains why Danny stayed at Relfor Labs. The Background introduction explains what drew him from mechanical engineering to software. Both sentences use the existing viewport reveals and paragraph typography.

Typecheck passed. Local Chrome at 1440 × 900 and 320 × 740 and iPhone WebKit emulation at 393 × 668 confirmed both lines settled at 16 px without horizontal overflow or overlap. Each check confirmed the six career roles, three Background milestones, and the Follow my career destination.

## Mobile Experience handoffs — revision 247

The active card holds its position for 104 px of native scrolling on single-column layouts before the next card pushes it up. Stacking activates when the hold applies and the tallest card fits below the header. The active marker tracks the shared timeline independently of the card fade, stays visible through the handoff, and grows as each role becomes active.

Local iPhone WebKit emulation at 393 × 530 and 393 × 668 and desktop Chrome at 1440 × 900 checked all five handoffs in both directions and the 12 px mobile and 16 px desktop gaps. The 2019 marker stayed at the same position as its card moved away, and its diameter increased from 21.6 px to 24 px at the 2018 role. All six career links and the reduced-motion, forced-colors, print, and no-script checks passed. Evidence is in `.local/qa/experience-mobile-handoff-247/`.

## Restored AI takeaway — revision 248

The original AI takeaway returns below the AI-assisted engineering row, centered in italics with the theme accent and the reversible scroll reveal from revision 206. Desktop Chrome and Chrome at 320 px checked partial reveal, full reveal, reverse scrolling, and page width. WebKit showed the complete line with reduced motion and with JavaScript disabled. Typecheck passed.

## Portfolio reading layout — revision 249

On wide screens, Approach and Background pair the existing heading with its explanation on the same grid as the education milestones. Below 960 px, each chapter follows the original single-column reading order. The desktop hero introduction has a larger reading size, and the skills heading now sits above the group labels in the type scale. Content, routes, illustrations and motion are preserved.

Local checks covered 15 content routes and the 404 in desktop Chrome and iPhone WebKit emulation. The responsive review checked 320, 540, 800, 801, 959, 960, 1024, 1440 and 1920 px, including the two-column transition. Browser checks exercised the four courtyard rooms, career links, case-study sample, notebook entry and return, résumé PDF, dark mode and all 13 palette choices. Actual screenshots and verification scripts are in `.local/qa/polish-249/`.

## Notebook reading and navigation — revision 250

The Notebook groups its eleven articles under Career & teams, Software reliability, and Portfolio craft. Topic links jump directly to each group. The road photo opens the article about the footer animation. Each article links to its neighbors in Contents order and returns to its highlighted entry in the index. Phone layouts give the article text more width, and lighter paper rules make the body easier to read.

Local Chrome at 1440 px and iPhone WebKit emulation at 390 px exercised all eleven articles, the three topic links, the road photo, and article navigation. The same links worked in Chrome at 320 px with JavaScript disabled. Index measurements covered eleven widths from 320 to 1440 px, including both sides of the 560 and 760 px breakpoints. Evidence is in `.local/qa/notebook-250/`.

## Portfolio analytics — revision 251

Umami loads after hydration on garudkar.in. Pageviews cover the portfolio and Notebook by route. The two custom events count clicks on the résumé PDF download and LinkedIn links. The click listener leaves the browser in charge of navigation and downloading. The tracker excludes query strings and fragments, including those in referrers, and respects the browser's Do Not Track signal when available.

Local Chrome verified that the normal preview sends no analytics traffic. The same running portfolio under a loopback mapping for garudkar.in loaded the real Umami script and produced four pageviews and the expected five click events. The PDF downloaded by keyboard and all four LinkedIn links reached their destination URL. The gateway requests were captured locally to keep test traffic out of the owner dashboard. The production deployment and dashboard readback are pending. Evidence is in `.local/qa/analytics-251/`.

## Footer scroll line color — revision 252

The scroll drawing uses the active theme accent from the page gutter through the footer wheels and the road. The vertical strokes share the same width and opacity at the join. The approach stroke still recedes once the rider moves, and the headlight keeps its warm glow.

Local iPhone WebKit emulation at 393 × 560 reproduced the pale footer stroke and confirmed the fix. Chrome at 1440 × 900 in dark mode and at 320 × 640 in light mode verified the matching paint and aligned join. Bike and trail progress matched during the ride, reverse scrolling restored the wheel line, and reduced motion kept the footer links available. Evidence is in `.local/qa/footer-ink-252/`.

## Single drafting arrow — revision 253

The DG logo launches one visible arrow at a time. It follows the first box as it opens, then hands off to a box still near the start of its reveal. Each box and its content keep their original timing. Fast scrolling can cut an arrow's flight short when its target leaves the viewport.

The local homepage showed a maximum of one visible arrow in Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664, with two measured DG launches in each opening and multiple boxes drawing concurrently. Chrome and WebKit checked Experience navigation and rapid scrolling. Neon at 320 × 640, a direct Glitch Experience link, reduced motion, forced colors and JavaScript-disabled reading also passed. Screenshots and sampled frame evidence are in `.local/qa/drafting-pointer-253/`.

## Navbar draws first — revision 254

The single drafting arrow leaves DG and draws a frame around the navigation links on a fresh top-of-homepage load. The links stay readable and interactive as the frame opens. The headline starts its reveal in time to receive the arrow next, with the other content continuing in parallel. A direct section link starts at that section.

Local Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664 measured the navbar and headline launches and kept the maximum visible arrow count at one. The full frame fit around the links at 320 × 640 in Neon. An early Experience tap worked during the opening. Direct Glitch Experience entry, reduced motion, forced colors and reading with JavaScript disabled also passed. Evidence is in `.local/qa/navbar-draft-254/`.

## Opening dot — revision 255

At the top of the homepage, one accent dot appears against the theme background. It travels upward and shrinks to the measured starting point of the scroll line. As it docks, the background fades away and DG assembles. The single arrow then draws the navbar and hands off to the hero. The dot flight takes up to 720 ms, and the opening screen clears if scripts arrive late. Deep links, history restores and reduced motion bypass the intro. Keyboard input, clicks and scrolling can dismiss it.

Local desktop Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664 and 320 × 640 measured the dock within one pixel of the line origin and confirmed the navbar-to-hero order and one visible arrow. Keyboard focus, scroll dismissal, direct Experience entry, reduced motion, forced colors, JavaScript disabled and the fallback with blocked bundles passed. Evidence is in `.local/qa/opening-dot-255/`.

## Opening heartbeat — revision 256

The centered dot makes two soft beats in 540 ms. The first expands more than the second, with a pause between them. The pulses start with the first paint. Once the second beat settles and the scroll line is ready, the dot lifts toward its starting point. The navbar and hero still follow in order.

Local Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664 sampled both beats and verified the handoff. At 320 × 640, the browser reported both beats in its CSS keyframes and landed the dot on the scroll line. The frame sampler missed the interval between peaks at that width. Deep links, reduced motion, forced colors, JavaScript disabled, keyboard and scroll dismissal, and the fallback with blocked bundles passed. Evidence is in `.local/qa/opening-heartbeat-256/`.

## Hero handoff without a flash — revision 257

The opening veil and the hero's static fallback share a deadline while the intro runs. The hero waits for the drafting sequence as the dot lands and the veil fades. On a slow load, content shown by the fallback remains visible after hydration.

Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 each captured seven premature frames before the correction and zero afterward. The heading stayed visible through hydration with delayed scripts after the fallback fired. Evidence is in `.local/qa/opening-handoff-257/`.

## Portrait footer row removal — revision 258

The portrait ends at its artwork. The Code, Systems, and People links, their underline, dots, and arrows are removed from the homepage. Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 checked the light Butter palette, the portrait reveal button, and navigation to Approach. Evidence is in `.local/qa/portrait-row-258/`.

## Homepage text drafting — revision 259

The homepage employer and location line waits for its own drafting box. The remaining section labels, Workshop captions and controls, Approach links, skills takeaway, education fields, contact location, signature and footer now use the same reveal. Controls that appear when the Workshop loads can enter the drafting sequence at that point. The scroll line and its moving dot retain their own behavior.

Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 recorded the Pune line first becoming visible inside its box. Both browsers exercised 36 new or changed drafting targets, including the Workshop route bar after selecting Education. The sequence kept one visible arrow, and reduced-motion and JavaScript-disabled views stayed readable. Evidence is in `.local/qa/text-drafting-259/`.

## Opening dot landing ripple — revision 260

The opening uses two centered pulses over 820 ms. The dot then shrinks as it travels to the beginning of the scroll line. One thin ring expands and fades at the landing point while DG assembles. The drafting sequence follows from that same handoff.

Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 and 320 × 640 measured the ring within one pixel of the scroll line origin. The hero stayed hidden during the backdrop fade, and the drafting sequence used one arrow. Reduced motion, forced colors, direct section links, JavaScript disabled, keyboard and scroll dismissal, and the fallback with blocked bundles passed. Screenshots and sampled frames are in `.local/qa/opening-ripple-260/`.

## Opening dot center ripple — revision 261

After the two 820 ms opening pulses, one ring starts just outside the dot as it leaves the viewport center. The ring stays centered while expanding and fading. The dot travels independently to the start of the scroll line and lands without a second ripple.

Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 and 320 × 640 measured the flight and ripple starting on the same frame. The ring stayed centered within one pixel, reached nearly its full diameter, and faded during the flight. The single-arrow sequence, clean hero handoff, motion and contrast preferences, direct links and slow-script fallback passed. Evidence is in `.local/qa/opening-center-ripple-261/`.

## Full-screen opening pulse — revision 262

The departure effect is a soft, filled wash of the active accent color. It starts at the center with the dot's flight, fills the viewport through all four corners and fades into the opening backdrop. The dot settles onto the scroll line before the drafting reveal.

Local Chrome at 1440 × 900 and iPhone WebKit at 390 × 664 and 320 × 640 measured full coverage during the running animation. Peak-frame screenshots confirmed that the wave colors all four corners in desktop dark and phone light themes. No hero flash appeared. The single-arrow handoff, section entry, reduced motion, forced colors, keyboard and scroll dismissal, and slow-script fallback passed. Evidence is in `.local/qa/opening-screen-pulse-262/`.

## Traveling opening pulse — revision 263

As the dot lifts, one soft wave expands from the center. Its strongest color passes through the middle, reaches all four edges, then crosses the corners. The area behind the wave softens as it travels. The two opening beats and the handoff from the scroll-line origin to the single drafting arrow retain their timing.

On the local homepage, desktop Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664 showed the strongest color change moving from the inner viewport to the edges and then the corners. At the corner frame, the accent change there was more than twice the change near the center on both viewports. The uninterrupted sequence passed on both sizes and on 320 × 640 WebKit, including the hero handoff and reduced-motion bypass. Captured frames and measurements are in `.local/qa/opening-traveling-pulse-263/`.

## Circular opening ripples — revision 264

Three soft ripples expand from the center as the dot lifts. The smaller inner wave carries the strongest accent, and each wider wave is softer. All three stay round on wide and tall screens. The leading wave crosses the viewport corners before the veil fades and the drafting sequence starts.

Local Chrome at 1440 × 900 and iPhone WebKit emulation at 390 × 664 rendered three distinct peaks. Pixel measurements agreed within two levels across the four cardinal directions at equal radii and showed the leading wave reaching all four corners. The uninterrupted opening passed at both sizes and at 320 × 640 in WebKit. It docked the dot before the drafting handoff, kept one drafting arrow, and passed direct links, reduced motion, forced colors, keyboard and scroll dismissal, and blocked-script fallback. Frames and measurements are retained in `.local/qa/opening-circular-ripples-264/` for review.

## Softer opening ripples — revision 265

The three opening ripples use 60% of their previous accent strength. Matched frames from the local homepage at 1440 × 900 in dark Chrome and 390 × 664 in light WebKit show that all three crests are distinct and that the outer wave is still visible in each corner. Frames and pixel measurements are retained in `.local/qa/opening-faint-ripples-265/` for review.

## Clearer opening dot — revision 266

The three ripples use broader, lower-contrast crests so the dot stands out as it travels to the scroll line. Matched frames show that the waves remain distinct and the outer wave still reaches the corners. The dot's measured contrast against the ripple background was at least 7.8:1 in desktop dark Chrome at 1440 × 900 and 5.5:1 in light WebKit at 390 × 664 across four sampled phases through settling. Frames and measurements are retained in `.local/qa/opening-soft-ripples-266/` for review.

## Opening droplet — revision 267

A tapered droplet falls from the top edge, stretches toward the center and compresses on impact. The three soft ripples start at contact. The same dot rounds out and lifts toward the scroll line while the ripples expand, then settles at the line origin before the backdrop fades and the drafting sequence starts. The droplet, ripples and backdrop run on the same timeline.

Uninterrupted local runs in desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 and 320 × 640 verified impact timing, the single dot, round ripples reaching the corners, and the navbar-to-hero drafting order. Reduced motion, forced colors, direct links, keyboard and scroll dismissal, JavaScript disabled, and the bounded fallback with blocked bundles passed. Captured frames and motion measurements are retained in `.local/qa/opening-droplet-267/` for review.

## Droplet lighting and contact — revision 268

The falling droplet accelerates into contact and recovers from the squash into its lift. An upper-left highlight, shaded underside and short contact shadow give it depth. The three faint circular waves share the lighting direction. The shadow fades during the lift and the surface highlight gives way to the scroll line's accent before docking.

Local desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 and 320 × 640 verified the shared motion clock, center impact, faint ripples reaching the corners, and the single-arrow reveal after docking. In matched dark and light frames, the settling dot matched the scroll line color within one RGB channel level. Direct links, reduced motion, forced colors, blocked scripts, and keyboard and scroll dismissal passed. Frames and measurements are retained in `.local/qa/opening-water-light-268/` for review.

## Upper-right light and cast shadow — revision 269

The backdrop, drop highlight, and three faint ripple crests share an upper-right light direction. The shadow keyframes project rays from a virtual light through the droplet onto the backdrop. Estimated height sets the shadow displacement, magnification, and softness. The shadow closes in at impact, spreads during lift, and returns toward the dot as it settles into the scroll line.

Local desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 showed the shadow falling down and left, closing to zero displacement at impact, then separating on lift. Captured pixels confirm a cast shadow in both themes. Uninterrupted runs at both sizes and at 320 × 640 verified impact timing, corner-reaching ripples, and the single-arrow handoff. Reduced motion, forced colors, direct links, keyboard and scroll dismissal, and the blocked-script fallback passed. Frames and measurements are retained in `.local/qa/opening-projected-shadow-269/` for review.

## Pointed droplet and round docking dot — revision 270

A narrow tail and rounded lower body define the falling silhouette. The pointed outline lasts until the lower edge makes contact at the viewport center. The outline rounds during the impact squash, then lifts as an even circle. The upper-right highlight sits on the wider part of the drop and the cast shadow follows the same motion phases.

Local desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 captured the pointed silhouette at contact and an even circle before lift. Rendered rows through the lower body were over three times the width of the tail. Uninterrupted runs at those sizes and at 320 × 640 verified the shape change, ripple and shadow timing, docking, and single-arrow handoff. Frames and measurements are retained in `.local/qa/opening-drop-outline-270/` for review.

## Outward ripple propagation — revision 271

One crest starts at contact and two weaker crests follow in succession. Each moves outward at the same radial speed. The opacity approximates cylindrical spreading with additional distance-based damping. Soft masks keep the crests circular and the upper-right light direction follows the same cue as the droplet and cast shadow.

Desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 captured the pointed drop, impact squash, and round lift with the shadow following on the same timeline. Pixel samples through the three crests and their gaps confirmed that the waves are distinct, and the leading wave reached all four corners before docking. Uninterrupted runs at those sizes and at 320 × 640 verified the one-dot handoff and single drawing arrow. Reduced motion, forced colors, direct links, keyboard and scroll dismissal, and the blocked-script fallback passed. Captures and measurements are retained in `.local/qa/opening-wave-propagation-271/` for review.

## Opening palette shuffle — revision 272

A fresh tab draws from Riso, Neon, and Glitch. Refreshes shuffle through the three without back-to-back repeats. The opening droplet and the page use the same palette. The existing picker retains all thirteen choices, and links reuse the current tab color. Riso is the static fallback.

Desktop Chrome in dark mode and iPhone-sized WebKit in light mode each played two complete shuffle rounds. The opening droplet used one palette throughout each run and matched the page after the reveal. Choosing Normal held across the résumé link and Back, and the next refresh resumed the shuffle. The no-script homepage rendered in Riso. Evidence is retained in `.local/qa/opening-palette-shuffle-272/` for review.

## Splash and scroll line handoff — revision 273

The impact throws a narrow column of water up from the center. The drop rounds into a bead at the top of the column and separates vertically before curving toward the scroll line. The column collapses into the ripple center. At docking, the bead stays opaque as the backdrop fades, with the same position, size, and rim as the scroll line's marker.

Desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 and 320 × 640 confirmed the bead emerging from the column and separating before traveling. In all three, the scroll marker occupied the same point after the reveal, then moved as the accent line drew on scroll. The three ripples, projected shadow, single drafting arrow, and accessibility fallbacks passed. Frames and measurements are retained in `.local/qa/opening-rebound-273/` for review.

## First-visit and returning palettes — revision 274

First visits draw from Riso, Neon, and Glitch. The active palette is saved in browser local storage after the opening finishes or the page settles without an opening. Later visits and refreshes shuffle the other ten palettes without back-to-back repeats. Links and history keep the current tab color. Light and dark mode and all thirteen manual palette choices remain independent.

Desktop Chrome and iPhone-sized WebKit verified that the first palette was absent from local storage while the dot was moving and was present after landing. New tabs in the same browser drew from the returning pool, and each browser completed a ten-palette cycle and rollover. Manual palette selection held through the résumé link and Back. Direct résumé entry and refresh also worked with reduced motion. Browser results are retained in `.local/qa/opening-first-visit-palette-274/` for review.

## Experience card and dot handoffs — revision 275

The growing Experience marker stays on the rail while the pinned card moves away on desktop and mobile. The line ends at its center and the incoming marker merges into it at the next pin. The departing card fades before a fragment of its copy is left at the navbar. The 40 px desktop and 104 px mobile reading holds and the 16 px and 12 px gaps remain part of the handoff.

Desktop Chrome at 1512 × 863 reproduced the missing active dot and clipped outgoing role in Riso, then verified the visible rail marker at the same scroll offset. Desktop Chrome and iPhone-sized WebKit at 393 × 668 and 393 × 530 each checked 70 scroll positions, five merge animations and all six year links. Reduced motion, forced colors and no-script modes kept the regular list. Evidence is retained in `.local/qa/experience-desktop-handoff-275/`.

## Shared opening and signature ripple — revision 276

The opening ripple uses the signed wave curve from the footer name canvas. The drop's impact sends one traveling disturbance across the backdrop, with soft trailing crests. The opening canvas draws from the droplet's animation clock and scales the wave to the viewport. The same curve drives the footer's ambient dot displacement with its existing settings.

Desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 verified the clear canvas before impact, distinct fading crests, corner coverage, and the visible bead through the scroll-line handoff. The footer name canvas still moved on its ambient cycle. In the uninterrupted timing pass, sampled ripple frames were at most 18 ms apart. Longer local development startup gaps occurred before impact. Captures and timing samples are retained in `.local/qa/opening-footer-wave-276/` for review.

## All palettes on return — revision 277

A first visit still draws from Riso, Neon, and Glitch. Returning visits and refreshes shuffle all thirteen palettes, including the first-visit trio. The returning shuffle uses its own stored queue, so it starts with a full pool and can avoid repeating the first visit's color.

Local desktop Chrome and iPhone-sized WebKit each verified the first-visit pool, palette storage after landing, a complete thirteen-palette returning cycle and rollover, and manual selection across the résumé link and Back. Evidence is retained in `.local/qa/returning-palette-shuffle-277/` for review.

## Dot, monogram, and drafting arrow — revision 278

The opening dot docks on the scroll line before the DG accents appear. The rounded D stroke enters first, then the square G corner follows 140 ms later. Each moves diagonally about eight CSS pixels per axis at header size and takes one second to join its original stroke. The backdrop fade keeps the accents hidden until the assembly starts. Drafting uses the actual CSS animation timings and leaves a 60 ms pause after the last stroke joins before launching the arrow from the G.

Local Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 and 320 × 640 verified the order, the visible scroll dot, both joins, and the arrow starting on the G. The first visible arrow frame landed 83–84 ms after the final join, with at most one visible arrow at a time. Live timing results and frames sampled separately from the same page are in `.local/qa/logo-assembly-278/`.

## Pause on the rebound bead — revision 279

The fall and impact keep their original nominal timing. The bead pauses over the impact point for about 230 ms as the water column recedes and the ripple spreads. It then glides for about 735 ms, shrinking continuously and easing into the scroll line. The circular rim comes in during the backdrop fade at the dock. The ripple uses elapsed time and finishes painting when its last crest clears the viewport. The scroll dot, DG assembly and drafting arrow resume in order after docking.

Local Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 and 320 × 640 verified the pause, continuous travel, docking, and DG-to-arrow handoff. A tap on Experience during the pause interrupted the animation and opened the section. Reduced motion, direct Experience entry and JavaScript-disabled reading passed. Timing measurements and separate frames sampled from the actual page are in `.local/qa/opening-bead-pause-279/`.

## Opening timing on slower startup — revision 280

The drop previously shared its playback deadline with page startup. When the route took too long to measure, the remaining time fell below the minimum and the drop was skipped. The prepared opening now has up to 1.4 seconds to find its target, then plays the full 1.84-second sequence on its own clock. The waiting backdrop releases if the route never becomes ready in time. Reduced motion, direct section links, restored scroll and early interactions keep their existing bypass or interrupt behavior.

Local Chrome and iPhone-sized WebKit at 1440 × 900, 390 × 664 and 320 × 640 verified the rebound pause, glide, dock and arrow launch. The visible scroll dot replaced the opening dot within one sampled frame at the same position. Chrome at 6× CPU slowdown and with development JavaScript delayed 950 ms reproduced the missing drop before the change and played the full sequence afterward. Supporting measurements and stills are in `.local/qa/opening-startup-280/`.

## Scroll-line dot size — revision 281

The lead dot on the page and footer routes has a 3.8 px radius, up from 3.3 px. The opening bead settles into the same 8.6 px outer diameter, including the existing rim. The falling droplet and the workshop dots retain their previous sizes.

Local desktop Chrome and iPhone-sized WebKit evidence is retained in `.local/qa/scroll-dot-size-281/`.

## Drafting arrow at the DG join — revision 282

The arrow tip now starts at the overlap between the D and G strokes. The SVG supplies the point directly. Drafting frames and their launch points use viewport coordinates so scrolling cannot carry the arrow's starting point away from the sticky logo. During its initial hold the tip also stays in place as the selection grows.

The local checks in `.local/qa/dg-join-arrow-282/` measure the painted tip during the launch hold on desktop Chrome, iPhone-sized WebKit, rapid scrolling and direct section entry. The checks also cover the full navbar frame, one visible cursor at a time, and the static reading fallbacks.

## Courtyard control spacing and résumé labels — revision 283

The Workshop overview keeps the 44 px Lead & manager and Future goals controls separated by 4 px when their projected positions converge. The starting position stays tied to the scene, and the offset only applies in the overview. The canvas, room markers, object markers and scene return button share one drafting reveal. Header, Contact and footer use the same résumé spelling as the hero.

The local portfolio was reviewed at 1280 × 720, 390 × 720 and 320 × 640. Both pins passed center hit testing at all three sizes. Lead & manager and Future goals opened their own destinations on the two phone widths. Camera rotation, zoom and reset were exercised, and reload showed that the scene and pins had the same opacity container before their reveal. Evidence and the rest of the site review are in `.local/qa/detail-audit-282/report.md`.

## Homepage refresh starts at the top — revision 284

A full reload of the homepage starts at scroll position zero. The opening script temporarily prevents the browser from restoring the old scroll position, clears any section fragment from the reloaded history entry, and preserves the query string. The drop can then play from the hero. Native scroll restoration returns after the reload, or before leaving if the page is closed early. Direct section entries and ordinary Back still use native navigation. With Reduced Motion enabled, the page starts at the top on reload and shows the hero immediately.

Local desktop Chrome and iPhone-sized WebKit tested reload after scrolling and after navigating to Experience, direct Contact entry, and Back from the résumé after reload. Evidence is in `.local/qa/homepage-reload-284/`.

## Footer tap motion for the opening — revision 285

The homepage drop uses the footer name canvas’s tap impulse and spring recovery. At impact a broad, circular disturbance travels over the opening surface. Soft shading follows the bend in the surface, and each area settles as the pulse passes. The wave reaches the corners and fades while the bead travels toward the scroll line. The fall, rebound pause, glide, DG assembly, and drafting arrow retain their sequence.

On local Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664, the pulse reached the corners about 0.6 seconds after impact and faded before docking. The sampled dot handoff was within one frame at the same position and diameter, and the arrow began at the DG join. Trusted taps on the footer still produced the same outward sequence and settled in about 0.88 seconds. Homepage reload and reduced-motion checks also passed. Frames and timing traces are retained in `.local/qa/opening-tap-pulse-285/` for review.

## Glitch opening — revision 286

The opening uses a dedicated Glitch treatment in light and dark modes. The falling drop, the splash, and the moving dot use cyan or teal ink, a restrained red offset, and scanlines. Monospaced characters remain on the dot through its glide and tint the existing traveling ripple. The active site colors take over as the dot docks and the backdrop fades. The motion timing and palette selection follow the existing rules.

Local Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664 verified the fall, rebound, glide, and dock. The ripple still reached the corners about 0.6 seconds after impact. Dark Lilac and light Butter retained their palette through the handoff, and Reduced Motion skipped the opening. Frames and measurements are retained in `.local/qa/opening-glitch-286/`.

## Glitch opening refinement — revision 287

Softened the scanline contrast and the stage lighting. Staggered the ripple’s characters to remove the repeated vertical bands. The drop keeps its cyan and red separation and a top-right highlight. The shadow follows the same light direction with a neutral core. The ASCII layer clears while the dot is docked so the site accent is already visible before the scroll marker takes over.

Checked the actual local opening on desktop Chrome at 1440 × 900 and iPhone-sized WebKit at 390 × 664. The rebound splash and canvas center aligned, the shadow tracked below and left of the falling drop, and the dot joined the scroll line at the same position and diameter within one sampled frame. The ripple reached both opposite corners and cleared before docking. Light and dark palette handoffs and Reduced Motion passed. The captures and measurements are in `.local/qa/opening-glitch-287/`.

## Touch feedback — revision 288

On touch devices that expose the Web Vibration API, the color palette menu offers **Replay opening**. A 24 ms pulse is requested when the droplet makes contact and the ripple begins. The browser requires a gesture first. A short 12 ms pulse confirms a deliberate tap on the footer signature or a change of Workshop room, exhibit, board stage, or table page. The haptics follow the browser’s activation and visibility rules and respect Reduced Motion.

Local touch-emulated Chrome accepted the 24 ms vibration request on the first impact frame at about 483 ms. Trusted taps also confirmed the Workshop room, exhibit, workflow controls, 3D board, table controls, and footer. Initial load before interaction, cancellation before impact, and repeated room selection stayed quiet. Desktop Chrome, iPhone-sized WebKit, and Reduced Motion kept their existing interactions. Replay from a section and Back, the original reload behavior, and reduced-motion reload all passed. These checks exercise browser calls. Physical vibration remains unverified. Evidence is in `.local/qa/touch-haptics-288/`.

## Continuous site backdrop — revision 289

The opening and settled site share the same viewport-sized scanline background in light and dark. It is visible through the homepage chapters, signature, footer, Notebook and article gutters, internal tools case, résumé surround, and fallback routes. The sticky header uses the same paper and scanlines. The footer landscape now fades directly into that canvas. Palette accents and dedicated reading surfaces keep their own colors.

Desktop Chrome and iPhone-sized WebKit confirmed the opening and body use identical background layers and dimensions. Checked the homepage and its separate routes in both modes, plus Reduced Motion, print, and forced colors. A light Notebook header flash was removed by letting the new header paper follow the theme immediately. Across all 26 palette and mode combinations, measured body, muted, and accent tokens exceed 4.5:1 against the new backdrop. Screenshots and measurements are in `.local/qa/site-backdrop-289/`.

## Wireframe opening and chapter reveals — revision 290

The homepage replaces the cursor and selection-frame sequence with one drawing registered to the actual page. The docked droplet traces the first hero rule from the journey dot. A brief pulse follows the existing header wave, and lines trace the live text metrics and the portrait silhouette before the hero resolves in place. The wireframe is decorative and exists only for the handoff. Workshop, Approach, Skills, Experience, Background, Contact, and the footer use the same brief drawing treatment on entry. The timeline and controls retain their reading positions.

The opening also runs from the existing Replay control on supported touch browsers. A reload of a real section fragment keeps that destination, while a plain homepage reload still starts at the top. Scrolling away, changing the viewport, or interacting settles the intro immediately. Reduced motion, forced colors, and no JavaScript show the finished content directly.

Local Chrome and iPhone-sized WebKit checks cover the opening order, the in-place text and portrait handoff, section entries, Workshop room selection, direct role reloads, and career links. Captures and route checks are in `.local/qa/wireframe-290/`. These are local browser checks.

A follow-up WebKit reload check reproduced a jump to the top after the browser had already found the role. The homepage now pauses saved scroll-position restoration for the reload so the native fragment can place the section. It restores the previous browser mode after the page is shown. Ten consecutive iPhone-sized WebKit reloads kept the 2021 role in view.

## Row-by-row scroll wireframes — revision 291

Restore the scroll reveal for every row previously marked for drafting, including labels, headings, copy, controls, portfolio links, and individual career details. The original viewport trigger, 85 ms stagger, and 1.7 s reveal track return. A wireframe draws in the row's own slot before its content wipes or fades in. Workshop media uses sparse guides aligned to its actual viewport. The homepage opening still uses its synchronized hero drawing.

The temporary drawing follows its row through ordinary scrolling and sticky positioning. Rows are unobserved as their reveal begins because the opening text mask can temporarily reduce their observed intersection to zero. Geometry and covered-career state clear the drawing when the row leaves view. Focus, direct-entry and reduced-motion safeguards remain available.

## Structural wireframe geometry — revision 292

The scroll and hero reveals now trace interface geometry. Headings use the actual outlined letterforms. Short copy uses word-length marks inside the layout. Buttons and links use their measured boundaries and icons, career cards have their rounded perimeter and a second edge, and the Workshop uses a measured viewport with grid guides. The opening portrait uses a grid clipped to its silhouette. These are temporary decorative SVG layers aligned to the page and removed as the content resolves. The scroll trigger, stagger and reveal duration from revision 291 carry forward.

Reference reviewed from the [Analog Chat Panel demo](https://github.com/willdphan/willphan-skills/blob/main/media/analog-chat-panel.mp4). Local Chrome and iPhone-sized WebKit review captures and timing checks are in `.local/qa/wireframe-structure-292/`.

## Wireframe hold before content — revision 293

The opening holds the assembled wireframe for about 135 ms before the first live text fades in. The title, description and portrait fill in during the same opening sequence, which now runs for 1.22 seconds after docking. On scroll, each row begins revealing its content 450 ms after its own drawing starts. This leaves a brief hold after the drawing finishes, with the 85 ms row stagger and 1.7 second row track retained.

## AI and work notebook notes — revision 294

The Notebook groups four new articles under **AI & work**. They cover industry adoption, software development, team management, and how delivery improvements can contribute to growth. Each route uses the existing article template with author credit, linked primary research, and previous and next navigation. The examples are illustrative.

The research cross-check uses the revised Census paper, the published teamwork paper’s analysis population, both METR experiment write-ups, and the published support study. The two journal articles link directly to full-text copies from their authors.

Local Chrome at 1440px, iPhone-sized WebKit at 390px, and Chrome at 320px with JavaScript disabled verified the contents jump, all four articles, citation destinations, and return links. Desktop and phone checks also exercised previous and next navigation.

## Retry sketch — revision 295

The open creative brief is scoped to an interactive example in the local draft of “When writing code gets faster” and a native link on the Notebook contents page. At `/notes/how-ai-changed-software-development#retry`, a lost reply leaves job #42 running. Readers can compare starting a second job with recovering the first by its request ID. The paper machine is an illustration of a server that enforces this rule. No actual export, data collection or employer claim is involved.

The server-rendered sketch uses native radio controls, CSS and inline SVG. The dot follows the two drawn paths only after a choice. Switching choices replays both legs. Reduced motion and forced colors show immediate outcomes. Print includes both explanations. The homepage, professional facts and the other articles are preserved.

Local checks on December 12 covered the contents link, both choices, rapid changes, reset, layout stability and Back in Chrome at 1280px, iPhone-sized WebKit at 390px and Chrome at 320px with JavaScript disabled and reduced motion. Desktop checks included keyboard selection, forced colors and print output text. Frame sampling verified both trips on desktop and WebKit. The recording and phone captures in `.local/qa/retry-295/` are for design review until accepted or superseded. Hosted and physical-device review remain separate.

## Notebook text sizing — revision 296

At 320px with the root font size doubled, the contents page measured 329px across and the photo caption spilled past the paper. The four topic links now use two columns or a single column when necessary. The photo can grow with the caption. The index and all four AI articles fit at 320, 390 and 768px in the enlarged-text Chrome check. The full path from the topic to the article, both choices, Reset, Notebook contents and the direct sketch link passed locally in Chrome at 1280px, WebKit at 390px and Chrome at 320px with JavaScript off.

## Anatomy of a click — revision 297

The role timeline already covers the career history. The new homepage drawing at #workshop connects mechanical drafting to six decisions behind a fictional Sales request. The original VerticalAtelier and its scene remain in source and are no longer mounted. A signal pulse replaces the stair drawing. The key opens from a wireframe, supports direct selection and buttons, then assembles for a local simulation of the lost reply and retry for job #42. No real export, model request or customer data is involved. The sample request and Notebook retry sketch remain independent links.

Verified on the actual standalone portfolio at http://127.0.0.1:3175/ via Explore my world and /#workshop. Desktop Chrome 1440×900 and touch WebKit 390×664 covered key and layer selection, timeout, retry and reset. Chromium at 320×568, 768×1024, 870×660 and 1280×800 covered reduced motion, all six choices and wraparound with touch or keyboard. Checked the sample request and the reused-ID path in the linked note. At 390px with JavaScript off the heading and five additional native disclosures were present. The short-screen pass corrected the offscreen explanation and the clipped top layer. Desktop motion capture at 1376×864 and selected stills are in .local/qa/click-297/ for design review until accepted or superseded. Local browser evidence only. No hosted or physical-device verification.

## Four homepage concepts — revision 298

Review arrangement requested December 12. The existing #workshop key stays first. #one-line uses the page dot to draw a serpentine path through six sketches, with an illustrative hand-drawn monogram and a working chart toggle. #glasses lets visitors inspect the same illustrative report from four perspectives. #desk loads the local Three.js model near the viewport with on-demand rendering, seven selectable objects and a whole-desk view. Text and object buttons stay available without WebGL. No decision about which sections to keep permanently has been made.

Checked the actual standalone homepage at http://127.0.0.1:3175/ with Chrome 1440×900 and WebKit 390×664 through the hero, retry, chart, moving lenses and perspectives, camera selections, reset and Experience navigation. Chromium at 320×568, 768×1024 and 1280×800 checked reduced motion, keyboard, width and direct picking for all seven objects. The caliper now has a selection area between its jaws, retested in mobile WebKit as well. Chromium without JavaScript at 390px exposed the seven desk stories and four perspective descriptions. Local comparison video at 1376×944 and selected stills in .local/qa/four-298/ remain for review until the selection is accepted or superseded. No hosted or physical-device verification.

## Export and drawing pair — revision 299

The owner narrowed the comparison to #workshop and #one-line. The glasses and desk sections and their dedicated source are removed. The keycap starts a local example, retries with the original ID and resets. Equivalent buttons also allow a new ID and switching outcomes. Job #42 produces one report, while a new ID starts #43 and produces a second copy. These are illustrative results with no file transfer. Layer selection survives reset. Six numbered sketches now tell a first-person story. The page dot triggers the details at measured stroke entrances, including when the grid changes direction. Ordinary scrolling and the accessible chart toggle remain available.

Local standalone homepage at http://127.0.0.1:3175/ with no account or backend. Chrome 1440×900 light and touch WebKit 390×664 dark covered Explore my world, pressing the cap, both results, reset, Team selection, chart, six scroll milestones, reverse to zero and navigation to Experience. Chromium 320×568, 768×1024, 870×700 and 1280×700 covered reduced motion, keyboard layer selection and wrap, retry choices, reset and chart. Verified the sample request and retry note destinations. Chromium 390×800 without scripts exposed the five additional disclosures and all six captions. The 1376×944 recording and selected stills in .local/qa/pair-299/ are for comparison until accepted or superseded. No hosted or physical-device verification or final selection implied.

## Drawing selection — revision 300

The owner selected the six-sketch drawing. The hero now leads straight to #one-line, followed by Approach. The Export demo, its dedicated code and its keypress stroke are removed. The footer and the mechanical engineering note point to the drawing. The design note describes the selected artwork. Old #workshop bookmarks resolve to its header. The separate Notebook retry example remains available.

Standalone localhost at http://127.0.0.1:3175/ with no account or backend. Desktop Chrome 1440×900 light and touch WebKit 390×664 dark covered hero navigation, six scroll milestones, chart toggle, Experience and footer return with chart state retained. Chromium reduced motion at 320×568, 768×800 and 1280×800 covered old bookmarks, the Notebook return link and keyboard chart activation. Local screenshots in .local/qa/journey-300/ are retained until review or replacement. No hosted or hardware test.

## Mobile Background line — revision 301

On phones Background drew an independent connector at 32.5px alongside the 12px page line. Through 800px the section now uses the page line alone. Its three markers share the gutter. JourneyThread measures their centres on reflow and marks each step when the pen passes in either direction. PageMotion retains the fallback where the pen is inactive and the separate desktop path from 801px.

On the actual standalone homepage at http://127.0.0.1:3175/#about, touch WebKit at 390×664 showed all three markers at x=12px with no second connector. The reached count went from 0 to 3 and back to 0. Checked navigation from Experience through About and Contact, then Follow my career to #role-2018, on WebKit and Chrome 1440×900. Chromium at widths 320, 390, 540, 700, 768, 800 and 801 covered gutter alignment and desktop handoff. Also checked keyboard activation, reduced motion changes and JavaScript disabled at 390px. Local preview only. No physical iPhone or hosted check for this revision.

## Water to ink — revision 302

The 1840 ms opening keeps the existing impact time and journey origin. The spring now includes the cavity pulling back and the weaker wave from the falling jet. The highlighted ASCII bead rebounds, takes the active accent color and follows a curve into the first rule. WebKit could put the dot one frame ahead of its trail. Both now use one paint callback. The trail clears on arrival or interruption. The existing appearance script runs in the document head so a light visit no longer paints a dark opening first.

Local homepage checks at http://127.0.0.1:3175/ used WebKit 390×760 and 812×375 and Chromium 1280×800 and 360×700. Final dot centres were within 0.01 CSS px of the real origin. Checked the wireframe handoff, first theme frames, theme persistence after switching, touch replay, interruption by touch and scroll, reduced motion and direct About entry. No physical phone or hosted verification.

## Scroll line endpoint — revision 303

On mobile WebKit the calculated dash endpoint matched the scroll marker within 0.1 CSS px while rendered pixels extended about 18 px beyond its centre in Background. Cap the colored stroke at the pen on descending runs after the diagram. Leave the guide, six sketches, looping chapter drawings and footer handoff intact. Check rendered pixels in both directions as well as the SVG coordinates.

The local homepage at http://127.0.0.1:3175/ passed 47 pixel samples in WebKit at 390×664, 393×710 and 1440×900 and Chromium at 393×710. The last colored pixel lay within the marker. WebKit 393×710 and Chromium 1440×900 confirmed the opening-to-wireframe transition, six successive sketch states, footer marker and reverse reset. The opening also passed touch and keyboard interruption, reload from scroll, About fragment reload, rotation, reduced motion and no-script checks. Replay was checked in touch Chromium. WebKit had no vibration support so the existing replay control was absent. No physical-device or production test.

## Portfolio design review — revision 304

The hero leads with the current remit and links to the six-part drawing. Stronger mobile turns and step numbers follow the same line. Lighter scanlines keep the page texture. Approach uses the Notebook’s Retry sketch and labels the sample CSV request as fictional. On phones, the exercise precedes both reading links so its result fits at 390×844. Experience links to the internal tool. Senior work spans both roles and the Project Lead planning question is editorial wording for owner review. Skills link to the migration and AI review notes. The footer links to the road note.

The first eligible opening plays in full. A same-tab reload uses the short wireframe and direct internal returns skip the opening. The palette offers replay where motion is supported, including browsers without vibration. Haptics retain their own eligibility checks.

Checked the real local Next.js portfolio at http://127.0.0.1:3175/ in touch WebKit 390×844 and Chromium 1440×900. Verified opening, shuffled reload, replay, chart control, both Retry results, reset, six role links, internal tools, Notebook, résumé return, About and footer road note. Checked keyboard selection, touch interruption, reduced motion at 17 browser and viewport combinations from 320 to 1920px, and script-disabled Retry at 375×667 in both engines. Local review captures in .local/qa/creative-304/index.html remain until visual review or replacement. No physical device, haptic or hosted verification.

## Career card keyboard focus — revision 305

Returning by keyboard from #role-2018 could focus the current role’s internal-tool link while the 2026 card was transparent. Checking year anchors alone missed this. Bring the covered or departing card back into view on visible keyboard focus, disable pointer targeting on covered cards and keep the link outline clear of its description.

Local regression check at http://127.0.0.1:3175/#role-2018 — move focus backward, confirm the 2026 link is visible and under its hit point, press Enter, check /work/internal-tools, then go Back. Passed Chromium 1366×768, 393×710, reduced motion 320×568 and WebKit 393×710. Native Back from this deep link restored 2018 in WebKit and the last scrolled position in Chromium. Scroll samples across six roles showed minimum gaps of 12px on phones and 16px on desktop. Landscape 812×375 used the nonsticky fallback. Checked opening, palette rotation, diagram, Retry, Notebook and rail alignment on the local portfolio. Review evidence in .local/qa/creative-304/recheck/ until superseded. Browser checks only.

## Notebook sketches — revision 306

The Notebook index links directly to four paper sketches. Retry retains its original two outcomes and separate homepage styling. Three more articles illustrate file release versus cancellation, attaching a photo after a title edit, and comparing time spent waiting, drafting and reviewing a support reply. All scenarios are illustrations. The minutes in the exercise are hypothetical. Native radio choices, visible results and reset work without a client script. Reduced motion shows the final drawing immediately.

Local public Next.js routes on http://127.0.0.1:3175/notes passed Chromium keyboard checks at 1280×800 and touch WebKit checks at 390×844, including index links, both outcomes, switching back, reset and return anchors. Shortened the gate to fit its raised position. Checked both engines from 320 through 1440px with reduced motion, including the homepage Retry. Checked all four with scripting disabled at 375px WebKit and 1280px Chromium. Checked print and forced colors on Delivery in Chromium. Keep .local/qa/notebook-306 for visual review until superseded. No hosted or physical-device acceptance.

## Sketch return links — revision 307

Opening the sketches from the index on a 320×568 phone left the bottom of Reset below the viewport in Cancel and Delivery. Shorter answers keep both 44px controls visible. The article-level Notebook contents link still returns to the corresponding entry. Each Notebook sketch now also links directly to /notes#sketches. Keep the homepage exercise separate.

Local public Next.js verification at http://127.0.0.1:3175/notes — followed the 15 notes and checked adjacent links in WebKit 375×667 and Chromium 1440×900. Exercised both choices, Reset, All sketches and homepage Retry via touch WebKit 390×844 and keyboard Chromium 1280×800 and in both engines at 320×568 with reduced motion. Script-disabled loops passed in both engines at 375×667. Chromium print styles showed both outcomes without controls. Keep .local/qa/notebook-306/follow-up/ for comparison until superseded. No hosted or physical-device acceptance.

## Drawing with the page dot — revision 308

The previous route traced outlines over finished artwork. Now the six illustrations share 83 SVG strokes with the moving dot. Each row uses the page scroll map. The marker lifts between separate strokes, the captions appear with their illustrations and the gears turn as the pen finishes the dimensions. The signature reads left to right on both layouts. The dashboard trend starts on so the pen draws it, and its native switch remains interactive. Preserve the complete static drawings for reduced motion and script-disabled visits.

Local public Next.js homepage at http://127.0.0.1:3175/#one-line. Checked 537 forward scroll positions and sampled reverse travel in WebKit 320×568 and 390×844 and Chromium 721×520 and 1440×900. In the sampled active strokes the computed endpoint was within 0.01 CSS px of the marker. Tested quick jumps, stationary frames, viewport changes across the 720px breakpoint, chart control with tap/click and keyboard, reduced motion and About navigation on phone and desktop. Verified the script-disabled switch and drawings at 375×667 in both engines. Recorded the real page using touch emulation and wheel input in Chromium. Physical iPhone testing and publication are separate.

## Drawing cross-check — revision 309

The earlier scroll samples missed where visitors landed from the homepage, how the chart behaved after switching off the trend and how fast the dot left the final illustration. Start the first gear at the actual journey anchor, including the old #workshop bookmark. Keep the pen visible on short landscape screens. The chart now uses the stroke sequence and switch position for the selected state in either scroll direction. Give the signature connector its own scroll distance so a single pixel of scrolling no longer moves the dot across the page.

Checked the public local Next.js homepage at http://127.0.0.1:3175/ in WebKit at 393×852, 720×375 and 820×1180 and Chromium at 1366×768, 721×520 and 320×568. Across 1,245 sampled positions the active pen stayed within 0.01 CSS px of its stroke tip. Also checked reverse travel, homepage and footer links, #one-line and #workshop. After adjusting the exit, retested travel to Approach at widths 320, 393, 720, 820 and 1366. Chart interaction, keyboard, fast jumps, pause, breakpoint changes, reduced motion and About navigation passed in WebKit at 390×844 and Chromium at 1440×900. Local browser evidence only. No physical iPhone or hosted verification.

## Wireframe captions — revision 310

The section heading already used the homepage wireframe renderer. Each of the six captions previously faded in. Now the pen unlocks each pair of text rows at the existing four percent threshold. When the rows enter the viewport, the renderer outlines the number and title and draws guides fitted to the words before revealing the copy. Rewinding past the threshold cancels both rows and clears their temporary SVGs. Keep the SVG for the illustrations independent of these overlays.

Verified the local public Next.js homepage at http://127.0.0.1:3175/#one-line in WebKit at 390×844, 720×375 and 820×1180 and Chromium at 1440×900, 320×568 and 721×520. All six pairs showed their wireframes and filled text. Checked early visibility, pen alignment, rapid reversal, replay and overlay removal. Also checked the hero link, chart interaction by touch, mouse and keyboard, viewport changes, About navigation, reduced motion, print styles and script-disabled visits in phone WebKit and desktop Chromium. Forced colors checked in Chromium. Local evidence only.

## Approach after the signature — revision 311

The previous checks covered the six captions but missed the following section. On a large viewport the example could appear while the pen was still drawing the team. Keep the existing caption timing. Require the signature's data-drawn marker before the viewport observer admits the Approach introduction, Retry form and links. This also keeps the Skills heading from appearing ahead of the example on tall tablets. Cancel unfinished reveals when the drawing rewinds. Waiting controls ignore pointer input and keyboard focus can still reveal its row.

Public local Next.js homepage at http://127.0.0.1:3175/#one-line. Checked the paused drawing, one scroll pixel before completion, the transition, fast reversal and re-entry in WebKit at 390×844, 720×375 and 820×1180 and Chromium at 320×568, 721×520 and 1440×900. Verified the Approach link, #approach reload, both Retry choices, keyboard input, reset, reduced motion, print styles and script-disabled interaction at 390×844 in WebKit and 1440×900 in Chromium. Local browser evidence only.

## Mobile scroll pacing — revision 312

Danny reported that the line moved too quickly on iPhone. Give each sketch its own row through 540px, with two columns for wider landscape phones. Use 80px of scroll between phone rows instead of 46px. Spread chapter illustrations over up to half a viewport and preserve travel for the line between chapters. Increase narrow phone section and Background spacing and let each stacking career card hold for an extra 52px. Keep native touch inertia and the existing desktop wheel handling. The dot, ink, wireframe captions and Approach gate still use the same measured scroll position.

On the local public Next.js homepage at http://127.0.0.1:3175/#one-line the distance from landing to signature completion increased from 719 to 1,616 CSS px in WebKit at 390×844 and from 530 to 772 at 844×390. In those viewports and Chromium at 320×568 and 1440×900 the sampled pen stayed within 0.01 CSS px of active strokes. Checked all six wireframe pairs, reversal and the signature gate through the last pixel. WebKit at 393×852 showed the six active career cards in order and the shared Background line. At 390×844 WebKit and 1440×900 Chromium checked the chart, keyboard, resizing, jump links, Retry choices, reset, reduced motion, print and script-disabled content. Recorded a Chromium touch gesture at 390×844. Browser emulation only, with no physical device or deployment claim.

## Sitewide phone scrolling — revision 313

Danny clarified that scrolling was too fast across the site. Revert revision 312's diagram layout, spacing, sticky holds and pen timing to revision 311. Supersede revision 242 for eligible vertical swipes on coarse pointers through 960px. The root layout now applies one policy to the homepage, notebook, articles, work and résumé. Move 80% of the drag distance, then allow a fast release to coast by up to half a viewport. Stop coasting on the next touch. Keep ordinary links and the text around them at the same speed. Leave pinch zoom, nested scrolling, selected text, editable fields, horizontal gestures, reduced motion and forced colors to the browser. Keep desktop wheel timing. The ink and dot still use actual document scroll.

Public localhost Next.js site at http://127.0.0.1:3175/. Chromium 390×844 touch input on the homepage, /notes/, /notes/uploads-and-autosave/, /work/internal-tools/ and /resume/ moved 192 CSS px per slow 240px swipe compared with 225 previously. With the same six-step quick gesture the observed ranges were 317–330 versus 659–854 including momentum. Input delivery times varied, so these are samples. A complete swipe traversal reached all six roles, About, Contact and 100% at the footer. Also checked reverse scrolling, a mid-drag reversal and hold, glide interruption, link swipe and tap, pinch zoom, nested palette scrolling at 390×620, landscape at 844×390, reduced motion and desktop wheel distance. Checked navigation, Retry, reset and fallbacks in WebKit 390×844 and Chromium 1440×900. The swipe distances are Chromium evidence only. Physical iPhone Safari and deployment remain unverified.

## Homepage Retry preview — revision 314

Danny asked for the Send a new ID flow on the first full appearance of the diagram in Start with the problem. Wait for the existing signature and entrance sequence and for the complete SVG to fit below the sticky header. Allow 350 ms to see the lost reply before selecting the radio. Keep the existing packet, second sheet and result animation. Stop observing after the first run, focus, manual change or reset. Leave the Notebook article and reduced-motion visits manual.

Local public Next.js site at http://127.0.0.1:3175/ from #one-line to #approach. Checked partial visibility, quick reversal, automatic packet and second sheet, manual choice, keyboard operation, reset and return in WebKit 390×844, 844×390 and 820×1180 and Chromium 320×568 and 1440×900. In WebKit 390×844 and Chromium 1440×900 also checked header occlusion, manual priority, direct #approach reload, /notes/how-ai-changed-software-development/#retry, reduced motion and script-disabled interaction. Checked forced colors in Chromium and recorded a 390×844 Chromium touch swipe. Local browser evidence only.

## Chapter drawings — revision 315

The previous horizontal squeeze stretched the gear and some connecting strokes crossed the symbols. Keep a single measured route, scale both axes together, and lift the ink between separate code and terminal marks. Follow the branches from code to people, the wrench to a chip pulse, the six role steps to a larger current marker, and the gear to the terminal. The paper plane loops back above Contact. The Approach stroke now uses spare space below the header after the signature. In Chromium at 390×844 its scroll distance grew from 120 to 184 CSS px. The rest of the page keeps the same scroll controls.

Local Next.js homepage at http://127.0.0.1:3175/ from #one-line through #contact. Sampled each chapter in both directions in Chromium 1440×900 and 320×568 and WebKit 390×844 and 844×390. Rechecked Approach after the timing adjustment at those sizes plus Chromium 1920×1080. Direction stayed monotone and marker centers stayed within 0.5 CSS px of the path position computed from the rendered dash offset at settled samples. Checked light mobile and dark desktop crops, reduced motion in Chromium 390×844, resizing in WebKit, and recorded five Chromium 390×844 touch drags. Each finished on the 12px rail. Local browser evidence only.

## Footer wheels — revision 316

The moving-dot rule also hid the original decorative hub marks. Give each wheel its own hub and five fine swept spokes, timed to its rim closing. The rear timing comes from the measured length of the original route. Both wheels turn 32 degrees together after the front spokes reach the rim, then recede with the outline. The road, rider, caption, scroll distance and motion preferences stay unchanged.

Local Next.js homepage at http://127.0.0.1:3175/ through Contact to the footer. Checked forward and reverse scroll including partial spokes, completed wheels, rotation and fade in WebKit 390×844 and 844×390 and Chromium 320×568, 390×844 and 1440×900. The 5px hubs remained centered at 20px and 24px radii. Reviewed phone and desktop crops, recorded Chromium 390×844 touch input and checked that the caption stays visible without the moving overlay in WebKit reduced motion and Chromium forced colors. Browser evidence only.

## Footer camera — revision 317

The footer starts wide, follows the next stretch of road across the turns and returns to the original view at the end. The peak zoom is 1.08× through 960 CSS px and 1.15× on wider screens. The existing scroll frame projects the photo, road, rider, trail, occlusion and ridge together. Only the hillside end of the approach moves. Measure the stationary photo container on resize and reset the connector to the new wheel position before measuring it. The earlier short-screen crop excluded the route at 568×320 and 667×375. Keep the road exit inside the frame and reserve room for the caption under the header.

Local public Next.js homepage at http://127.0.0.1:3175/ from #one-line and #contact. Sampled forward and reverse scroll in WebKit 320×568, 390×844, 568×320, 667×375 and 844×390 and Chromium 1440×900. The wheels and caption held their positions, the rider stayed inside the viewport and the measured ridge and road anchors matched the image projection within 0.01 CSS px. Verified the connector after changing viewport mid-ride and switching reduced motion on and off in both engines. Recorded Chromium phone touch and desktop wheel input. No hosted or physical-device certification.

## Long-term freeze — revision 318

13 December 2026. Keep this portfolio as the local reference until Danny explicitly reopens it. Preserve the droplet, wireframe reveals, continuous drawing, notebook sketches, career stack, wheel spokes and tracking shot. Leave search visibility and publishing for a separate decision. On return, use Node 22.23.5 and run npm run verify:freeze before editing. The verifier now catches a stale revision number as well as changed files. The previous header said 289 despite amendments through 317. Preserve the amendment history.

The rear wheel touched the entry line around landscape phone widths. Its spacing now follows the rim diameter. Experience previously kept the previous title selected during the gap between fading and pinning. Transfer the title and current year halfway through the fade, while the dot still pulses on arrival. A fast return to the year links could reuse an old sticky offset in Chromium at 320px. Refresh those measurements before the browser handles navigation. Use system colors for the mark and sketch in high contrast.

Local public Next.js pages at http://127.0.0.1:3175/ with no tenant. All 19 pages passed status, heading, internal link and fragment, rendered image error and document width checks in Chromium 1440×900 dark and WebKit 390×844 light. The two browser downloads matched the résumé PDF. Checked the automatic Retry, manual choices and reset, the work example link, four notebook sketches with both outcomes and reset, appearance across navigation and Back, keyboard skip and radio navigation in Chromium, reduced motion and 404. Reviewed forced colors in Chromium.

Sampled 62 positions in both directions combined per viewport and followed all six year links in Chromium 1440×900 and 320×568 plus WebKit 320×568, 390×844 and 667×375. No selected card was covered and every link selected its year. WebKit wheel clearance measured at least 6 CSS px across 16 sizes. Rechecked forward and reverse camera travel in landscape and portrait WebKit and desktop Chromium. These results cover local browser viewports only. They do not establish physical device, production build, search visibility or hosted delivery.

## Repeat the homepage opening — revision 319

Danny reopened only the initial animation. Each visible homepage load at the top, including #main, uses the full droplet, ripple, docking and normal-speed wireframe. Remove the per-tab shortcut and same-site suppression. Preserve the palette queue, explicit section destinations, history restoration, reduced motion, user interruption and the startup timeout.

On the local Next.js site at http://127.0.0.1:3175/ the old second load skipped the droplet and completed in about 730 ms in Chromium. Verified the full sequence in Chromium 1440×900 and WebKit 390×844 on initial entry, repeat reload, reload after scrolling, the résumé logo link home and #main reload. Checked direct #experience and its reload, reduced motion, manual replay, Escape and Back. These are local browser checks only.

## Smooth footer turns — revision 320

The iPhone recording showed two overlapping bikes during turns. At 39% of the original ride, local WebKit painted both mirrored copies at about half opacity. This supersedes the earlier side switch. One image and headlight now steer through each bend with a short window of road headings. The bike slows into tighter bends and shortens in perspective as it turns toward the viewer. The trail, camera and rider use the same reversible distance. Scaling the road stroke with its path keeps the ink connected during zoom in WebKit. The original photo, ridge masks, wheel drawing, zoom limits and final hold remain.

Checked the local homepage at http://127.0.0.1:3175/#contact in WebKit 320×568, 390×844 and 667×375 and Chromium 1440×900. Sampled 109 positions per viewport across three bends, larger jumps, reverse travel, zoom and final hold. The rider pivot stayed within 0.28 CSS px of the measured path point. Matched forward and reverse positions yielded identical trail progress. Checked reduced motion, inspected both bends and captured the 390×844 ride in close-up. Also checked dark mode with wheel input through the first bend in Chromium 1280×800. These are local browser results. Physical iPhone and hosted behavior remain unverified.

## Wheel placement on the road — revision 321

The previous pivot check missed the front tyre swinging over the verge at the first hairpin. The new trace follows the narrower distant bend and its exit. Each axle follows its own position along that trace, with spacing corrected for the projected depth of the road. Both axle positions determine the pose and the ink stops under the rear tyre. Preserve the single rider, camera, foreground masks, scroll direction reversal and final hold.

On the local portfolio at http://127.0.0.1:3175/#contact, checked WebKit 320×568, 390×844 and 667×375 and Chromium 1440×900. Sampled 107 positions per size through the first bend. Projected both axle centres back into the source photograph and compared them with the blue-grey pavement pixels in the visible portion of the upper road. All 750 sampled centres in that region matched. Also inspected the close-up in motion, checked the near bend, reverse travel, final hold and reduced motion. The measured trail endpoint remained within 0.11 CSS px of the rear tyre after it entered the trace. These local viewport checks do not cover a physical phone or hosted release.

## Continuous footer motion — revision 322

The axle placement check in revision 321 missed large jumps between scroll events. Both visible turns now have rounded entry and exit curves. Measure travel on the projected ground and allow time for steering. The rider, trail and camera share a rate-limited, eased position between scroll events and settle at the requested point. Fast flicks can finish the motion briefly after release. Preserve native page navigation, the ridge masks, wheel placement, final hold and reduced motion.

On the local page at http://127.0.0.1:3175/#contact, compared animation frames during the same 16 scroll steps in WebKit 390×844. The largest observed heading change fell from 78.8° to 12.7° between frames. These are observations from this run, not a frame-rate guarantee. WebKit 320×568, 390×844 and 667×375 and Chromium 1440×900 reached matching settled trail positions from either direction at both bends. Checked the visible upper road against the photo, rapid jumps, stops, final zoom reset and reduced motion. Also exercised touch drags through the turns and back in Chromium mobile emulation at 390×844. A separate controlled 60 fps close-up illustrates the motion. No physical iPhone or hosted verification.
