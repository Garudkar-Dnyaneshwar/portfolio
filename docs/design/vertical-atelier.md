# Vertical Atelier — selected concept 2

The owner selected the second evolving-workshop concept and authorized end-to-end local implementation. This replaces only the homepage hero. Existing career, production work, Approach, AI engineering, background, contact and resume/PDF remain intact.

## Personal story and visual language

A warm, three-floor cutaway workshop against the existing charcoal/sage page. Upright Inter and compact native controls retain the professional identity. The scene is an illustrated career, not a depiction of an actual workplace.

| Floor | Meaningful objects | Verified story | Destination |
|---|---|---|---|
| Foundation | Drafting bench, mechanical part, study shelf | Mechanical Engineering, Advanced Computing at SunBeam, software career from September 2018 | #about |
| Building | Development desk and two assistant screens | Independent delivery of two production AI assistants | #experience |
| Leadership | Shared table and requirements board | Development/support/design responsibility, sales/client coordination and internal tools replacing manual processes | #role-2026 |

No product identities, client data, invented metrics or new capability claims. Eight-plus years refers to software experience, not AI experience. Public facts reuse owner-confirmed profile and content-provenance authority.

## Implementation and interaction

- `src/components/VerticalAtelier.tsx`: accessible native chapter controls, short story and links, lazy scene startup and fallback.
- `src/components/VerticalAtelier.module.css`: mobile-first layout, fixed minimum story space, compact touch targets and reduced-motion styles.
- `src/lib/atelierScene.ts`: actual procedural Three.js geometry, original canvas materials, floor raycasting, bounded drag and camera interpolation.
- `src/app/page.tsx`: hero integration only; other sections preserved.

Floor geometry or labelled markers select a chapter. Desktop focuses the selected floor; mobile/tablet retain a readable whole-building view and selected marker. Overview/Whole workshop restores the full view. Arrow keys and Home/End work on native chapter buttons; all controls remain independently tabbable. Explore moves to the workshop using normal page scrolling. No scroll hijacking, automatic spin or sound.

Three.js loads separately after hydration. Static meshes batch by material; pixel ratio is capped at1.5, shadows at1024px. Rendering is on demand, bounded to about30fps during transitions, and stops at rest, outside the viewport or in a hidden document. Geometry, materials, textures, shadow map, renderer, observers, listeners and RAF are disposed on unmount. Reduced-motion uses immediate camera changes. WebGL failure retains native chapter controls and an illustrated text fallback. These fallback/reduced-motion paths were source-reviewed, not forced in browser.

## Actual localhost verification

Preview: http://portfolio.localhost:3175/; standalone checkout `/Users/danny/Projects/dnyaneshwar-portfolio`; static portfolio, no tenant/backend/provider calls.

- Chrome layout measurements at320×740,390×844,768×900,950×700,1280×720 and1440×900: document equals viewport width, checked hero text/control content fits.
- Desktop, phone and tablet screenshots visually inspected. Final default viewport1512×863 restored.
- All four chapter panels at320px reserve280px; all four at950px reserve190px. Native coordinate switching on phone preserved scroll position. A2px narrow-panel shift found during review was corrected by increasing the minimum reserve.
- Real mesh click selects Leadership; native markers/buttons, keyboard ArrowRight/Home, whole-workshop reset and horizontal drag work.
- Chapter links reach About, Experience and current role. Primary navigation and hero Resume/Back routes checked. Existing resume/PDF bytes remain unchanged.
- Normal reload renders the 3D scene. Two historical PCFSoftShadowMap warnings from an early iteration were fixed by using PCFShadowMap; no later warnings/errors observed.
- `npm run typecheck` passes under Node22.23.5. Freeze revision6 changes exactly the four files above, preserving all other source/config/assets.

Evidence: `.local/qa/vertical-atelier/verification.json`, `final-desktop.jpg`, `mobile-intro-390.jpg`, `mobile-workshop-390.jpg`, `tablet-768.jpg`. Earlier phone/tablet captures precede only the final story minimum-height increase; final geometry is in verification.json. Recovery source snapshots are in `.local/source-snapshots/vertical-atelier/`.

Limits: local Chrome verification only. No physical iOS/Android, forced context-loss, fresh OS reduced-motion/no-JavaScript, formal screen-reader audit, production build, hosted certification or performance benchmark. No new dependency, remote, commit, push or deployment.

## Preview and generated-output retention

Reused existing serverPID25325 (parent25242, prior session60470),127.0.0.1:3175 and normal Next development output. No new server, fallback compiler, heap override or build directory. Task-created Chrome tab329647565 is retained as the requested preview; other tabs preserved.

Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` (158MiB) for the live preview and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` (199753bytes) for continuing incremental checks. Review/remove at actual preview closure after verifying no active consumers and stopping only an owned, no-longer-needed process. No cleanup while live. Source snapshots and screenshots are retained evidence, not disposable compiler caches. Disk headroom749GiB before /747GiB after; no cleanup was necessary or performed.


## Portrait hero restored; workshop moved below — revision 7

Owner rejected replacing the previous portrait hero and said the workshop does not yet match the visual references. Restored the exact hero markup from `.local/source-snapshots/vertical-atelier/page.tsx`, preserving its original CSS, portrait, copy, actions and milestone row. The workshop follows those milestones as a standalone `#workshop` section before Experience. Removed repeated identity/role/actions and replaced them with a compact section introduction; story headings are h3 under its h2. Existing Three.js scene and floor behavior are unchanged. This explicitly supersedes revision6's hero replacement and any implication of final visual acceptance. Workshop visual refinement remains open.

Actual localhost Chrome: desktop1512px portrait screenshot matches the supplied prior composition; separate workshop renders below; phone390x844 hero inspected; mobile floor selection changes the displayed story; narrow320x740 has no horizontal overflow and chapter controls are64x58px, markers44x44px. One h1, correct section order. Typecheck passes under Node22.23.5; no warning/error logs captured in this check. Manifest revision7 updates only page.tsx and VerticalAtelier TSX/CSS; all other source/runtime assets, including resume/PDF, retain their hashes. No physical-device, new whole-site, deployment or production-build claim.

Evidence retained in `.local/qa/vertical-atelier/restored-hero-desktop.jpg`, `restored-hero-mobile.jpg`, `workshop-section-desktop.jpg`. Existing preview server25325/3175 and tab329647565 remain for user review. No new server or generated build directory. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for that live preview and continuing checks; remove only at preview closure after verifying no active consumers.


## Two-level courtyard workshop — revision 8, November 14, 2026

Owner clarified that the ground floor should represent career foundations, while the entire same-company journey belongs upstairs in separate rooms. This supersedes the three-floor architecture, while preserving revision7's portrait hero and milestone placement.

- Ground floor: Mechanical Engineering drafting bench and Advanced Computing study desk, joined by a courtyard and central staircase.
- Upper floor: one continuous Relfor workplace with open doorways between Software craft (Software Engineer / Associate Product Developer), Product engineering (Senior Software Engineer / Senior Product Developer), and Leadership (Project Lead / Engineering Manager).
- All six official roles/dates come directly from `profile.experience`; no new public achievements, product names or metrics. The room grouping is an illustrated career narrative, not an assertion about actual office rooms.
- Four selectable chapters plus Overview. Camera focuses selected rooms on desktop and mobile; Whole workshop restores overview. Native buttons, keyboard wrap/Home/End, object raycasting and bounded drag remain. Touch scrolling remains native. Fixed story space prevents chapter content from changing section height.
- Changed source: VerticalAtelier.tsx, VerticalAtelier.module.css, atelierScene.ts only. All other frozen hashes, including hero markup/styles/portrait, profile, resume and PDF, verified unchanged. No dependencies added.

Actual localhost Chrome checks: 1512x807 desktop; 390x844 and320x740 responsive viewports. Two levels/three upper rooms visually inspected. All four chapters expose expected copy and exact role pairs. At390px all chapter story panels measure390px and total workshop height1175.734375px; at320px the longest Leadership panel also measures390px with no horizontal overflow. Controls at390px are at least171x57.5px (Overview350x57.5px). Keyboard Home/End and ArrowRight wrap verified. Actual scene mesh click selects Leadership; Whole workshop resets to Overview. Console warning/error capture empty. Typecheck passed. This is local Chrome responsive evidence, not physical-device, production performance or hosted certification. Reduced-motion/context-loss fallback retain existing implementation and source review; not force-tested this pass.

Evidence: `.local/qa/courtyard-workshop/desktop-overview.png`, `mobile-390.png`. Source architecture is implemented; owner visual acceptance is pending, with no claim that procedural geometry matches photoreal reference rendering exactly.

Reused preview PID25325, parent25242, prior session60470 at127.0.0.1:3175, tab329647565. No new server/build directory/compiler fallback/heap override. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` for the live preview and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for continuing checks. Review/remove only when preview closes and no active process/tooling consumer remains. Screenshots/source recovery snapshots are retained evidence. Disk741GiBfree at precheck; no cleanup needed/performed. No commit, push or deployment.


## Courtyard craft and interaction review — revision 9, November 14, 2026

Scoped cross-check of the two-level workshop. The original portrait hero, profile facts, lower sections, resume/PDF and dependencies remain byte-identical to revision8 (38 other frozen files).

- Corrected a structural storytelling defect: stairs previously intersected the solid upper floor. Added an actual opening, rear landing, split balcony and guardrails. Two narrow desks now sit beside the stairwell, preserving connected upstairs rooms.
- Replaced the product room chat graphic with an interface/service/data application screen: the 2021–2023 chapter must not imply unconfirmed AI delivery dates. Added a drafting ruler, pencil and notebook to the education room; lowered the shadow plane to expose the entrance steps.
- Foundations now displays both exact education periods from the shared profile. All upper chapter role pairs retain source-owned dates. No invented achievements, product names or metrics.
- Room hover and keyboard focus share a restrained marker cue. Mesh/marker selection transfers focus to the corresponding visible chapter button without scrolling. Escape and Whole workshop return focus to Overview. Drag release restores the correct cursor, and secondary mouse buttons cannot initiate selection. Reduced-motion camera target calculation now uses the same rotation as the model.

Actual localhost Chrome verification: desktop1512x807; responsive390x844 and320x740. Foundation dates and all role pairs checked. At390px, keyboard Foundation → Software craft → Leadership preserved scrollY1219.5, story390px and section1175.734375px. At320px, no workshop child/document horizontal overflow; chapter controls136x57.55px or wider, marker/reset targets44px. Native desktop drag visibly rotates without selecting; actual mesh click selects Leadership and focuses its chapter control. Escape/Whole workshop reset verified. Leadership story link navigates to #role-2023 with Project Lead visible. No warning/error logs captured. Node22.23.5 typecheck passes.

Evidence in `.local/qa/courtyard-workshop-polish/`. This is scoped local Chrome evidence, not whole-site recertification, physical-device or hosted proof. Reduced-motion and WebGL failure fallback were source-reviewed, not forced at runtime. Procedural geometry is not claimed to match the photoreal reference exactly; owner visual acceptance remains pending.

Reused existing previewPID25325/127.0.0.1:3175 and retained tab329647565 for review. No new server, build directory, compiler fallback, dependency or heap change. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for the active preview/continuing checks; remove only when preview closes and no active consumer remains. No cleanup performed; precheck734GiBfree. No commit, push or deployment.

Final disk readback:732GiBfree (precheck734GiB); no deletion. Local evidence includes desktop.png, mobile-390.png and checks.json. Existing preview and its generated output remain retained for user review under the closure condition above.


## Workshop object exploration — revision 10, 14 November 2026

Following the owner-requested live Chrome study of https://www.fojcikdominik.com/ and “Do needful”, adapted its principle of meaningful object exploration to the personal courtyard. This is an original procedural scene, not a reproduction or a claim of photoreal reference fidelity. The approved portrait hero remains first. Ground-floor foundations and one continuous Relfor floor with three rooms remain intact.

Only VerticalAtelier.tsx, VerticalAtelier.module.css and atelierScene.ts changed. Eight selectable objects now connect physical details to concise career stories: drafting bench, study desk, development desk, review notebook, application screen, connected workbench, requirements board and shared table. Room selection opens the roof; object selection moves the camera closer. Back/Escape steps from object to room to overview. Visible controls provide the same paths as scene hotspots. No personal product names, invented metrics or changed professional facts were added.

Desktop uses a compact scene/story split; mobile uses a 320px scene and a stable 440px story minimum. Native page scrolling remains available. A rendering defect found during actual Chrome verification made the settled canvas appear blank despite valid WebGL pixels. The renderer now refreshes at a bounded approximately 30fps only near the viewport while the document is visible; reduced motion snaps camera changes. Temporary pixel diagnostics and preserveDrawingBuffer were removed. No new dependency, compiler fallback, heap change, server or build directory.

Verification: Node22.23.5 maintained typecheck passed. Actual localhost Chrome desktop1512x807 overview, room/object selection, arrow navigation and Escape return paths checked; all four rooms/eight object paths were exercised during implementation. Final mobile390x844 application close-up and320x780 requirements-board close-up were visually inspected, with zero measured horizontal overflow and unchanged440px story height across checked selections. Final warning/error log empty. This is responsive desktop Chrome evidence, not physical iOS/Android or hosted proof. Reduced-motion and WebGL failure behavior were source-reviewed, not forced at runtime. Fresh drag coverage remains revision9 evidence, not a new revision10 claim.

Evidence: `.local/qa/workshop-object-study/desktop-overview.png`, `mobile-390-application.png`, `mobile-320-board.png`. Manifest revision10 records exact before/after hashes for the three workshop files; the other38 frozen files, including hero, profile, resume/PDF, global CSS and dependencies, were verified unchanged. Visual owner acceptance remains pending.

Existing previewPID25325/port3175 and Chrome tab329647565 remain for user review; viewport restored and workshop set to Overview. No task-created temporary browser tabs or new servers. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for the live preview and continuing verification. Remove only after preview use ends, the owning server/compiler stops and no other active consumer remains. No cleanup/deletion this turn. Disk739GiB before,740GiB after. No commit, push, deployment or production build.


## Workshop interaction cross-check — revision 11, 14 November 2026

Owner requested careful desktop/mobile review of every room, object click and camera transition against the previously studied reference. Scope is the actual local personal portfolio at http://portfolio.localhost:3175/#workshop. Original portrait hero, profile, resume/PDF, lower sections, dependencies and all 38 other frozen files verified byte-identical. This remains an original procedural workshop; no claim of reference-level photorealism or final owner visual approval.

Refinements in the three workshop source files:
- Tighter review-notebook close-up; connected-workbench camera offset avoids a foreground post; foundations framing raised.
- Leadership lamp raised and shelf/books removed from the board heading's sightline.
- Direct scene object clicks now share the native hotspot's mobile framing/focus path. Reframing occurs only when the scene is outside the usable viewport.
- Object hover/focus halo and accurate clickable cursor feedback; desktop drag instruction visible. Existing reduced-motion transition suppression retained.

Actual Chrome coverage: desktop1512x807 and1440x1000; responsive390x844 and320x740. All four rooms and eight objects visually inspected on desktop and390px: drafting bench, study desk, development desk, review notebook, application screen, connected workbench, requirements board and shared table. Narrow320px overview/board inspected. Native controls, scene object picking, Back to room/Whole workshop, Escape object→room→overview, Home/End and ArrowRight navigation exercised. Camera turning by native drag changes the view without unintended selection. Rapid room changes settle correctly.

Measured layout: all five desktop selections retain490px scene height and903.140625px section height, with unchanged scroll position. At390px all five retain320px scene height and1299.734375px section height; document width equals390px. At320px document width equals320px; room controls58px high and overview markers44px square. Final warning/error capture empty. Node22.23.5 maintained typecheck passed; freeze guard verifies41 files after the exact three-file amendment. Physical iOS/Android touch, OS reduced-motion and forced WebGL failure were not runtime-tested this pass; corresponding source paths reviewed. No hosted, production-build or whole-site performance certification implied.

Evidence: `.local/qa/workshop-interaction-review/` contains desktop overview/close-ups, all eight390px object views,320px overview/board and desktop/mobile room geometry JSON. Source recovery snapshot: `.local/source-snapshots/workshop-interaction-review/`.

Reused existing previewPID25325,127.0.0.1:3175 and user Chrome tab329647565; no new server, tab, build directory, compiler fallback or heap change. Viewport override reset, Overview restored and preview retained for user review. Keep `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for this live preview/continuing verification. Remove only when preview use ends, owning processes stop and no active consumers remain. No generated-output deletion this turn; free disk740GiB before,739GiB after. No Git mutation or deployment.


## Meaningful workshop artifacts — revision 12, 14 November 2026

Owner requested that every object, screen and board communicate the personal career story. Scoped changes are atelierScene.ts and VerticalAtelier.tsx only; no global styling, profile, resume or dependency edits in this pass.

Artifact audit and correction:
- Drafting bench: labelled shaft/bearing study drawing with side/end views, center axes and form/fit/function. No fabricated engineering measurements.
- Study desk: computing fundamentals, read input → apply logic → check result. Wall chronology connects Mechanical Engineering, Advanced Computing and the first software role.
- Development desk: an explicitly illustrative JavaScript input-validation snippet replaces decorative code bars.
- Review notebook: four unchecked review questions covering inputs, failure, testing and reasoning. These are questions, not claimed completed tests.
- Application screen: interface → service → data and a response/recoverable-error return path.
- Connected workbench: input validation, useful success data and a next step on failure.
- Requirements board: request → plan → track, with owner/date and shared progress. This represents the user's confirmed internal workflow improvement without private data.
- Shared table: sales/client input → priorities → design/development/support, representing confirmed wider responsibility.

Upright texture text uses 2x canvas resolution. Notebook and table close-up cameras are tighter with a readable viewing angle. An attempted steeper angle obscured the notebook behind the front beam and was rejected. Every selected object has a plain-text equivalent beside/below the scene; small phone textures are supplementary, not the sole source of meaning. Books, lamps, plants and chairs remain ambient workshop furnishings rather than invented biographical claims. Ground education and one continuous upper employer floor retain the established story. No private product names, live documents, customer information or invented metrics.

Actual localhost Chrome verification at portfolio.localhost:3175/#workshop: all four rooms and eight object views checked at desktop1512x807 and responsive390x844. Narrow320x740 board and notebook inspected; measured document widths equal390/320 respectively. Native object controls and close-up camera destinations verified; no warning/error logs captured. Existing back/keyboard/drag behavior is unchanged and retains revision11 coverage, not a newly claimed full interaction regression pass. Node22.23.5 maintained typecheck passes after final camera edits. Physical iOS/Android, forced reduced-motion/WebGL failure and hosted behavior are not newly certified.

Evidence: .local/qa/workshop-meaning-review/desktop-board.png, desktop-study.png, desktop-notebook.png, mobile-board.png, mobile-notebook.png and narrow-notebook.png. Recovery snapshot: .local/source-snapshots/workshop-meaning-review/. Initial freeze inventory found an unrelated page.tsx difference; it was preserved and excluded from this amendment. At final readback it already matches the current manifest. This pass amends only the two workshop hashes; do not attribute unrelated homepage work to it.

Reused previewPID25325/127.0.0.1:3175 and user Chrome tab329647565. Viewport reset and Overview restored. No new server, tab, build directory, compiler fallback, heap change, Git mutation, deployment or production build. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification; remove only at preview closure after processes stop and no active consumers remain. No disposable directory created or deleted; disk739GiB before and after. Evidence and recovery snapshots remain local. Visual owner acceptance remains pending.

Final maintained freeze guard:43 files verified under Node22.23.5. The initial invocation used the shell default22.23.1 and was rejected by the runtime guard; rerunning with the required runtime passed. The wider manifest changed during this pass; only the two named workshop hashes were amended here.


## Final intent and detail review — revision 13

Reviewed the current portfolio against the accepted personal-professional direction: portrait hero first, an illustrated courtyard after the milestones, education downstairs and one continuous Relfor career upstairs, six real roles, meaningful screen/board artifacts and anonymous employer-work examples. Preserve official titles/dates, confirmed ownership, upright Inter, restrained colors, native scrolling, minimal borders and no private product identities. This pass does not convert illustrative objects into evidence of real workplaces or invent achievements.

Only VerticalAtelier.tsx and VerticalAtelier.module.css changed. Increased small room/date/object labels to readable sizes, removed repetitive overview copy, clarified the example-artifact caption, and added a visible selected-object dot. Replaced the broad live story region with one short polite status announcement so controls and paragraphs are not all re-announced. Mobile Overview is a compact full-width 44px target above the two-by-two room choices. Increasing readable text exposed a 5.77px Leadership height change; the phone story minimum is now 460px for every room/object state.

Actual existing localhost Chrome verification (static portfolio, no backend/tenant): all five room states at 320x740,390x844,900x900 and1512x900; no document horizontal overflow and section height stable within each viewport. Phone story460px in every state; visible controls at least44px high. All eight object select/back chains checked at390px, including correct selected state and compact status text. Escape returns object to room to Overview. Representative mobile drafting/board and desktop board/Leadership/overview screenshots inspected. Native About, Contact, View resume and Back to portfolio paths checked; mobile hero and resume visually readable; no broken in-page hash destinations or italic main content found. Final reload at normal1512x807 renders the overview with no newly captured warning/error logs. Node22.23.5 maintained typecheck passed. Scene engine and camera source unchanged; earlier detailed camera/drag evidence remains separately dated. No new physical-device, assistive-reader, forced reduced-motion/WebGL-failure, hosted or production-build certification.

Evidence: .local/qa/final-detail-review/final-mobile-room-layout.json, mobile-object-controls.json, desktop-room-layout.json, mobile-board.png, desktop-board.png, mobile-hero.png and desktop-overview.png. Earlier mobile-room-layout.json retains the pre-correction height finding. Recovery copies in .local/source-snapshots/final-detail-review. The initial unrelated ParticleSignature.tsx mismatch and historical browser compiler error cleared in current source before final reload; that file was not edited or absorbed by this pass. Manifest revision13 amends only the two reviewed workshop hashes; all other43 entries matched before amendment.

Reused serverPID25325 at127.0.0.1:3175 and existing Chrome329647565; viewport restored and live workshop Overview retained for user review. No new server, tab, build directory, compiler fallback, heap change, dependencies, Git mutation or deployment. Free disk739GiB and memory free73% at the last resource check. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for this live preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continued verification. Remove these regenerable outputs only when preview/continued use ends, task-owned processes stop and no active consumers remain; evidence/recovery copies remain useful local working material. No disposable output created or deleted. Local verification is scoped as above; visual owner acceptance is not inferred from passing checks.

Final maintained freeze verifier passed under Node22.23.5:45 source, configuration and runtime asset files.


## Explicit camera controls and mobile clarity — revision 14, 14 November 2026

Owner requested visible directional/zoom controls and clearer mobile workshop content. Changed only src/lib/atelierScene.ts and VerticalAtelier.tsx/module.css. Added rotate left/right, tilt up/down, zoom out/in and reset below the canvas, with accessible labels, 44px targets, disabled limits and a visible zoom percentage. Reset retains the selected room/object. Zoom is bounded to80–200%; camera motion uses the existing easing and reduced-motion path. At320px the controls wrap into four direction controls and three zoom/reset controls.

Replaced the1.5x rendering cap with an adaptive2–3x target bounded to2million drawing pixels; increased texture anisotropy within device capability. Mobile screen close-ups are tighter. Connected workbench and shared table aim at their actual artifacts; notebook/table reading cameras sit inside the foreground beam so the paper stays unobstructed. Text equivalents remain available below/beside the illustration.

Actual existing localhost Chrome verification at http://portfolio.localhost:3175/#workshop (static portfolio, no backend/tenant): all eight object selections and zoom exercised at390x844; all seven camera actions, rotation/tilt/zoom bounds and reset checked. Rotation/tilt left scrollY unchanged at1327.5. Canvas350x320 rendered700x640, previously525x480. At320x740 all controls44x44 and no horizontal overflow; at1512x807 all camera controls, native drag/reset and overview inspected, with no captured warning/error logs. Desktop canvas approximately697x490 rendered1394x980. Final mobile application and desktop overview screenshots saved in .local/qa/workshop-camera-controls/. Physical iOS/Android GPU/touch performance, assistive-reader and forced reduced-motion/WebGL failure were not newly tested. No hosted/performance certification implied.

Maintained Node22.23.5 typecheck passed after final edits; verify:freeze passed45files. Only the three named hashes amended under revision14; other42files matched. Source recovery copies retained in .local/source-snapshots/workshop-camera-controls/. No dependency, hero, resume/PDF or lower-section changes.

Reused existing previewPID25325/127.0.0.1:3175 and user Chrome tab329647565; no new server/tab, compiler fallback, heap change, production build, Git mutation or deployment. Browser viewport override reset and preview retained. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the live requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Removal condition: preview use ends, its owning processes stop and no active consumers remain. No disposable build directory created or deleted. Free disk739GiB before and after. Evidence and unique source snapshots remain local working materials for review.


## Camera-control final cross-check — revision 15, 14 November 2026

Found a tilt-control dead zone: clamping the final camera elevation caused enabled tilt clicks to produce no further movement in shallow screen and steep paper close-ups. Only src/lib/atelierScene.ts changed. Each tilt step now maps proportionally into the selected view's safe elevation interval, preserving easing, reset, bounds and reduced-motion behavior. Calculated overview, room, screen and paper positions are distinct, monotonic and within the existing safe range. All other44 frozen source/runtime files, including the original hero and resume/PDF, matched before the selective manifest amendment.

Actual localhost Chrome verification at portfolio.localhost:3175 (static portfolio; no backend/tenant): at390x844, all four rooms and all eight object views checked, with readable native text equivalents and settled screen/board/paper visuals. Screen zoom and down-tilt limits, paper up-tilt limit and reset checked. Canvas350x320 renders700x640. At320x740 all seven camera buttons remain44x44, wrap cleanly and do not overflow; Escape returns object→room→overview, Home/End room navigation works. Approach pause/manual selection/resume, About, Contact, View resume and browser Back checked; no broken hash destinations, horizontal document overflow or italic main content found. At1512x807 the original portrait hero, four room states, focused screen/requirements-board views, rotate/zoom/reset and final overview checked. Final captured warning/error log is empty; viewport override restored. Maintained Node22.23.5 typecheck passed. No new physical-device, assistive-reader, forced WebGL-failure/reduced-motion, hosted or production-build certification. Visual owner acceptance remains separate.

Evidence: .local/qa/workshop-final-crosscheck/mobile-development.png, mobile-320-overview.png and desktop-overview.png. Reused previewPID25325/127.0.0.1:3175 and user Chrome329647565; no new server/tab/build directory, compiler fallback, heap change, dependency, Git mutation or deployment. Free disk739GiB at the resource check. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the live requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing verification. Remove only after preview/continued use ends, the owning processes stop and no active consumers remain. No disposable output created or deleted; screenshots remain review evidence.

Final revision15 freeze verification passed:45 source, configuration and runtime asset files under Node22.23.5.


## Workshop craft refinement — revision 16, 14 November 2026

Owner asked for the improvements identified in the candid creative review. Changed only the scene engine, VerticalAtelier component and its CSS. Open roof strips and exposed beams reveal the rooms; sage, slate and warm backdrops distinguish software craft, product engineering and leadership. Calmer material texture, lighter plaster, warmer lighting, articulated task lamps, a meeting rug, timber detailing and a physical shaft/bearing model give the scene purposeful detail. Added chapter date ranges and a compact ground/upper-floor guide. Screen labels inherit the portfolio font. Preserved all eight meaningful artifacts and their native text equivalents; ambient furnishings are not biographical claims.

Visual checks found two occlusions: the physical model overlapped the drafting artifact, and the leadership pendant crossed the requirements board. Moved the model to a separate stand and raised the pendant above the board. Final mobile close-ups show both artifacts unobstructed.

Actual existing localhost portfolio at http://portfolio.localhost:3175/#main, static site with no tenant/backend: desktop1512x807 overview, all four room selections and eight object actions inspected; mobile390x844 all four rooms and eight settled object views inspected. Canvas350x320 renders700x640. Narrow320x740 chapter wrapping, all seven44x44 camera controls, representative board view, rotate/tilt/zoom/reset, End/Enter navigation and Escape object-to-room-to-overview verified. Document widths equal390/320 respectively. Final captured warning/error logs empty. Node22.23.5 typecheck passed. Physical iOS/Android, assistive-reader, forced reduced-motion/WebGL failure, hosted behavior and performance are not newly certified.

Evidence: .local/qa/workshop-craft-refinement/desktop-overview.png and mobile-board.png. The mobile-320-overview.png is a partial viewport capture, not full scene evidence. Only the three workshop hashes were amended; the other42 frozen source/configuration/assets including hero and resume match. Visual owner acceptance remains pending.

Reused serverPID25325/127.0.0.1:3175 and user Chrome329647565; viewport restored and desktop Overview retained for review. No new server, tab, build directory, dependencies, compiler fallback, heap change, Git mutation, deployment or production build. Latest measured free disk740GiB and memory free83%. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Removal condition: preview and continued use end, owning processes stop, and no active consumers remain. No task-created disposable build directory to remove; screenshots retained as review evidence.

Final revision16 freeze verification passed under Node22.23.5:45 source, configuration and runtime asset files.


## Workshop discovery and detail — revision 17, 14 November 2026

Reviewed the actual Chrome experiences at https://www.fojcikdominik.com/ and https://www.bruno-simon.com/. The useful reference principle was clear discovery through a coherent world and responsive objects. Observed Fojcik's portrait/grid entry and numbered menu; observed Bruno's entry and world after Start, without a driving audit. Adapted that principle to the personal career workshop rather than copying their visual identities.

Changed only atelierScene.ts, VerticalAtelier.tsx and VerticalAtelier.module.css. Room lighting now eases toward hovered/focused/selected rooms through shared native-control and canvas feedback. Selected computing, application, requirements and coordination artifacts briefly trace their meaningful connections after the camera settles. Traces are finite, avoid text, remain within the existing visible-only render loop and are disabled by the reduced-motion path. Artifact surfaces and their marker children are excluded from static batching to preserve local transforms; resources join the existing disposal lifecycle. Added a compact next-chapter action through foundations, software craft, product engineering and leadership, returning to the whole story. Existing career destinations remain secondary links.

An actual phone check found that Next chapter changed the scene above the visible viewport. Corrected the explicit action to bring the new room into view on narrow layouts, using smooth movement unless reduced motion is requested. This is user-triggered navigation, not automatic scrolling. The phone story minimum is 510px to accommodate the action without state-dependent layout movement.

Actual existing localhost portfolio at http://portfolio.localhost:3175/#workshop, static site with no tenant/backend: desktop1512x807 sequential chapter navigation and all eight object actions checked. At390x844 all four rooms and eight objects produce the correct status, document width390 and identical section height1413.7421875px/story510px. At320x740 all five room states retain document width320 and section height1494.7265625px/story510px; all seven camera controls44x44. Zoom, tilt, rotate, reset and Escape return checked. Settled mobile board/table and desktop overview visuals reviewed. The corrected Next action brings the350x320 scene into view. Final captured browser warning/error logs empty. Node22.23.5 maintained typecheck passed after final source changes. Physical iOS/Android, assistive-reader, forced reduced-motion/WebGL failure, hosted behavior and frame-by-frame performance are not newly certified.

Evidence: .local/qa/workshop-discovery-detail/desktop-overview.png, mobile-board.png and check JSON files. Source recovery copies: .local/source-snapshots/workshop-discovery-detail/. Only the three named workshop hashes amended; all other42 frozen source/configuration/assets matched, including portrait hero and resume. Corrected the manifest revision field from15 to17; its existing revision16 amendment remains intact. Visual owner acceptance remains separate.

Reused previewPID25325 at127.0.0.1:3175 and user Chrome tab329647565. Temporary research tab329647616 closed; user preview retained with viewport restored to1512x807 and Overview selected. No new server, build directory, dependencies, compiler fallback, heap change, Git mutation, deployment or production build. Free disk738GiB before and after; no output deleted. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing verification. Remove only after preview/continued use ends, owning processes stop and no active consumers remain. Screenshots and source recovery copies remain local review evidence.

Final revision17 maintained freeze verification passed under Node22.23.5:45 source, configuration and runtime asset files.


## Navigation and reading refinement — revision 18, 14 November 2026

Owner requested another self-critical review and completion pass. Actual localhost testing found a missed tablet breakpoint: at755px, Overview reserved360px for its story but Leadership needed455.57px, moving later content by95.57px. The510px phone reserve now covers the entire stacked layout through899px. Five chapter states at320/390/755/899px now retain identical section heights per viewport, with no horizontal overflow. This corrects the earlier representative phone/desktop coverage gap; it does not establish whole-device certification.

Chapter clicks, next-chapter actions and object selection share a narrow-layout scene-reveal helper. It measures the actual sticky header and leaves16px clearance instead of assuming100px. On390px Chrome the scene settles at125.8px beneath a110px header; at755px it settles at93.86px beneath78px. Keyboard arrow navigation retains focus in the chapter index without forced scrolling. Explicit object close-ups no longer respond to passive pointer parallax, while drag and camera controls remain available. The mobile Shared table view frames its coordination document more closely, keeping all content within the initial view. Native text equivalents remain below it.

Actual static portfolio at http://portfolio.localhost:3175/, no tenant/backend. Tested four rooms and all eight object controls on390x844 and1512x807, verified corresponding status text and no overflow. Measured five chapter states at320/390/755/899x852: section heights1494.7266/1413.7422/1552.0781/1555.7891px respectively, story510px throughout. Reviewed settled tablet Leadership,390px Shared table and320x740 Shared table screenshots. Seven mobile camera targets remain44x44; rotate, tilt, zoom and reset exercised. Escape from object to room to overview, ArrowRight and Home checked on desktop. Final browser warning/error logs empty. Node22.23.5 maintained typecheck and45-file freeze verifier pass. Only three workshop source files changed; other42 baseline hashes match. No portrait, professional claims or resume changes.

Evidence: .local/qa/workshop-navigation-polish/responsive.json, desktop-overview.png and mobile-table.png. Source recovery: .local/source-snapshots/workshop-navigation-polish/. Physical iOS/Android, assistive-reader, forced reduced-motion/WebGL-failure and hosted performance remain unverified. This pass improves demonstrated navigation/readability issues; it does not claim equivalence to a photorealistic reference or owner visual acceptance.

Reused serverPID25325,127.0.0.1:3175; no additional server or compiler directory created. User Chrome tab329647565 retained for requested preview, desktop1512x807 and Overview restored. No temporary browser tabs opened. Disk735GiB before/736GiB after; no files deleted. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing verification. Removal condition: preview and continued use end, owning server stops, and no active process/open-file consumers remain. Evidence and recovery copies remain local review material. No Git mutation, dependency change, production build or deployment.


## Workshop story finishing — revision 19, 14 November 2026

Owner instructed completion of the remaining improvements without waiting for another item-by-item request. Scope stays within the three workshop source files. The original portrait hero, career evidence, resume and other42 baseline inputs are unchanged.

The requirements board now tells the confirmed manual-to-shared-workflow story: scattered requests, a shared requirement with owner/deadline, and visible planned/in-progress/completed work. Three prebuilt textures change after the close-up settles; the sequence finishes and stays still for reading. Manual stage selection stops automatic advancement. The reduced-motion source path shows the final stage directly. This is an illustration, not live company data or a claim about additional products.

Added restrained wood grain/bump and plaster relief, adjusted ambient light, and a finite first-visit object-discovery halo. The halo does not repeat when returning to a room and is disabled by reduced-motion CSS. Mobile object/chapter explanations now sit directly below the scene, near the return action. A170px reading reserve and400px lower story reserve maintain section geometry. An initial140px reserve caused a5.57px stage shift at320px; the final reserve corrects that measured issue.

Actual static localhost portfolio, http://portfolio.localhost:3175/#workshop, no tenant or backend. Five chapter states measured at320/390/755/899px: identical section height for each viewport (1542.7266/1461.7422/1600.0781/1603.7891px), no document overflow. All eight object selection chains checked at320/390/1512px, with correct status and stable section height. All three board stages remain stable at320px; manual selection persists. Fresh inspection starts Before and finishes at Visible progress. Fresh reload verifies first-visit discovery true, repeat visit false. Desktop rotate/tilt/zoom/reset, zoom100→120→100, Escape object→room→overview and ArrowRight chapter selection checked. Settled mobile notebook/board and desktop board visuals inspected. Final captured warning/error logs empty.

Node22.23.5 maintained typecheck passes after the final source edits. Maintained freeze verification passes for45 source/configuration/runtime asset files; only three workshop hashes amended. No production build, dependency change, Git mutation or deployment. This is scoped local verification, not physical iOS/Android performance, assistive-reader, forced WebGL-failure/reduced-motion runtime or hosted certification. No inferred owner visual approval or photorealistic-reference equivalence.

Evidence: .local/qa/workshop-story-finishing/checks.json, mobile-notebook-settled.png, mobile-board-settled.png and desktop-board-final.png. The24 object-chain screenshots may include camera transition frames and are not treated as settled visual proof. Recovery copies: .local/source-snapshots/workshop-story-finishing/.

Reused previewPID25325 at127.0.0.1:3175 and user Chrome tab329647565. No temporary tabs or additional servers/build directories created; viewport override reset, Overview restored and preview retained. Disk headroom732GiB at initial check; no cleanup/deletion performed. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove after preview/continued use ends, task-owned server stops and active process/open-file consumers are ruled out. Source recovery copies and QA captures remain review evidence, not disposable compiler caches.


## Board text proportions — revision 20, 14 November 2026

Corrected owner-reported horizontal stretching of Requirements board lettering. The prior 1024x640 texture (1.6 aspect) was mapped to a 2.32x0.98 surface (2.367 aspect), stretching letters by about48%. The board now derives its1515x640 texture from the same shared dimensions as its mesh. Drawing remains uniformly scaled; all three layouts reflow to the wider artwork. Other artifact textures and camera behavior are unchanged. Only src/lib/atelierScene.ts changed; the other44 frozen inputs match.

Actual localhost verification at http://portfolio.localhost:3175/#workshop: all three board stages visually inspected at1512x807 desktop and390x844 mobile Chrome viewport. Text proportions are natural, content fits; mobile has no document overflow. Existing mobile reading equivalents remain available. Final browser warning/error log empty. Maintained Node22.23.5 typecheck passed. Physical-device rendering remains unverified. Evidence: .local/qa/workshop-board-proportions/desktop-before.png, desktop-plan.png, desktop-progress.png, desktop-final.png, mobile-before.png, mobile-plan.png and mobile-progress.png. Earlier checks missed the texture-to-mesh aspect mismatch; future artifact changes should compare both dimensions before judging visual quality.

Reused previewPID25325 and user tab329647565; no new server, build directory or temporary tab. Desktop viewport restored and corrected board left selected. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for the active preview and continuing verification; remove after continued use ends and server/process/open-file consumers are ruled out. Disk headroom733GiB at this pass; no deletion. No Git mutation, production build, dependency change or deployment.


## End-to-end artifact review — revision 21, 14 November 2026

Following the board-text correction, the owner requested an end-to-end workshop cross-check. The same defect class existed on sibling screens and paper: a fixed 1.6-aspect texture was mapped to differently proportioned physical faces. Each artifact now derives its texture aspect from its actual mesh, fits the existing artwork with uniform scale and centers it. Diagram trace coordinates use the same containment transform. Board layouts retain revision20 proportions. Phone/tablet close-ups of the four monitors and review notebook are framed more tightly; natural perspective foreshortening remains. Only src/lib/atelierScene.ts changed; the other44 frozen inputs, including portrait hero, content, styles and resume, match.

Actual static localhost portfolio: http://portfolio.localhost:3175/#workshop, no tenant/backend. Desktop1512x807: overview, four rooms, all eight objects, direct hotspots, rotate/tilt/zoom/reset and disabled limits exercised. Drag visibly rotates the scene; reset restores the view. Escape object-to-room-to-overview and ArrowRight/Home/End chapter navigation verified. All chapter destinations verified through actual clicks and return: overview to #experience, Foundations to #about, Software craft to #role-2018, Product engineering to #role-2021, Leadership to #role-2023.

Mobile390x844: all eight object views inspected. Final captures show the four tighter monitor views and the larger notebook with undistorted text. At320x740, Requirements board and Shared table fit; document width320, workshop canvas280x320 CSS /560x640 pixels. At390px the canvas is350x320 /700x640. Three board stages are selectable; manual Shared plan stays selected across the subsequent check. Reinspection starts Before and automatically reaches Visible progress. Tablet755x852 overview and chapter navigation checked. Final desktop-to-mobile resize with an active object view succeeds, and desktop viewport is restored.

An earlier HMR/resize check briefly showed an overview/blank canvas while object copy was selected. A fresh reload resolved it; the final clean resize/object-selection check did not reproduce it. Root cause is not established; retain this as a development-session observation rather than claiming a demonstrated rendering bug was fixed. No warning/error console entries were captured in the final checks. Reduced-motion behavior, WebGL-failure fallback and listener/resource cleanup were reviewed in source only. Physical iOS/Android, assistive-reader, forced fallback/reduced-motion runtime, hosted behavior and performance remain unverified.

Maintained Node22.23.5 typecheck passes after the final source changes. The freeze manifest amends only the reviewed scene hash; the maintained45-file freeze verification passes. No full production build, dependency change, Git mutation or deployment. Evidence: .local/qa/workshop-end-to-end-2026-11-14/, including desktop-board-final.png, desktop-drafting.png, mobile-study.png, mobile-development.png, mobile-application.png, mobile-connected.png, mobile-review.png, mobile-drafting.png, mobile-320-board.png, mobile-320-table.png and tablet-overview.png.

Reused serverPID25325 at127.0.0.1:3175 (IPv4; no IPv6 listener observed) and existing user Chrome tab329647565. No temporary tabs, servers or additional build directories created. Viewport override reset; corrected board remains open for review. Disk732GiB before and after, no deletion. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove after preview/continued use ends, owning server stops and active process/open-file consumers are ruled out. QA captures remain local review evidence.


## Open workshop structure — revision 22

Owner authorized the building refinement after asking whether its structure should change. Preserve the portrait hero and the workshop placement after it; retain the ground-floor education foundation and one connected upper floor for the same-company career.

### Implemented

- Opened the cutaway fronts by removing repeated front posts, lintels and roof beams crossing the exhibits.
- Reduced the partial rear roofs and simplified side window framing while preserving roof fading.
- Connected the ground-floor study areas with a shared rear wall and floor; retained two outer supporting piers.
- Shortened the upper room dividers and introduced restrained sage, slate and sand threshold inlays, split around the stair opening.
- Reduced foreground planting to improve sightlines to the drafting bench and stair.
- Preserved all room/object interactions, camera targets, native reading content and corrected screen/document texture proportions. No personal product identities added.

Only `src/lib/atelierScene.ts` changed among the 45 frozen inputs; the other 44 hashes match revision 21. Previous source is retained at `.local/source-snapshots/workshop-open-cutaway/atelierScene-before.ts` for design rollback/review.

### Actual localhost verification

Reused the existing static portfolio at http://portfolio.localhost:3175/#workshop (PID25325, IPv4 127.0.0.1:3175; no IPv6 listener observed). No new server or browser tab was created. Existing user Chrome tab329647565 was left showing the desktop overview.

- Desktop1512x807: overview, four rooms and all eight object selections inspected; sequential chapter navigation and return to overview checked. Screens, notebook and requirements board retain their proportions with no newly obstructive front framing.
- Mobile390x844: overview, four rooms and all eight object views inspected; chapter/object navigation brings the scene into view below the header. Canvas350x320 CSS pixels /700x640 drawing pixels; document width390 with no horizontal overflow. Native reading content remains available.
- Mobile320x740: overview and requirements-board close-up fit; document width320. All seven camera controls measure44x44. Rotation, tilt, zoom and reset operated successfully; zoom100 to120 to100 observed.
- Final browser error log was empty. Maintained typecheck passed under Node22.23.5.

Saved evidence: `.local/qa/workshop-open-cutaway/desktop-overview.png`, `desktop-board.png`, `desktop-study.png`, `mobile-drafting.png`, `mobile-board.png`, `mobile-320-overview.png`, and `mobile-320-board.png`. The early `desktop-drafting.png` capture has unsuitable scroll framing and is not accepted visual proof; `desktop-craft-room.png` is partially header-clipped. Other object checks were visually inspected during the browser session rather than saved as separate evidence files.

This is local responsive-browser verification, not physical iOS/Android, hosted, performance, forced WebGL-failure, reduced-motion or assistive-reader certification. Owner visual acceptance remains separate.

### Working-output handoff

No new compiler directories, production build, Git mutation, dependency change, push or deployment. Disk headroom measured732GiB and memory-pressure free percentage83 before work. No output cleanup performed because the existing preview remains requested and active. Retain `/Users/danny/Projects/dnyaneshwar-portfolio/.next` for that preview and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` for ongoing verification; remove only after continued use ends, the task-owned server stops and active consumers are ruled out. Source rollback and QA evidence above remain local review material, not compiler caches.

Revision22 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset files.


## C-DAC transition — revision 23

Owner requested that the staircase represent C-DAC and land in the actual IT career. Added a ninth inspectable object, C-DAC staircase, available from overview and Foundations through the scene hotspot and native object choice. The close-up frames the stairs; its story connects Mechanical Engineering, Advanced Computing at SunBeam (February–August 2018) and Software Engineer at Relfor (September 2018). “Enter my IT career” opens the Software craft room. Ground-floor course board and overview guide now identify C-DAC. Explicit room membership replaces paired-index assumptions so the ninth object does not change the eight existing object destinations. Portrait hero and upper-floor same-company structure preserved.

Actual static localhost checks at http://portfolio.localhost:3175/#workshop, no tenant/backend: desktop1512x807 and mobile390x844 staircase hotspot/close-up, native story and transition into Software craft; narrow320x740 native staircase selection, readable story, return to Foundations and document width320 verified. Desktop restored and existing user tab329647565 retained showing staircase. No warning/error entries in final browser log. Typecheck passed under Node22.23.5. Existing object-room mapping, raycast filtering and camera reset reviewed in source; this focused pass does not repeat all eight prior object journeys or certify physical devices, performance or hosted behavior. Screenshot: .local/qa/workshop-cdac/desktop-staircase.jpg.

Two frozen source inputs changed; other43 hashes remain unchanged. No new server, temporary tab, dependency, build directory, production build, Git mutation or deployment. Reused existing PID25325 at127.0.0.1:3175; no IPv6 listener observed. Free disk731GiB and memory-pressure free percentage77 checked before validation. No output deletion: retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove after continued use ends, server stops and active consumers are ruled out. Screenshot remains local review evidence.


## Warm workshop and application reveal — revision 24

Owner selected the first warm personal-house reference and requested a meaningful reveal, preserving the previous portrait hero and C-DAC staircase. Adapted the existing real-time cutaway with warmer plaster/timber, a curved outer wall with an arched niche, partial timber soffits, courtyard seating, small globe lights and a branching tree. This remains a procedural interactive illustration, not a photorealistic reproduction of the reference. Ground-floor foundations and the single connected upper career floor retain their meaning.

The Application screen now offers “Reveal the application layers”. Three proportioned panels separate into Interface, Service and Data, with short responsibilities and matching native explanatory text. Close/reopen and chapter/object changes reset the reveal. Camera framing follows the reveal; resource disposal and existing reduced-motion handling are preserved. No product identities, unsupported career claims or dependencies added.

### Actual localhost coverage

Reused http://portfolio.localhost:3175/#workshop, a static personal portfolio with no tenant/backend. Existing server PID25325, IPv4 127.0.0.1:3175; no IPv6 listener observed. Existing user Chrome tab329647565 retained.

- Desktop1512x807: overview and all four room views visually reviewed; application reveal close/reopen checked. Rotate left/right, tilt up/down, zoom in/out and reset exercised.
- Mobile390x844: all nine objects inspected (drafting bench, study desk, development desk, review notebook, application screen, connected workbench, requirements board, shared table and C-DAC staircase). Staircase transition into Software craft verified. Shared-plan board stage and application-layer reveal readable.
- Mobile320x740: shared table and three-panel reveal fit, document width320 without horizontal overflow; seven camera controls measure44x44. Settled camera framing reviewed rather than treating transition frames as final.
- Final maintained typecheck passed under Node22.23.5. Only three workshop source hashes changed; other42 frozen inputs, including portrait hero and resume, unchanged.
- One earlier development HMR useEffect dependency-array warning remained in the captured log; no new entry after fresh reload. A black background-tab capture resolved when the portfolio tab was foregrounded; the visible fresh page rendered correctly.

Saved review captures: .local/qa/workshop-warm-reveal/desktop-reveal.png, mobile-reveal.png and mobile-320-reveal.png. desktop-overview.png shows the heading and overview but its lower scene edge is outside the viewport; use desktop-reveal.png as the complete interaction evidence. Native mobile reading content remains available. Physical iOS/Android, hosted performance, forced WebGL failure, reduced-motion runtime and assistive-reader certification were not performed. Owner visual acceptance remains separate.

### Working-output handoff

No new server, tab, dependency, build directory, production build, Git mutation, push or deployment. Temporary viewport override reset. Free disk731GiB and memory-pressure free percentage84 measured before work. No generated output deleted because the existing requested preview remains active. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for this preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove after continued use ends, owning server stops and live process/open-file consumers are ruled out. Source snapshots in .local/source-snapshots/workshop-warm-reveal and QA captures remain local review material.

Revision24 final maintained freeze verification passed: all45 source, configuration and runtime asset inputs.


## Repeat workshop cross-check — November 14, 2026

No application source changes. Revision24 freeze check passed again for all45 maintained inputs. Reused the actual static portfolio at http://portfolio.localhost:3175/#workshop (no tenant/backend), existing PID25325 on IPv4127.0.0.1:3175 and user Chrome tab329647565. No IPv6 listener observed; free disk approximately729GiB.

- Desktop1512x807: application reveal open/close and reset on switching to Connected workbench; Foundations drafting/study objects; Escape return and focus; zoom maximum200% and minimum80% with corresponding disabled controls; rotation, tilt and reset; final Overview restored.
- Mobile390x844: C-DAC staircase to Software craft, development desk, review notebook and application reveal. Open/closed reveal section height stayed exactly1572.5390625px. Canvas350x320; document width390 with no horizontal overflow.
- Mobile320x740: reveal, Requirements board Shared plan/Visible progress and Shared table; camera rotation/tilt/zoom/reset. All seven controls44x44 and within viewport. Document width320. Escape returns object to room; Home returns chapter navigation to Overview.
- All nine objects visited across this pass, not every object at every width. Small board text has matching readable native captions. Final browser warning/error log empty. This pass covers responsive Chrome emulation, not physical devices, hosted performance, forced WebGL failure, reduced-motion runtime or assistive-reader certification.

Evidence: .local/qa/workshop-warm-reveal/cross-check-desktop.png (complete overview scene and story) and cross-check-mobile-320.png (application reveal). Temporary viewport override reset; user tab retained showing desktop Overview. No new server, tab, compiler directory, production build, Git mutation or deployment. No cleanup while requested preview remains active: retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for that preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing verification. Review/remove after preview use ends, owning process stops and no other live consumers are confirmed. Captures remain local review evidence.


## Courtyard story refinement — revision 25

Owner authorized the researched creative revision end to end after finding the building structure unsatisfying. The workshop now uses a full-width scene with one concise story below. The upper leadership room turns around the courtyard to form an L-shaped career floor; the ground-floor foundation and C-DAC staircase remain the educational bridge into six roles at one company. The portrait hero, milestone row, remaining portfolio and resume are unchanged. Only the three workshop source files are amended; the other42 frozen hashes match revision24.

Motion now belongs to specific objects: the mechanical wheel turns during inspection, C-DAC treads light in sequence, request/owner/deadline cards gather into the requirements-board story, and a request marker travels through the revealed Interface/Service/Data layers. Reduced-motion guards remain in source. These are illustrative artifacts, not employer architecture or additional career claims. No product names or founder positioning were introduced.

Actual review caught and fixed a foreground planter hiding the mechanical model, a rotated-room camera passing through a wall, and desktop reveal content starting under the sticky header. Room-local anchors keep cameras, labels and hitboxes aligned with the rotated leadership room. The planter was relocated, the leadership camera moved inside the courtyard, and object/reveal actions now position the canvas below the measured header on all widths. Repeated mobile text was removed.

### Actual localhost verification

Static portfolio at http://portfolio.localhost:3175/#workshop; no tenant/backend. Reused existing PID25325 at IPv4 127.0.0.1:3175, no IPv6 listener observed. Existing user Chrome tab329647565 preserved; no new tabs or servers.

- Desktop1512x807: overview, room selection including the leadership hotspot, requirements-board and shared-table close-ups, and application reveal inspected. All three revealed layers fit. Document width1512.
- Mobile390x844: all nine objects visited and visually reviewed: drafting bench, study desk, C-DAC staircase, development desk, review notebook, application screen, connected workbench, requirements board and shared table. Staircase action opens Software craft. Reveal fits; board Before/Shared plan/Visible progress controls and matching captions verified.
- Mobile320x740: shared-table view, all seven camera controls (rotate, tilt, zoom and reset), zoom readout and Escape return inspected. Controls44x44, within viewport and wrap4+3. Document width320.
- Tablet755x852: Foundations view, markers, two-column story and document width755 inspected.
- Fresh-page final browser warning/error log empty. Temporary viewport override reset; existing user tab left on Overview.
- Node22.23.5 maintained typecheck passed. Final45-file freeze check recorded below.

Screenshots: .local/qa/workshop-courtyard-story/desktop-overview.png, desktop-reveal.png, mobile-reveal.png and tablet-foundations.png. This is responsive Chrome verification, not physical-device/hosted performance certification. Forced WebGL failure, runtime reduced-motion and assistive-reader checks were not repeated; their existing handling was preserved in source. The workshop remains a real-time stylized illustration, not a photorealistic reference match. Visual owner acceptance is not inferred.

### Working-output handoff

No dependency changes, production build, Git mutation, push or deployment. Free disk approximately729GiB and memory-pressure free percentage81 checked before validation. No cleanup of active output: retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the requested live preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove once preview/verification use ends, owning server stops and process/open-file consumers are ruled out. .local/source-snapshots/workshop-courtyard-story retains the pre-change source for review; QA captures remain local evidence. No new compiler directory was created.

Revision 25 final maintained freeze verification passed under Node 22.23.5: all 45 source, configuration and runtime asset inputs.


## Workshop interaction cross-check — revision 26

Scope: focused actual-localhost workshop verification and corrections. Original portrait hero, courtyard architecture, C-DAC educational transition and career content preserved. Only VerticalAtelier.tsx changed; the other 44 frozen source/configuration/runtime assets match revision 25.

Corrections:
- Restore selected room, inspected object and application reveal when Fast Refresh recreates the WebGL scene while React state survives. Verified by selecting Product engineering, opening Application screen, revealing layers and triggering a comment-only source refresh; canvas and caption remained aligned.
- Requirements-board stage buttons now bring the canvas back below the measured sticky header. Previously browser scrolling could hide the board while showing its controls.
- Camera buttons use the same framing correction. At 320px, reset left the canvas top at 126.09px below the 110px header; canvas size 280x310px. Controls remain 44px and wrap 4+3.

Actual product: http://portfolio.localhost:3175/#workshop, static portfolio with no tenant/backend. Reused existing server PID25325 and user Chrome tab329647565. No new server or tab.

Coverage:
- Desktop 1512x807: Software craft development desk/review notebook, Product application reveal/connected workbench, Leadership board stages/shared table and final Overview visually reviewed. Settled scene top94px below header bottom78px. No document overflow.
- Mobile 390x844: fresh-page Foundations drafting bench, study desk and full C-DAC staircase reviewed; Enter my IT career opens Software craft. Application reveal fits all three layers. Review notebook selection/caption checked, but its attempted screenshot did not capture the notebook, so this pass does not add visual notebook proof at390px.
- Mobile 320x740: all seven camera controls exercised. Zoom limits80%/200% correctly disable their respective controls; reset returns100%. Escape returns object to room to Overview with chapter focus restored. Leadership Shared plan board and Visible progress caption checked. No document overflow.
- Final browser warning/error log empty. Viewport restored to1512x807 and existing user tab left on Overview. Screenshot: .local/qa/workshop-crosscheck-r26/desktop-overview.png.
- Maintained npm run typecheck passed under Node22.23.5. Freeze verifier result recorded after manifest amendment.

Evidence limits: an initial transient showed selected native content with an Overview canvas. A diagnostic refresh and subsequent fresh uninstrumented reload did not reproduce it; its root cause is not established. The separately reproducible Fast Refresh selection-loss case was corrected and verified. Not every object was checked at every viewport in this pass. No physical-device, hosted performance, forced WebGL failure, runtime reduced-motion or assistive-reader certification. No owner visual acceptance inferred.

Working output: approximately719GiB disk headroom checked before the lightweight validation; existing swap use approximately4.5GiB. No compiler fallback, heap escalation, production build, dependency change, Git mutation or deployment. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next for the active requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing verification. Remove only once preview/verification use ends, the owning server stops and no live process/open-file consumers remain. No new compiler directory created. QA capture remains local review evidence.

Revision26 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset inputs.


## Career-first workspace — revision 27

The owner requested meaningful years and experience titles in place of staircase/room metaphors, then authorized end-to-end implementation. This revision supersedes the courtyard and C-DAC staircase presentation. The original portrait hero, milestones, lower career/AI sections and resume remain unchanged.

The workshop now presents six chronological roles from the shared profile, in one evolving desk scene. Earlier chapters explicitly describe engineering perspectives rather than invented historical achievements. The current chapter demonstrates two owner-confirmed examples: the shared requirements workflow and independently delivered production OpenAI assistants. The AI delivery date is not asserted. No product names, client data, fabricated metrics or 40-direct-report claim are included. Education remains a native link.

Implementation: three workshop source files only; other 42 frozen inputs preserved. Native year tabs support arrows/Home/End, readable chapter titles and stable-height panels. Mobile puts the selected title above the illustration. Both employer examples have three manually selectable stages that update native copy and scene artifacts. Texture proportions match mesh proportions. Bounded rotate/tilt/zoom/reset controls retain 44px targets; WebGL loads near the viewport, renders on demand and disposes resources. Context-loss/initialization fallback retains the complete native story. Replaced the installed Three.js deprecated PCFSoftShadowMap constant with PCFShadowMap.

Actual localhost verification: http://portfolio.localhost:3175/#workshop, static portfolio, no tenant/backend. Reused existing server PID25325 and user Chrome tab329647565; no new server/tab. Desktop1280x900 and mobile390x844/320x740 reviewed. All six chapter selections and both three-step examples exercised. At390px the section height stayed1433.015625px across chapters; no horizontal overflow at390/320px. Mobile canvas displayed350x312 at700x624 backing resolution. Keyboard chapter navigation and all seven camera controls exercised; bounded zoom80–160%, reset100%, and disabled limits verified. All seven chapter/background anchors resolve; actual current-career link reached#role-2026 with target top103.84px. Corrected desktop year baseline alignment and mobile title placement during verification. Temporary viewport override reset. Fresh reload after the shadow fix produced no new warning/error entries (one earlier deprecated-shadow warning remained in the session log).

Maintained Node22.23.5 typecheck passed. Freeze result recorded below. Screenshots: .local/qa/workshop-career-r27/desktop.png and mobile.png. These are actual Chrome responsive checks, not physical-device or hosted-performance certification. Reduced-motion and WebGL failure paths were source-reviewed, not force-tested in this pass. The scene is stylized real-time illustration; photorealistic parity and owner visual acceptance are not claimed.

Retention: /Users/danny/Projects/dnyaneshwar-portfolio/.next remains in use by the requested preview; /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo supports continuing verification. Remove generated outputs only after preview/verification ends, the owning server stops and no live process/open-file consumers remain. /Users/danny/Projects/dnyaneshwar-portfolio/.local/source-snapshots/workshop-career-r27 retains three pre-change source files until this revision is accepted or superseded; QA screenshots remain local review evidence. No new compiler directory, dependency change, production build, Git mutation, push or deployment. Approximately720GiB free disk checked before validation; no cleanup was needed or performed on active outputs.

Revision27 final maintained freeze verification passed under Node22.23.5: all45 source, configuration and runtime asset inputs.


## Restore explorable workshop — revision 28

The owner explicitly rejected revision27 because it replaced the intended explorable workshop with an experience journey. Restored the exact three revision26 source files from .local/source-snapshots/workshop-career-r27 after verifying both current and snapshot hashes against revision27 before/after records. No concurrent source changes were overwritten. The portrait hero and other42frozen inputs remain unchanged. Revision27 is superseded, not the accepted creative direction. Continue from the architectural/object exploration model; do not substitute another career timeline. Existing preview .next and tsconfig.tsbuildinfo remain retained for ongoing preview/verification, until the server stops and continued use is ruled out. No new server, build directory, Git mutation or deployment.


Revision28 verification: the three restored workshop files match the revision26 snapshot byte for byte. Maintained Node22.23.5 typecheck passed. Actual localhost desktop1512x807 inspection confirmed the restored courtyard building, room/object exploration controls and retained portrait hero. Screenshot: `.local/qa/workshop-revert-r28/restored-workshop.png`. This is rollback verification, not a new exhaustive mobile certification.

Clarification to the restoration scope above: this rollback changed only the three workshop sources. The full freeze check detects independent concurrent edits in `src/components/ParticleSignature.tsx` and `src/components/ParticleSignature.module.css`; those edits were preserved and their manifest hashes were not amended. Accordingly, the global freeze check is not currently passing. No new server, tab or generated build directory was created. Existing `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `/Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo` remain for the active preview; review removal after that preview ends, the server stops and live consumers are ruled out. QA screenshots and source rollback snapshots remain retained evidence, not disposable compiler caches.


## Meaningful rooms, preserved building — revision 29

Owner scope: keep the building and portrait hero as they are; make existing rooms meaningful through actual years, titles and work examples. Revision27 remains rejected. This change updates only VerticalAtelier.tsx, VerticalAtelier.module.css and atelierScene.ts. Building geometry, camera targets and existing reveal interactions are preserved.

Ground floor identifies Mechanical Engineering (2013–2017) and Advanced Computing at SunBeam (February–August2018). The staircase marks the transition to Software Engineer in September2018. The connected upper floor retains three rooms: 2018 Software Engineer / 2019 Associate Product Developer; 2021 Senior Software Engineer / 2022 Senior Product Developer; 2023 Project Lead / 2026 Engineering Manager. Native room controls expose full titles and years; shorter projected markers preserve scene readability. Role details link to the selected object's actual role.

Screens/notebook contain explicitly illustrative engineering examples: input validation, review questions, service boundaries and application layers. The requirements board uses the owner-confirmed meetings/Excel-to-shared-workflow example. The shared table switches between confirmed cross-team coordination and independent delivery of two production OpenAI tool-calling assistants. AI delivery is not assigned an unconfirmed year. No product names, customer data, invented metrics or direct-report claims are added. Native copy remains readable independently of canvas text. Example changes update the existing paper material without moving the camera or changing panel height.

Actual localhost verification: http://portfolio.localhost:3175/#workshop, static personal portfolio, no tenant/backend. Reused server PID25325 and user Chrome tab329647565; no new server/tab. Desktop1512x807 and mobile390x844 covered all four rooms and all nine object selections. Visually reviewed study/code/review/service/application screens, requirements board and both table papers. Application reveal and board stages remained functional. At390px the canvas displayed350x367 with700x734 backing resolution. Table switching preserved section height1587.5625px and scrollY1784; desktop height1403.984375px and scrollY1320.5 also remained stable. At320x740, native room titles fit, document width stayed320px, all workshop controls were at least44px, application reveal and requirements board were readable, all seven camera controls worked and reset returned100%. Escape returned from object to room. Final warning/error log empty. User tab restored to1512x807 Overview.

Evidence: .local/qa/workshop-meaning-r29/desktop-overview.png, desktop-ai-example.png, mobile-320-rooms.png and mobile-320-layers.png. Browser screenshot output intermittently shrank after viewport/HMR changes despite correct measured DOM dimensions; explicit viewport clips captured correct output. One test-session sequence also showed blank canvas/clustered markers until fresh reload. Root cause is not established; fresh desktop/mobile loads rendered correctly. Do not label that transient fixed or claim physical-device, hosted-performance, exhaustive assistive-reader or WebGL-failure certification. Owner visual acceptance remains separate.

Final maintained Node22.23.5 typecheck passed. Reviewed source diffs confirm no geometry/camera-target changes. Freeze amendment covers only the three workshop files; independent ParticleSignature changes remain outside this task. No production build, dependency change, Git mutation or deployment.

Retention: existing /Users/danny/Projects/dnyaneshwar-portfolio/.next supports the requested live preview; /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo supports continuing verification. Remove only after preview/verification ends, owning server stops and live consumers are ruled out. No new compiler directory created. /Users/danny/Projects/dnyaneshwar-portfolio/.local/source-snapshots/workshop-meaning-r29 retains pre-change source for review/rollback until accepted or superseded; .local/qa/workshop-meaning-r29 retains actual browser review evidence. Approximately723GiB free disk observed before validation. No cleanup of active or unknown outputs was performed.

Revision29 final maintained freeze verification passed: all45 source, configuration and runtime asset inputs. The earlier independent ParticleSignature drift was no longer present at this final check; this task amended only its three workshop hashes and did not edit those hero files.


## Personal objects and course steps — revision 30

Owner requested Mechanical Engineering wording, direct personal meaning for generic notebook/validation objects, and technologies on the staircase. Preserved the courtyard structure, room arrangement, camera targets and portrait hero. Object labels and rendered papers/screens now identify Mechanical Engineering, Advanced Computing, Software Engineer, Associate Product Developer, Senior Software Engineer and Senior Product Developer with established dates. Confirmed internal-tools and production-AI examples remain product-anonymous; no invented early-role accomplishments or AI delivery dates.

The existing fourteen stairs now carry C++, OOP, DSA, Linux, SQL, Databases, HTML, CSS, JavaScript, Java, Web Java, C#,.NET and MEAN. Shared content in src/content/workshopLearning.ts supplies both the textured labels and an accessible native list. Stair detail connects February–August2018 study to the September2018 Software Engineer role. The owner supplied a mixed historical/current course overview; selected core subjects are owner-supplied context, not independent verification of the exact2018 syllabus, learning order or present proficiency. Newer React curriculum, module hours and program renaming were not applied. Display order is explicitly illustrative.

Actual localhost verification: http://portfolio.localhost:3175/#workshop, static portfolio/no backend or tenant. Reused existing PID25325 on127.0.0.1:3175 and user Chrome tab329647565. Desktop1512x863, responsive390x844 and320x740 checks reviewed education/staircase, role-object wording, native list fit and leadership/production-AI selection. At320px document width remained320 and course-list children fit280px. Native copy supplements small perspective lettering on mobile. Warning/error log empty. Default viewport captures after resizing could omit WebGL pixels; explicit viewport clips showed the same live scene correctly. No camera-invalid-state warning was observed in the temporary diagnostic, which was removed. This does not establish a browser-wide rendering guarantee, physical-device certification or owner visual acceptance.

Maintained Node22.23.5 npm run typecheck passed. Pre-amendment freeze comparison changed only the three intended workshop files; the new shared course-content file is the fourth input. No new server/build directory, dependency change, production build, Git mutation, push or deployment.

Evidence: .local/qa/workshop-meaning-r30/desktop-staircase.png and mobile-staircase.png. Retained /Users/danny/Projects/dnyaneshwar-portfolio/.next for the requested live preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for continuing typechecks; remove only after preview/verification ends, server stops and live consumers are excluded. .local/source-snapshots/workshop-meaning-r30 retains the three prior sources for review/rollback until accepted or superseded; .local/qa/workshop-meaning-r30 retains review evidence. Approximately724GiB free disk before work; no new compiler-cache directory or cleanup of active/unknown output.

Revision30 final freeze verification passed: all46 source, configuration and runtime asset inputs.


## Staircase sequential reveal — revision 31

The technology labels previously remained visible while only the tread lights animated. Labels now start hidden and fade in together with their own tread, bottom to top: 650ms lead-in, 240ms stagger and 220ms smooth fade. All fourteen remain readable after completion; selecting the staircase again replays the sequence. Leaving inspection hides the labels. Reduced-motion mode shows them immediately. The native course list remains available independently of the animation. Hero, building, camera targets and course content are unchanged.

Validation: maintained Node22.23.5 typecheck passed. Actual existing localhost preview at http://portfolio.localhost:3175/#workshop checked at desktop1512x863 and responsive390x844: initial hidden state, partial bottom-up reveal, all fourteen labels, replay, and return-to-room reset. Mobile document width390 equals viewport390; native list has14entries. Browser warning/error log returned no entries. Reduced-motion behavior was source-reviewed, not physically device-tested. Captures under .local/qa/workshop-reveal-r31 include desktop-middle.png, desktop-complete.png, mobile-middle.png and mobile-complete.png. Some rapid browser captures omit unrelated lower DOM content; the scene's partial/completed states are visible.

Only src/lib/atelierScene.ts amended in the46-input freeze manifest after checking that all other inputs match. No server, tab or compiler directory created; existing user tab329647565 retained for preview and temporary viewport override reset. /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo remain for the ongoing preview and verification. Review removal when the preview ends, its server stops and no live consumers remain. QA images are retained review evidence. No push, build or deployment.

### Follow-up cross-check — November 14, 2026

No implementation correction was needed in this scoped pass. Reused the actual localhost preview and user tab above. Desktop1512x863 hotspot entry showed the lower subjects first and unrevealed upper steps. Narrow responsive320x740 showed the same partial and completed sequence; all14native subject entries were present and document width remained320px. Mobile zoom reached140%, rotation remained responsive, reset returned100%, and the next-career action selected the2018–2021room with the correct titles. Returning to education and reopening the stairs replayed the sequence. Keyboard Enter activation was also exercised; its focus can scroll to the native object selector below the scene, so screenshot evidence of progressive timing uses the scene hotspot. Final browser warning/error log was empty. The46-input freeze verifier passed again; source is unchanged from the preceding passing typecheck. Reduced-motion remains source-reviewed only; responsive Chrome is not physical-device certification.

Review captures: .local/qa/workshop-reveal-r31-crosscheck/desktop-partial.png and mobile-320-partial.png. Viewport override reset and preview tab retained. No new server or compiler directory; the existing .next and tsconfig.tsbuildinfo retention/removal conditions above remain applicable.


## Personal object labels — revision 32

Completed the remaining generic wording cleanup requested by the owner. The existing role notebook and validation-screen objects already identify Associate Product Developer and Senior Software Engineer. Replaced generic task phrases on the senior-product screen and reveal with confirmed current software skills: React/Next.js, Node.js/APIs and MySQL/MongoDB. Native copy explicitly identifies these as current skills rather than attributing them to a dated project. Leadership selectors now name Shared requirements platform and Team coordination & AI delivery; the table selector names Production AI assistants. No product identities, invented achievements or delivery dates added. Hero, building geometry, camera targets and staircase sequence unchanged.

Validation: Node22.23.5 maintained typecheck passed. Existing localhost preview (127.0.0.1:3175, PID25325, portfolio checkout; static/no backend) checked in the existing user Chrome tab329647565 at1512x863 and responsive390x844. Verified senior role selection, technology reveal, shared requirements board entry and production-AI table selection. Mobile native labels wrap cleanly, reveal labels fit, and document width equals390px. Browser warning/error log empty. Physical devices not tested. Captures: .local/qa/workshop-labels-r32/desktop-layers.png, mobile-layers.png and mobile-work.png. Final source review shortened the screen column heading to Services to keep it clear of the existing connector. Only the two intended source hashes changed in the46-input freeze manifest.

No new server, tab or compiler directory. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains for the requested live preview, and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing verification; review removal after preview ends, server stops and live consumers are excluded. QA captures remain review evidence. Viewport override reset; user tab retained. Approximately725GiB available before work. No cleanup candidate selected, no build/push/deploy.


## Future checkpoint — November 15, 2026

Added a selectable “The next chapter” panel to the outward face of the upper-floor end wall. “Still learning. Still building.” accompanies a filled Now checkpoint, rising path, open Room to grow checkpoint and dashed continuation. The path traces once during inspection; native copy describes an aspiration to grow in applied AI and engineering leadership, not a completed achievement. The dedicated camera looks at the exterior face; the existing internal requirements board remains available. Portrait hero, courtyard structure, room history and staircase remain intact.

Actual localhost verification reused the existing portfolio server PID25325 at127.0.0.1:3175 and user Chrome tab329647565. Desktop1512x807 and responsive390x844/320x740 confirmed readable, unstretched wall artwork, native description, checkpoint selection, Back to room and Overview return. Existing shared requirements platform inspection still opens. Mobile document width equals viewport width at390px and320px. Browser warning/error log empty; viewport override reset. Physical devices and hosted deployment were not tested. Review images: .local/qa/world-checkpoint/desktop.jpg, mobile.jpg and mobile-320.jpg.

Node22.23.5 maintained npm run typecheck passed. Only VerticalAtelier.tsx and atelierScene.ts hashes amended in the freeze manifest. Concurrent ExperienceTimeline.tsx and ExperienceTimeline.module.css changes were preserved and excluded; the aggregate freeze verifier still reports those two paths, so this is a scoped verified change rather than a whole-site freeze certification.

No new server, tab, dependency, compiler directory, production build, Git operation or deployment. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains retained for the live preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for ongoing typechecks; review removal after preview/verification ends, the server stops and live consumers are excluded. QA images remain review evidence. No disposable output selected for cleanup. Free disk approximately731GiB; no cleanup performed.


## Checkpoint placement correction — November 15, 2026

The owner clarified that the checkpoint belongs in the open top-floor rear corner behind the meeting table, visible from the courtyard overview. Removed the outside-face placement and filled that rear gap with a wall and shallow supporting landing connected to the existing slab. The checkpoint faces the courtyard. Its picking target and inspection camera follow the new position; the close-up sits behind the table to avoid plant/chair obstruction. Lowered only the leadership overview marker to clear the checkpoint lettering. Existing interior requirements board, hero and career rooms remain. This supersedes the exterior-placement decision above.

Actual existing localhost preview checked at desktop1512x807 and responsive390x844: overview placement, checkpoint hotspot selection, clear mobile close-up/native copy, Back to room and Overview. Document width390px equals viewport. Browser warning/error log empty; viewport reset and user tab preserved. Node22.23.5 maintained typecheck passed. Updated only atelierScene.ts freeze hash; separate concurrent ExperienceTimeline.tsx and ExperienceTimeline.module.css changes remain excluded. No whole-site freeze certification. Evidence: .local/qa/world-checkpoint-location/desktop-overview.jpg and mobile-closeup.jpg.

No task-created server/tab/compiler directory or disposable build output. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains for the ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for verification; review removal after the preview server stops and continued use is ruled out. Review images retained. No push/deployment.


## Checkpoint clarity and navigation cross-check — November 15, 2026

Actual localhost review found three overview obstructions missed by the earlier placement check: the hanging lamp crossed the path, the corner roof covered the right of the panel, and the neighbouring senior-room label overlapped its left lettering after relocation. Moved the leadership pendant aside, fitted the complete panel left of the corner roof, and lowered the senior-room marker. Matching object picking/camera aim follows the adjusted panel. Checkpoint artwork no longer receives cast shadows, after a phone close-up exposed a shadow on the first words. Enlarged its small labels and tightened only the checkpoint phone framing for readable320px inspection. No other copy or geometry redesigned.

Verified the actual existing portfolio preview at http://portfolio.localhost:3175/ using PID25325 and user Chrome tab329647565. Desktop1512x807 and responsive390x844/320x740 reviewed overview/close-up lettering and nearby labels. Exercised room hotspot, checkpoint hotspot, native object control, keyboard Enter, smooth camera destination, rotation, tilt,120%zoom, reset to100%, Back to room and direct Overview return. Narrow page width equals viewport width. Final overview clears the complete message; focused text/path are unobstructed. Mobile still uses native descriptive text below the scene, since whole-building artwork is necessarily small. Browser warning/error log empty, viewport reset, user tab retained. These are responsive desktop-Chrome results, not physical-device or hosted certification.

Maintained Node22.23.5 typecheck passed against the final source. Only atelierScene.ts freeze hash amended. Separate concurrent timeline source/CSS changes remain excluded from this workshop amendment. Evidence: .local/qa/world-checkpoint-crosscheck/desktop-overview.jpg, mobile-390.jpg and mobile-320.jpg.

No new server/tab/compiler directory, build, push or deployment. Approximately731GiB free disk. No disposable build output created or selected for cleanup. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains retained for ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for typechecks; review removal after preview/verification ends, its server stops and live consumers are excluded. QA images retained for review.


## Whole-workshop finishing review — November 15, 2026

Coverage was expanded from the checkpoint to all four room selections and all ten selectable objects on the real localhost portfolio. Preserved the portrait hero, two-level courtyard, course staircase, career dates/titles and anonymous work examples. Reviewed the scene's illustration copy against the native descriptions: education is ground-floor study; six roles share Relfor's upper floor; the software reveal is explicitly current skills rather than a historical project stack; requirements/coordination/production AI use confirmed employer examples; the checkpoint remains aspirational. No product names or invented outcomes added.

Corrections: object-marker anchors now sit below reading surfaces instead of covering monitor, drawing and board lettering. Raycast targets still resolve the actual objects. Removed the redundant floating Request/Owner/Deadline cards after they crossed the board heading/footer at different camera angles; the three board stages and their existing automatic progression remain. Phone Mechanical Engineering now frames the drawing directly, keeping the upper slab clear of its title. Phone requirements-board framing is larger and closer, behind foreground furniture. Notebook and coordination/AI paper cameras are more upright, with compatible tilt limits, reducing perspective compression. Selected papers, board, screens and checkpoint retain readable native text below the scene. Whole-building lettering remains small on phones; inspection and native copy are the reading destinations.

Actual coverage, static portfolio/no backend: reused PID25325,127.0.0.1:3175 and existing user Chrome tab329647565. Desktop1512x807 reviewed each room, Mechanical Engineering, Advanced Computing, all four software-role objects, the staircase, layered reveal/open/close, requirements-board stages, coordination paper and checkpoint. Responsive390x844 reviewed each room and every object, including the AI-applications paper switch, board stages and layer reveal. Narrow320x740 rechecked the changed drawing, board and paper framing, AI page, checkpoint and native text wrapping; page width equals viewport. Exercised room/object hotspots, native selectors, camera rotation/tilt/120%zoom/reset, Back to room and Overview return. A final unchanged paper view survived desktop-to390px-to-desktop resizing. Physical devices, other browsers, hosted deployment and owner visual acceptance are outside this evidence.

During live edits/resizing some captures showed blank scene pixels while DOM/controls remained. Temporary camera diagnostics showed finite camera/projection data and no JavaScript errors; settled entries/reset and the final same-object resize pass rendered correctly. Diagnostics were removed. This does not establish a browser-wide rendering guarantee; the stable final captures are retained alongside earlier review captures rather than treating transient captures as successful proof. Final browser error log empty.

Maintained Node22.23.5 typecheck passed against final source. Only src/lib/atelierScene.ts amended by this pass. Existing timeline edits were preserved; their owning baseline amendment appeared during this review, so the final freeze check uses the current manifest and updates only the reviewed atelier hash. Evidence: .local/qa/workshop-final/ contains room/object captures; final confirmed examples include desktop-room-first-final.jpg, desktop-room-senior-final.jpg, desktop-room-lead-final.jpg, desktop-board-final.jpg, desktop-coordination-final.jpg, desktop-overview-final.jpg, mobile-320-board.jpg, mobile-320-ai.jpg, mobile-320-mechanical.jpg and mobile-320-checkpoint.jpg. Earlier captures document findings and are not all final-state evidence.

No new server/tab/compiler directory, dependency, production build, Git operation, push or deployment. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains retained for the requested ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for typechecks; removal review after preview/verification ends, the server stops and live consumers are excluded. QA captures remain review evidence. Approximately731GiB free disk; no task-created disposable build output to clean. Viewport override reset and user tab left on the overview.

Final freeze readback: the reviewed atelier hash matches. Concurrent src/app/page.module.css and src/components/PageMotion.tsx edits appeared before final readback and were preserved/excluded; aggregate freeze therefore remains open for those two paths. The passing typecheck is the dated final-atelier checkpoint, not certification of subsequently moving unrelated source.


## Final mobile acceptance and workshop freeze — November 15, 2026

Owner explicitly requested a final mobile check followed by a workshop freeze. No application source changes were needed in this pass. Reused the actual localhost static portfolio (PID25325,127.0.0.1:3175; no tenant/backend) and existing user Chrome tab329647565.

At390x844, checked all four room selections and all ten objects: Mechanical Engineering, Advanced Computing, course staircase, Software Engineer, Associate Product Developer, Senior Software Engineer, Senior Product Developer, shared requirements board, coordination/AI paper and future checkpoint. Reviewed default views and120%zoom on each object, with100%reset. Exercised each room's return through Back to room/Overview, direct Overview, reveal open/close, board Before/Shared plan/Visible progress and coordination/AI page switching. Selected reading surfaces showed no new blur, stretched texture or overlapping labels/props. Zoom intentionally crops some surrounding furniture/frame; the reviewed text remains within the reading view at120%. Whole-building lettering is not intended as the phone reading view; inspection and native descriptions remain available.

At320x740, checked room controls, layered reveal, native text wrapping,80%overview zoom-out, rotation/tilt and100%reset/overview return. Camera controls measured44x44px; document width320px equals viewport320px. This supplements the preceding320px drawing/board/paper/checkpoint checks. Browser warning/error log empty. Viewport override reset and user tab preserved. Physical phones/other browsers/hosted deployment not certified. Final mobile captures retained in .local/qa/workshop-mobile-freeze/ (13named views).

Freeze: docs/design/frozen-baseline.manifest.json sectionFreezes.workshop records FROZEN_LOCAL and SHA-256 snapshots for VerticalAtelier.tsx, VerticalAtelier.module.css, atelierScene.ts, workshopLearning.ts and profile.ts. All five match the previously verified baseline; prior final-source typecheck remains applicable because source did not change. Preserve this accepted workshop composition and interactions unless the owner requests a workshop change or an evidenced defect requires correction. Shared layout/motion/tokens/fonts/packages remain shared dependencies; changes that affect this section require responsive revalidation. No unrelated source hashes were absorbed. The whole-site verifier separately reports current page.module.css drift; that is not a failed workshop-source freeze.

No new server/tab/compiler directory, dependency, build, push or deployment. Existing /Users/danny/Projects/dnyaneshwar-portfolio/.next remains retained for ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for verification. Review removal after preview/verification ends, server stops and continued use is ruled out. QA captures retained for review. Approximately731GiB free disk; no new disposable build output created or selected for cleanup.


## Management-led copy amendment — 15 November 2026

Owner explicitly reopened professional wording after the workshop freeze. The meeting-table object is now Coordination & delivery / Development, design and support. Its native text names sales/client coordination and keeps AI applications as selected examples. The next-chapter aspiration leads with engineering leadership and useful team delivery, with AI where it adds value. No scene texture, geometry, years, role titles, camera, object meaning or interaction changed. Shared profile positioning follows the same owner request.

Affected native descriptions and meeting-table object inspected on actual localhost at1512px and390px; checkpoint description and return to overview inspected at390px. No copy clipping in these views. Previous all-room/all-object freeze evidence remains separately dated; this pass does not recertify physical devices or hosted rendering. Content hashes amended in the existing section freeze. Evidence:.local/qa/management-content/.


## Management content cross-check and responsive marker fix — 15 November 2026

No wording or factual change was needed. Shared homepage/resume/metadata remain management-led: development/design/support, delivery planning, sales/client coordination, process improvement, with full-stack and AI experience retained. Resume PDF is one page;52name/role/focus/profile/skill/career fields match source; actual HTTP PDF bytes match972f2e9598a56967f3c28f87d31156771754445fd8e911d69aae02ae78bf883c. No new employer claims, product identities or inferred hiring/budget/direct-report scope.

A responsive defect was discovered beyond the earlier fresh-mobile check: while the workshop was offscreen, shrinking desktop1512px to390/320px left room markers at old pixel coordinates, creating an804px document. Existing frame gating correctly paused WebGL, but marker positioning was coupled to that frame. Extracted the unchanged marker projection loops into positionMarkers; resize now updates DOM positions immediately after camera projection. Visible frames reuse it. No rendering while hidden/offscreen was added; geometry, camera easing, artwork and object facts stay frozen.

Actual localhost regression:1512→1280→768→390→320px changed copy fit; after fix768/320/1280/390px document widths exactly match viewport while scene remains offscreen. All4rooms and10native object descriptions selected at390px, no text clipping/document overflow. Projected coordination marker click, Team coordination/AI applications switching,120percent zoom/reset, back to room and overview pass. Native2026career→Resume→Back pass; Resume desktop/390/320px copy fits. Normal Node22.23.5 typecheck passes. Screenshots and measured arrays:.local/qa/management-cross-check/. Existing full-scene visual/physical-device/hosted boundaries remain; this is a focused resize/content regression review.

Only src/lib/atelierScene.ts source changed in this pass. Existing frozen hashes amended for this confirmed defect; previous content and every other input retained. ExistingPID25325/127.0.0.1:3175 and user tab329647565 reused. No new server/tab/compiler directory, production build, Git action or deployment. Retain exact /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo for the requested continuing preview/typechecks; remove only after preview use ends, owned processes stop and no other live consumer remains. Source snapshot/QA evidence retained for review. Free disk737GiB before pass; no cleanup performed.


## Next-chapter direction statement — 15 November2026,revision40

Owner shared a thought about AI broadening technology choices and authorized the proposed grounded wording. The selected The next chapter object now shows: “AI expands what I can build.” Supporting copy: “My foundation is understanding systems, making thoughtful technical decisions and taking responsibility for delivery.” Closing line: “I keep learning the technologies the work calls for.” This expresses personal direction; it does not claim mastery of every technology, unlimited AI capability, an employer outcome or longer AI tenure. The hero, managerial positioning, resume/PDF and product/privacy boundaries are unchanged. The wall retains Still learning/Still building and its rising checkpoint path. Only the object’s native title/body/detail in VerticalAtelier.tsx changed; all other50 frozen inputs match.

Actual localhost1512×807 desktop and390×844/320×740 phone checks: complete copy present, no clipping/horizontal overflow/italic text; native contact link reaches#contact, browser Back retains inspection, Back to room restores the lead/manager room, Back to the whole story restores Overview. No camera/geometry/interaction modifications. Maintained Node22.23.5 typecheck passes. Evidence:.local/qa/next-chapter-direction/desktop.jpg,mobile-320.jpg and before source. Scoped freeze amended torevision40. This is responsiveChrome verification, not physical-device or hosted certification.

Reused existingPID25325,127.0.0.1:3175,checkout /Users/danny/Projects/dnyaneshwar-portfolio and user Chrome329647565. No new server/tab/builddir, PDF generation, package, Git mutation, push or deployment. Retain exact /Users/danny/Projects/dnyaneshwar-portfolio/.next176MiB and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo196KiB for requested continuing preview/typechecks; review/remove after preview use ends, owned processes stop and no other consumer remains. Source snapshot/screenshots are review evidence.733GiB free before pass; no cleanup.


### Fresh final cross-check — 15 November 2026

Frozen workshop preserved. Actual existing localhost:4rooms/10objects at1512/390/320px, all7camera actions across4rooms desktop/mobile, narrow zoom cap/reset, projected markers, software reveal/close,3board stages, coordination/AI destinations and nested returns checked. No measured clipping; textured-object captures reviewed. Tablet checkpoint fits. Details, exact evidence limits, diagnostic-versus-direct-pointer history and live-output retention:design-qa.md, Final desktop/mobile navigation and world cross-check. No source/scene change or new freeze revision.


## Cat clearance and world controls — revision48
Owner explicitly authorized overlap correction and simpler desktop/mobile room controls. Preserve hero and courtyard scene. Cat rests in clear space and fades around content on scrolling;native input and motion guards remain. World navigation uses five48px destinations,one desktop/two mobile rows;exact dates/titles stay in selected-room details. Building pins reveal full labels on desktop hover/focus. Only four component/style inputs amended;no professional-claim changes. Actual20object navigation views,eight widths,camera/keyboard/theme/native ResumeBack,typecheck and56-file freeze pass. Full evidence/limits:design-qa.md,Cat clearance and compact world controls.


## Direct checkpoint wall entry — 15 November 2026, revision53
Owner reported that the Next chapter wall opened the generic Lead & manager room/requirements-board angle. Reproduced with an actual canvas click from Overview: room selected, no checkpoint inspection. The existing dedicated checkpoint camera worked only after selecting that room/object separately. The defect was Overview's object pick filter admitting only the staircase, plus the inspector only entering the staircase's owning room.

Enable existing checkpoint target9 alongside staircase8 from Overview. Inspector resolves the selected object's owning room before inspection. Overview's native object choices include The next chapter for keyboard/fallback access. No additional overview scene pin, duplicate room control, building geometry, artwork, camera framing or factual copy change. The requirements board remains object6 and its own distinct view.

Actual reused localhostPID81648/127.0.0.1:3175, isolated IAB: direct wall click1280×720 and settled native wall tap390×844 both open The next chapter/AI expands what I can build. A first mobile coordinate attempt used a screenshot captured during scroll/camera transition and landed on the room; fresh settled screenshot coordinates then verified the intended wall. This was not counted as wall success. Readable default close-ups inspected at1280/390/320, light/dark, with0mobile document overflow. Back to room returns Lead & manager; Overview returns full scene; Overview native object Enter opens checkpoint. Rotation/tilt/120%zoom/reset smoke retains checkpoint; requirements board independently opens2026 Engineering Manager; Overview staircase and two Escape returns still work. Maintained Node22.23.5 typecheck passes. Only two reviewed runtime hashes amended, including their workshop section records. Responsive browser evidence is not physical-device or hosted certification.

Evidence .local/qa/checkpoint-own-view: before-source, before overview/wrong destination reproduction notes, actual desktop/mobile checkpoint captures and acceptance.json. Earlier immediate-transition screenshots are diagnostic, not settled camera proof. Shared preview and existing caches remain live; no new server, production build, Git mutation, push, deployment or provider action.


## Checkpoint click/return acceptance — 15 November 2026, revision53 unchanged
Read-only cross-check on existing actual localhostPID81648, isolated IAB. Native canvas wall clicks from settled Overview at1280×720,390×844 and320×740 each select The next chapter / AI expands what I can build and expose Back to room. At each width Back to room selects Lead & manager, then Overview returns the full scene. Desktop/mobile zoom/reset smoke retains the object view. Actual close-up captures inspected: wall heading, learning/building message, Now/Room to grow path and Back control are visually separate. Mobile room-return capture has distinct object plus markers; companion free overlay is intentional. At320px all7camera controls measure44×44 with0pair intersections and0document overflow. Both themes checked. Early transition/scroll capture states are diagnostic; settled captures used for visual conclusions. No physical-device or hosted certification.

58-input freeze passes; no source or manifest edits and no new compile/build necessary for unchanged source. Evidence .local/qa/checkpoint-final-crosscheck includes exact statuses,actual screenshots and acceptance.json. Reused existing preview, no new server/compiler directory. Final cleanup and console readback appended below.


## Coherent object exploration — reference-led refinement, revision54
Owner authorized the recommendations from higo.wtf. Reused its principle of one coherent visual metaphor rather than its road artwork, copy or product journey. Preserve the accepted hero, two-level building, all object geometry/artwork, camera framing, confirmed roles/work examples, character and themes. No new product traces, achievements, metrics or technology claims.

Diagnosis from actual baseline: pointer/focus feedback identified a room more strongly than a specific object; the primary action left the room for the next career chapter while there were still objects to read; labels could cross during moving camera transitions. New room/object caption names where the visitor is and which object is being considered. A restrained warm point light falls on the actual hovered/focused object; its shadow-free intensity fades out for inspection. Native object choices and projected hotspots share preview feedback. Single callback emits only when previewed object changes. Existing five room destinations remain unchanged; no additional HUD, progress score or persistent visitor tracking.

Each room now explores its actual objects before returning to that room. The staircase explicitly enters the2018Software Engineer object, retaining its course-to-career meaning. Senior Software Engineer precedes Senior Product Developer. Requirements board stages use confirmed first-person observation/build/visibility wording; equal three-line caption reserve avoids stage-height movement. Coordination/AI table switching brings the actual paper into view. Object/room pins stay hidden while camera framing settles, preventing transitional label crossings; native text choices/camera controls remain available. A current-view data attribute is cleared on scene disposal. New light uses existing render lifecycle and no shadow map, assets, timer or dependency.

Actual mobile visual pass found leading characters clipped after changing some native titles/eyebrows although container bounds were correct. Scope-corrected dynamic heading identity and natural pretty wrapping/word fallback; repeated Advanced Computing/Senior Software Engineer title changes and employer eyebrow now render fully. Earlier captures retain the observed issue; final corrected captures are separate.

Coverage on actual existing localhostPID81648,127.0.0.1:3175,in isolated IAB: all4rooms/10objects at1280×720 and390×844; inspected every captured reading surface. Eight responsive widths320/360/390/600/768/901/1280/1512 show0document overflow and no visible controls outside viewport. Native pointer preview and keyboard focus synchronize caption/object choice; camera-moving labels hide and return on settling. Tested primary chains for education/staircase/first roles, senior roles and board/coordination/checkpoint, return-to-room and Overview. At320×740/light: three board captions each68.25px, all7camera actions, both coordination/AI pages, visible paper after selection, direct checkpoint wall click, nested Back/Overview and keyboardHome/End. Software-layer reveal opens/closes on390px. Existing staircase subjects still reveal one by one; no texture changes. Maintained Node22.23.5 typecheck passes. Only3reviewed runtime hashes differ from revision53; other55inputs unchanged. Runtime screenshots/statuses and source recovery: .local/qa/world-object-craft. Browser emulation, not physical-device/hosted/formal accessibility/performance certification. Final history/console/cleanup readback below.


Revision54 final navigation/source readback: maintained typecheck passes after final table-page/heading/board-height edits.58-input aggregate freeze passes with only the3reviewed world files amended;hero/profile/resume/PDF/character and geometry/artwork remain unchanged. Actual native Resume route opens, browser Back returns exact URL/#workshop and settled1268px scroll; the world remounts in Overview, matching existing route behaviour (no new room-state persistence claim). Narrow AI-page selection now brings the actual paper into view; all3board captions measure68.25px. Fresh-page console and task closure appended after final capture.


## Specific Java course technologies — revision55
Owner correctly rejected Web Java as a technology label. Replaced that single shared course entry with riser label Servlets / JSP and native subject Java Servlets & JSP, using the Servlets/JSP topics already supplied with the course description. No new expertise, dates, technology list entries or production claims;14subjects and stair/reveal geometry remain unchanged. Both consumers read workshopLearning.ts,so the3Dtexture and accessible course list agree.

Maintained Node22.23.5 typecheck and58-input freeze pass;only the reviewed workshopLearning.ts hash amended. Actual existing localhost previewPID81648/native course list confirms the replacement and no Web Java. Initial background IAB animation was paused with the overview frame still visible; brought IAB into view for actual label inspection rather than treating that frame as final proof. Completed stair reveal visibly shows Servlets / JSP fitting its riser;390px list/width readback has0document overflow. Full-size1280px readback also verified. Evidence .local/qa/stair-java-label includes before-source and actual final captures. No camera/interaction/hero/content-scope expansion,build,Git,push or deploy. Final preview/tab cleanup below.


## Java only — revision56
Owner explicitly requested Java only. Consolidated the prior Core Java and Servlets/JSP subjects into one Java entry, shown once in shared course data and the native list.13course subjects now occupy the original14architectural treads,with the top tread left as the landing. Optional-label creation/animation is guarded so the unlabelled tread cannot dereference undefined. Existing structure,reveal cadence,other subjects and camera unchanged.

Maintained typecheck and58-input freeze pass;only workshopLearning.ts and the label-loop guards in atelierScene.ts amended. Actual localhost native list confirms Java once and no Core Java/Web Java/Servlets/JSP. Screenshot .local/qa/java-only/course-list.jpg inspected. Console0warnings/errors. IAB's WebGL scene remained on its initial frame/camera-moving state during this run despite native controls/visibility;rendered updated riser animation is unverified here,so this pass does not claim a full3Dvisual check. Native list/source consistency is verified.

Task-owned IAB tab10 closed,viewport reset,prior visibility restored. Reused previewPID81648 remains. Retain exact /Users/danny/Projects/dnyaneshwar-portfolio/.next173MiB for ongoing preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo200KiB for continuing verification;review/remove after preview ends,owning processes stop and no other consumer remains. No task-created server/compiler directory,build,Git,push or deployment.


## Revision59 platform-object copy
The platform object now shares the clarified internal-work summary and visibility rationale from profile.internalWork. Its existing object-detail paragraph is shown above the board stages. Shared plan/Visible progress captions explain one requirement workflow. No scene textures,geometry,controls,cameras or other object content changed. Focused actual desktop/mobile/back/overview evidence in design-qa.md;prior full-world evidence remains dated.


## Physical requirements-board interaction — November16,2026, revision61

Owner approved one meaningful physical interaction after the Harshitr reference review. Existing requirements board gains a reusable top-hinged outgoing sheet and two brass clips; tap the inspected board or use existing stage buttons to reveal Before/Shared plan/Visible progress. Preserve hero,building,reading geometry,professional facts and existing stage content. No new section,dependency,texture per interaction or network request.

Maintained Node22.23.5 typecheck passes. Actual Chrome localhost1512x807,390x844 and320x740:all three stages,native keyboard activation,direct board tap,camera drag without changing stage,rapid latest-choice selection,zoom/reset,Back to room/Overview during turns and re-entry pass.320px all stage captions44px;zero measured document overflow or clipped native copy. Settled dark/light desktop and phone screenshots inspected;10actual consecutive turn frames captured. Current fresh console0warnings/errors. Reduced-motion snap/cancellation and resource disposal source reviewed;OS preference runtime emulation unavailable. Phone tests are responsive desktop Chrome,not physical touch-device certification. Not whole-world/hosted recertification.

One reusable geometry/material uses existing board textures. The old page lifts for700ms while the selected page remains flat underneath; rapid selections share the outgoing leaf and settle on the latest choice. No queued animation,stacked sheets or per-click asset allocation. Initial inspection snaps to its first page; room/object exits,hidden/offscreen transitions and reduced-motion changes cancel the leaf. Existing automatic stage progression and native accessible buttons remain. Direct tap uses exact board raycasting;movement above8px preserves camera drag without changing stage. Added concise Tap board to turn caption; no additional prose. Dynamic leaf excluded from static batching and disposed with scene resources.

Evidence: .local/qa/physical-board contains exact pre-change sources/manifest,actual settled desktop/phone captures,ten consecutive turn frames and acceptance.json. Background IAB18 remained on an old WebGL frame despite active DOM/camera state; switched to task-owned Chrome329648451 for actual visual proof rather than changing runtime to mask an automation limitation. Both temporary tabs closed;viewport overrides reset;initial hiddenIAB visibility and dark site preference restored. Shared user/other-task Chrome tabs preserved. No native globalChrome action was taken while another task used that app.

Reused existing shared previewPID81648/exec93463,127.0.0.1:3175,Node22.23.5/defaultTurbopack/existing2048MiB old-space;no new server,compiler directory,dependency,production build,Git mutation,push,deploy or provider call. Exactly2reviewed runtime hashes amended;other56inputs match revision60. Retain /Users/danny/Projects/dnyaneshwar-portfolio/.next173MiB for ongoing requested preview and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo200KiB for continuing checks. Review/remove only after preview ends,owning processes stop and no live/tooling consumer remains. Active outputs not cleaned;disk731GiB before,730GiB after. QA/source backups are retained review evidence.


## Courtyard palette — revision78, November18,2026
Owner explicitly rejects warm beige/brown/olive art. Native Three materials/textures/lighting now use cool stone, slate, pale ash and teal under neutral daylight. Workshop-specific dark/light backdrop and subtle glow match it; neighboring AI transition begins with the same tone. Geometry,cameras,interaction,professional facts,hero,resume and dependencies unchanged. All38fallback captures refreshed from actual live Chrome in boththemes,868×600,WebPquality88,1,252,992bytes;previousprovenance retained. Temporary pin/Back authoringCSS restored. Actual desktop4rooms/10objects boththemes,phone390allrooms/objects across themes,narrow320checkpoint/returns,native7cameraactions no-scroll,0console warnings/errors;typecheck and100-inputfreeze pass. Physical-device/hosted and newly induced fallback journey not certified. Evidence:.local/qa/palette-78/report.md;provenance:docs/design/world-stills-provenance.json. Retain existingPID2418preview,.next andtsconfig.tsbuildinfo untilpreview/tooling ends;no newserver/builddirectory/push/deploy.


## Room furnishings — revision 86

College, CDAC, development and leadership each have their own furnishings. Camera targets, selectable exhibits, building layout and career facts retain their established scope. Verified four rooms and ten object views at desktop and 320 px in Chrome, and all 38 refreshed fallback assets. [Review and scene captures](../../.local/qa/room-styling-86/report.md).

## Entering each room — revision 87

Five scene-specific close-ups make the furnishings visible on entry. Education opens in the College room, with a separate CDAC study control. The overview accepts direct clicks on the CDAC furnishings. Each education room remembers its camera independently, including when returning from Resume. The room lighting eases with the camera. Exhibit views use their independent reading setup. Off-frame object pins are hidden while their story controls remain available. Room stills match the refreshed live cameras in both themes. [Local verification and captures](../../.local/qa/room-vibe-87/report.md).

## Continuous workshop journey — revision 88

Previous and next lead through Overview, College room, CDAC study, First roles, Senior roles and Lead & manager, then a native link opens Experience. Room and exhibit travel ease from the current rendered frame, including after an interrupted move. The camera briefly pulls back on longer room crossings, and pans across the courtyard before settling. Room stops keep the same canvas position on short phone screens. Back to room keeps the scene in view and preserves the selected room and its view. Reduced motion skips timed travel and scroll easing. [Local checks and captures](../../.local/qa/workshop-journey-88/report.md).

## Returning through scroll and canvas — revision 89

Upward user scrolling restores Overview when the workshop title comes back into view. Scrolling controls the native page position as before. A click on open canvas or a double-click on non-interactive scenery backs out by one level. Exhibit picking and page turns take priority. Dragging the scene remains a camera action. [Local verification](../../.local/qa/workshop-return-89/report.md).

## Return gesture recheck — revision 90

The live canvas now uses current bounds on scroll and resize to decide when to resume. This fixed a repeatable desktop-to-phone resize sequence where room controls changed and the canvas held its previous frame. [Reproduction and retest](../../.local/qa/workshop-return-crosscheck-90/report.md).

## Exhibit links to case studies — revision 91

The requirements board leads to the matching stage of the internal workflow. The delivery table points to the shared plan and opens Applied AI on Act. Each link is a native fragment. Exhibit links skip the long smooth scroll so immediate browser Back restores the original offset. The board stage is held when the visitor follows a link. A per-entry exhibit snapshot retains the selected page and camera if the room changes before returning. [Local verification](../../.local/qa/workshop-case-links-91/report.md).

## Case-link history recheck — revision 92

On the matching exhibit history entry, the workshop corrects the scroll position only if native Back lands away from the original exhibit offset. A keyboard-activated link receives focus again on return. [Browser verification](../../.local/qa/workshop-case-recheck-92/report.md).

## Scroll-driven workshop tour — revision 105

Native scrolling blends eight views on the live canvas. The camera opens on the courtyard, visits the college room and CDAC study, follows the illuminated stairs through the first software and senior roles, enters the manager’s room, and returns to the courtyard. Shorter transitions on phones keep the tour compact. Clicking a room, exploring an object, or dragging the scene hands over the camera and releases the remaining scroll distance. Resume tour continues from the current page position. Manual room and object controls remain available with reduced motion, on short screens, and with still views. [Local verification](../../.local/qa/workshop-scroll-tour-105/report.md).

## From the manager’s room to Internal tools — revision 106

The requirements board brightens as the camera settles in the manager’s room. See the workflow opens the Internal tools story from that tour stop, the closing courtyard, and the manual manager view. Browser Back returns to the same tour position and restores focus for keyboard visitors. [Local verification](../../.local/qa/workshop-workflow-106/report.md).
