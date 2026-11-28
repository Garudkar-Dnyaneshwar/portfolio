# UI, UX and motion refinement

## Engineering manager notebook refinement — November 12, 2026

The user asked for a fresh evaluation against other portfolios and a more distinctive engineering-manager identity. The evidence-led choice is to expose decision-making rather than add decorative motion or unsupported case studies. The new Approach replaces the three generic principles with three explicitly illustrative decision notes (delivery, alignment and applied AI). Each has a situation, question, next move, trade-off, semantic branching diagram and a concrete handoff artifact. These are original proposed professional-perspective drafts, not actual employer projects, achievements or verified management duties.

Native radio inputs and CSS :has selection work without client JavaScript; only the selected article is visible/accessibility-exposed. All three grid-overlaid articles reserve the largest natural height, with no fixed clipping or scroll manipulation. Selection fades for200ms and respects reduced motion. Phones use compact48px category controls; desktops show the full situation. Browsers without :has get all three articles as a readable stack without nonfunctional selector controls.

The six career chapters now have stable role-year anchors and a compact year index synchronized with the active narrative. The existing three milestone rows link to their exact chapters. The stack diagram now names its central purpose, “A complete user task”; no employer architecture is implied. The hero introduction focuses on technical choices, people and delivery. Corrected “Six roles later” to six roles total. Career dates, qualifications and resume/PDF facts remain unchanged. Preserved Three.js art, wave/pill navigation, native scroll, default capability loop, upright Inter and compact mobile hero actions. No new dependencies or provider calls.

### Reference findings and limits

Reviewed public sites November12,2026, using web text and actual browser views for Julie Zhuo, Maggie Appleton and Brittany Chiang. Will Larson and Jason Lengstorf were read through web sources. These are craft references, not a ranking or evidence of conversion/virality:

- [Julie Zhuo](https://www.juliezhuo.com/): explicit professional identity and a small set of substantive writing links. Adopt clear selection; do not copy founder positioning or published-work claims.
- [Will Larson](https://lethain.com/about/): leadership identity supported by specific writing and career context. Adapt the emphasis on reasoning, without inventing a publication history.
- [Maggie Appleton](https://maggieappleton.com/): visual explanation paired with personal thinking. Adapt explanatory diagrams instead of additional abstract decoration.
- [Brittany Chiang](https://brittanychiang.com/): readable career evidence, clear navigation and accessible structure. Keep professional facts easy to inspect; do not clone her layout or reuse assets.
- [Jason Lengstorf](https://jason.energy/): a distinct personal voice and flexible biography depth. Retain Danny’s professional employee audience and the requested continuous journey.

The Sanam web extractor was unavailable in this pass; the earlier accepted navigation review remains historical context. No external reference code, copy, assets or private-product source was imported. Public claims about market results or virality are not made. Actual local validation is recorded in design-qa.md.

## Current compact mobile actions

November12,2026. After the mobile preview, user said the button was too large. Below600px the hero actions are now48px tall and sized to their labels instead of stretching across the page.16px upright labels, reduced padding,28px arrow circle and16px document icon retain the existing design.390px fits both on one row with8px spacing;320px wraps naturally. Visible2px focus uses4px offset. Desktop dimensions and both destinations are unchanged. This supersedes the earlier equal-width/62px stacked-phone action treatment below.

## Current typography and upright-only rule

November12,2026. User requested a font-size check and prohibited all italic styling. Before measurements found an84px→56px hero-name drop at900/901px and46px→30px role drop. Replaced conflicting breakpoint sizes with four fluid Inter tokens: name44–84px, role26–38px, focus22–28px and section headings32–48px. Section headings share one scale; body text remains16–20px according to hierarchy. Meaningful metadata/playback are14px+, phone navigation15px and all44px+ targets retained. Resume actions both17px. Purely decorative counters may remain12px.

All elements and before/after pseudo-elements explicitly use font-style:normal. No italic/oblique source or semantic emphasis markup is present; do not reintroduce it. Original approved font/palette/layout/motion stay. SVG label sizes now compensate for viewBox scaling:18user units normally,22 below1100px and30 below900px. Their actual rendered glyph heights were measured at17px or greater across the checked widths, with every label inside the SVG frame. This avoids treating computed SVG font-size as final visible size.

Actual breakpoint, heading-fit, italic-style, resume and screenshot results are in design-qa.md. No copy, facts, dependencies, routes, PDF or deployment change.

## Current whole-page editorial rework

November12,2026. User said the overall page felt vibe-coded and asked for correction. Actual1440x1000 before captures found9015px total height,4252px career section, repeated large split headings and decorative geometric art in Approach, both education entries and Contact. These competed with the real career facts. Decision/provenance: .local/qa/editorial-rework/decision.md and docs/content-provenance.md.

The current page retains the name-first hero, custom Three.js sculpture, Inter/graphite/coral, reviewed wave/pill navigation, hero actions, career glow/entry and capability loop. Typography is calibrated down rather than replacing the approved font. Introduction and role drafts now use a first-person voice with verified transitions and clearly proposed working-approach copy. Career chapters have tighter minimum reading intervals, never fixed/capped content height. All six roles/dates/paragraphs remain.

The lower page replaces decorative reasoning/education/contact SVGs with typeset working notes, visible education records and direct ruled contact links. These removals supersede the earlier illustrated lower-page amendment below. The capability map stays because it explains the current selected mode. Its generic caption is removed. Section entrance/floating effects are removed; PageMotion now only manages in-view motion. Native career entry and hero resource fade remain. Unused SVG exports/styles were removed. No replacement stock art, invented project/results, new libraries, custom scrolling or public product traces.

At the same desktop viewport the result is7239px total, with career3404px, Approach636px, About612px and Contact568px. Responsive reading and relevant loop/nav/resume checks are documented in design-qa.md. Earlier sections below preserve history, not current instructions where superseded.

## Capability smoothness cross-check

November12,2026. User explicitly requested desktop/mobile loop verification with smooth switching and no page jump. The first loop kept scroll position stable but native disclosures snapped between their open heights. Added a scoped360ms intrinsic-size transition on ::details-content, a220ms content fade and360ms diagram-color transition. This preserves real details/summary semantics and uses feature detection for interpolate-size plus ::details-content. Unsupported browsers retain native switching. Guidance source: https://developer.chrome.com/blog/styling-details (native details transitions). No global size-interpolation setting, animation library or custom scroll handler is introduced.

The general reduced-motion selectors covered elements/before/after but not this pseudo-element. Explicit system and root-motion overrides now remove its transition too. The existing minimum content heights and explorer-only overflow-anchor rule remain. Actual28second desktop and phone frame samples verify all four transitions/wrap with0px scroll movement and less than.01px total-height variation. These are geometry/interaction checks, not a rendering-performance benchmark or physical-device certification. Current details are in design-qa.md.

## Capability auto-switch amendment

November12,2026. User requested automatic looping between the four capability modes. The native disclosure explorer now advances Interfaces → Applications → Data → Applied AI → Interfaces every6.5seconds while at least20% of the explorer is visible. Diagram selection and disclosure state share the same active index. The loop stops outside the viewport, in a hidden document, for system reduced motion, on mouse/pen hover, and while keyboard focus remains inside. A plain Pause/Resume auto-switch button allows explicit control. Manual opening/closing remains native; closing everything retains the neutral diagram. Each toggle/re-entry gets a full fresh reading interval. There is no live-region announcement or scroll interception.

A single cancellable timeout is managed inside the existing client leaf, with IntersectionObserver, visibility/preference events and pointer/focus guards. Cleanup clears the timer, observer, event listeners and ref on unmount or play-mode changes. Minimum content height reserves reading space without clipping; overflow anchoring is disabled only on the explorer so automatic disclosure changes do not move the reading position. No dependency, new route, public claim or private-product content is introduced.

## Current hero action refinement

November 12, 2026. The user annotated the hero actions and requested a more creative treatment. The experience link is now coral with a dark circular arrow compartment; hover and keyboard focus turn the diagonal arrow down toward its destination. The résumé link is an outlined companion with a Lucide document icon. Short CSS transitions, a small lift and pressed feedback provide interaction without continuous decorative motion or new JavaScript. Existing global reduced-motion rules remove transitions. Labels and native destinations remain unchanged.

Styles are scoped to hero-action classes, preserving other buttons/links. Controls are64px tall on desktop,62px on phones, with12px spacing. Below600px they stack at equal widths capped at400px. Above600px flex wrapping remains available; the901px desktop boundary fits the pair on one row. Focus outlines remain visible. SVGs are decorative, canonical Lucide arrow-down-right/file-text geometry; full ISC and applicable Feather MIT notices are distributed at public/lucide-license.txt. No icon package or private-product code was imported.

## Current career narrative chapters

November 12, 2026. User annotated the experience section and requested paragraphs, deeper journey and one experience appearing at a time on scroll. When asked for safe role facts, the user explicitly authorized Codex to decide and draft the paragraphs for now. Current story fields describe role perspective/working approach; they do not invent employer deliverables, duties or results. The 2018 paragraph uses verified joining/education facts. Detailed provenance is in docs/content-provenance.md.

The list now has six spacious scroll chapters, a01–06 counter, unchanged year/title/date and a narrative paragraph per role. Desktop retains the sticky employer context. Below600px the year moves above the title so the story gets the full rail-to-edge width. Min-heights provide pacing but never cap or clip content. The last chapter has no unnecessary blank trailing scene.

Active selection measures the nearest visible narrative block to the header-aware reading line, rather than selecting a tall mostly empty list row. This keeps the glowing dot/year/title/story tied to the text being read. Chapters gain a one-time entrance as they approach the viewport; visited chapters stay visible on reverse scroll. No-preference CSS provides the short opacity/translate entrance; reduced motion leaves content immediately visible. All narrative HTML is server-rendered and readable without JavaScript. The existing passive/rAF measurement and ResizeObserver remain, with attribute/observer/frame cleanup. There is no carousel, scroll hijack, extra library or fabricated case study.

## Current navigation-wave refinement

November 12, 2026. User approved the reviewed navigation reference and the proposed refinements. Apply its useful behavior through an original, quieter coral treatment: an opaque full-width header, a shallow6px repeated wave, a scroll-progress overlay and a soft sliding active-link pill. The reference source/review remains in private working notes; its code, colors, identity and unrelated content are not imported.

`Header` now has a full-width sticky outer element and the existing page-width inner layout. This replaces the previous full-bleed pseudo-element workaround and straight border. An original mathematical80px-period SVG pattern provides the functional border, with one neutral stroke and one clipped coral progress overlay. It is a native UI rule, not a product/brand asset. No continuously running animation is added. The progress percentage is the clamped scroll position over the current scrollable range.

A passive scroll listener batches updates into one requested animation frame. ResizeObserver watches body/nav geometry so disclosure changes, fonts and responsive layout refresh progress/pill measurements. Per-frame values stay in element CSS properties rather than React state. Cleanup aborts listeners, disconnects observers and cancels pending frames; late font readiness cannot schedule after disposal. Existing section-reading/Approach grouping remains the semantic aria-current source.

The pill prioritizes keyboard focus, then mouse/pen hover, then the actual current section. Native links and visible focus outlines remain. A separate clipped decorative track bounds the background during resizing without clipping link focus rings. All four links remain visible on mobile. System reduced-motion CSS removes the pill transition, while reading progress remains an instantaneous functional indicator. The résumé uses the same sticky header/progress rule; its wrapper uses display:contents and retains the print-hide rule.

## Current lower-page redesign

November 12, 2026. User asked to rework the rest of the page and inspect another local website codebase for visualization. Read-only source findings: varied editorial scene composition; explanatory diagrams tied to a content purpose; progressive native interaction; reduced-motion and visibility guards. The portfolio adopts those general techniques through original SVG linework. It imports no reference runtime, content, product artwork or identifying design tokens. The private source audit/plan is `.local/section-redesign-plan.md`.

Experience retains all six roles, glow and scroll reading line, with a large2018–now employer marker. Approach becomes a warm-paper full-width composition with three-circle reasoning linework, three numbered principles and a burnt-coral accent. Capabilities become four native details/summary rows and a corresponding original four-branch diagram. The native disclosure owns expanded state; its toggle event updates the decorative map. Closing the selected disclosure clears the map to a neutral state. A functional state update ignores a late sibling-close event so it cannot clear a newly opened branch. All descriptions/tools remain in the HTML. Education is fully visible in chronological order, with two original line drawings and the exact qualifications, institutions and periods from profile.ts. Contact uses a large heading, original concentric linework, LinkedIn and a résumé route link. No new claims of scale, projects, reports, management duties or employment availability.

`PageMotion` retains in-view observation to pause decorative CSS dash motion when a section leaves view, without hiding content. Existing global reduced-motion overrides disable the transitions/animations. There is no new animation framework. Semantic diagrams are decorative aria-hidden SVG, their content is explained in HTML. Capabilities have native44px+ summaries, visible focus, independent click/tap/keyboard disclosure and no custom key handlers. A clipped full-bleed background behind the sticky header prevents a contrasting section from showing through its outer gutters, without adding horizontal layout overflow. Header maps #capabilities to the existing Approach nav state so the reading indicator remains useful through both related sections.

The current layout replaces earlier uniform rule-separated lower sections and the education expander. Scoped source review includes client/server boundaries, stable keys, native disclosure behavior, observer cleanup, responsive grid collapse, narrow/long text and factual/privacy preservation. Release remains local-only.

## Current experience scroll amendment

November 12, 2026. User requested experience-by-experience highlighting on scroll, with a glowing dot before each year. `ExperienceTimeline` wraps the unchanged server-rendered six-role list. A passive scroll listener schedules at most one animation-frame measurement, selects the row at a header-aware45% reading line, and changes data attributes only when the active row changes. First/last visible rows are handled at the section edges. ResizeObserver/window resize recompute layout; listeners, observer and pending frame are removed on unmount. No scroll interception, timers, looping pulse, content hiding, React render on scroll or dependencies.

The active title/year turn coral and the dot fills with a small steady glow. Other titles retain full warm-white contrast; dates remain readable. Reduced-motion CSS removes the220ms transitions while preserving instantaneous highlighting. Dots are decorative CSS on the aria-hidden year, with no tab stops or live announcements. This amendment supersedes the permanently coral current-role title; its larger type and Current role label remain.

## Current art-only hero amendment

November 12, 2026. The user annotated the entire right hero and requested keeping the 3D art while removing the heading and text below. The current right column is a purely decorative, enlarged sculpture: no heading, instructions, layer selectors, details or view controls. All four paths keep their own color and equal emphasis. The accessible professional capability descriptions remain in the main HTML sections below. The decorative container is aria-hidden and has no focusable descendants; unavailable WebGL removes the decoration without hiding professional content.

Desktop art is vertically centered beside the introduction in a responsive 480–620px viewport. Below 900px it moves under the introduction in a bounded 230–420px viewport. Existing aspect-aware framing, bounded pointer rotation, default pulse animation, reduced-motion support, offscreen suspension and disposal remain. `src/content/systemStudy.ts` now owns only the four path colors. No new dependencies, facts, private-product material or routes were added.

The following earlier control and disclosure descriptions are retained as implementation history and are superseded by this amendment and the continuous-timeline amendment.

## Earlier browser annotation amendment

User requested removal of the Earlier roles toggle and a continuous default-expanded career journey. All six roles now render in one ordered list and share the same timeline rule. Education remains unchanged.

User also requested removal of the four view-control buttons, default animation, pointer rotation and a separate color for each path. The study now animates all four pulse paths by default, with mouse/pen hover mapped to bounded two-axis rotation and an eased return to neutral on pointer leave. Touch scrolling is not captured. `src/content/systemStudy.ts` owns the coral, blue, green and amber colors and layer descriptions. Selection emphasizes its own color without recoloring the other paths. The layer-selection buttons remain; only the annotated rotate/reset/pause group was removed. System reduced-motion and hidden/offscreen suspension remain. This explicitly supersedes the prior button controls and career expander described below.

November 12, 2026. User authorized end-to-end UI/UX work, Inter or Poppins, portfolio research, animation review and Three.js. This supersedes the earlier static-only visual restriction while preserving professional identity, truthful career facts and the exclusion of all private products.

## Audit and direction

Actual baseline: `.local/qa/ux-before.jpg`, localhost homepage. The previous site has strong identity hierarchy and functioning résumé/navigation, but the repeated split sections, very long career presentation and static duplicate capability lists make the full page feel uniform. Navigation is lost during long scrolling; the signature element does not invite exploration. Existing focus/contrast, routes, anchor IDs and résumé are preserved.

Design read: professional hiring audience, editorial technology language, custom native CSS. Variance 7/10, motion 5/10 concentrated in one optional 3D study, density 4/10. Inter is explicitly requested, not an inferred default. Keep graphite/warm white/coral and name-first hierarchy. No UI kit or fake project claims.

Research inspected directly:
- https://brittanychiang.com/: clear professional hierarchy, visible anchor navigation and career details. Adopt scanning clarity, not the template/content. Initial browser image was blurred during loading; exclude it as final visual evidence until recaptured.
- https://dennissnellenberg.com/: strong typography and purposeful interaction. Adopt generous type and responsive feedback, not loaders, marquee, copy, imagery or custom cursor.
- https://bruno-simon.com/: original Three.js world with explicit interactions. Adopt memorable exploration in a small bounded study, not driving-game navigation or sound.

## Implementation contract

Refined hero target: `/Users/danny/.codex/generated_images/01a1ce28-2ac1-7743-81a2-b59a01990cbd/exec-d91e390c-9eaa-42b3-a373-d64b0ac17c9a.png`. Generated with built-in ImageGen from the actual prior hero. The user explicitly requested Three.js; the new study is real procedural WebGL geometry, not a raster image substituted for interaction. Four wave paths in an open lattice represent broad capability categories. It is an abstract visual study, never an actual private architecture or employer implementation.

Inter via self-hosted next/font; sticky accessible navigation with active section indication; native anchors; bounded entrance/section transitions; semantic capability selection buttons; rotate/reset/pause controls; explicit reduced-motion support. No scroll hijacking, custom cursor, sound, entrance gate, parallax text or hidden content dependency. Retain readable HTML when WebGL/JavaScript is unavailable. Dark theme only; a theme toggle is unnecessary.

Three.js and its types are exact 0.187.0 pins, checked from npm registry during implementation. Three.js is loaded asynchronously in one client leaf. Cap drawing density, suspend the render loop offscreen/hidden, stop animation for reduced motion, and dispose GPU resources/listeners/observers on route exit. No additional motion engine is needed.

Verification scope: homepage and résumé; desktop/tablet/narrow screens; every nav and primary action; selected-layer updates; keyboard controls; rotation/reset/pause/resume; OS reduced motion; WebGL failure/readable fallback; route re-entry and cleanup; actual PDF link; console; content privacy; typecheck. Hosted and physical-device evidence remains separate. No publication, remote creation or deployment is authorized by this UI request.

## Findings and implementation decisions

The first rendered model was too small; increasing zoom exposed clipping at some angles. Final aspect-aware zoom caps at 1.4 with additional narrow-screen reduction, keeping the complete structure within its canvas. Native controls remain the keyboard/touch route; mouse dragging is optional, and touch scrolling is never captured.

At 320px, Inter caused both action labels to wrap despite no document overflow. Explicit non-wrapping actions and a 44px minimum link height fix the defect class. Mobile model controls use a readable 2x2 layout with 44px targets.

Recent roles are shown first; earlier roles and education use native details/summary controls. All six roles and both education entries remain in the actual page, and the full résumé is unchanged. Both expanders were exercised with click/keyboard.

Active navigation needed more than entry-order state updates: observer callbacks are asynchronous, percentage margins can produce unsuitable bands on wide viewports, and a partly visible footer must not override About. Alternatives considered were removing the active indicator, setting it only on clicks, or measuring a height-based reading band on observer events. The chosen implementation uses pixel margins recalculated on resize, a common current-geometry selector and a fully visible footer for the final Contact state. Fresh-load checks wait for settled aria-current states. All four destinations and return-to-top now pass. Reference: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API.

Pause motion stops the renderer and all page CSS transitions/entrances, with native instant anchors in this mode. The OS preference is subscribed through matchMedia and remains authoritative. Manual reduced-mode behavior was actually verified; changing the OS/browser emulation preference and forced WebGL loss were not performed in this browser session. Their handlers were source-reviewed and remain explicitly outside the runtime evidence. No claim of all-browser fallback certification is made.

## Final preflight

Custom native CSS, one restrained palette, Inter by explicit user choice. Original Three.js geometry by explicit user request; no third-party model, texture, fake code or product screenshot. Dark theme only. No forms, testimonials, case studies, metrics, logo wall, custom cursor, audio, scroll hijacking or artificial loader gate. Native controls, focus, contrast, action labels, reduced motion, geometry framing, responsive collapse and cleanup were checked. Core Web Vitals, physical touch, screen readers and hosted behavior were not benchmarked/certified. Current source has no new public routes, provider calls, auth, tracking or product data.

### Resume history correction in the same pass

Actual local QA reproduced a homepage hash → client resume transition → Back mismatch (homepage URL with resume DOM). Header/hero/contact resume links and the return link now use normal cross-document anchors. Desktop Back/Forward from #approach and mobile Back from #contact restore the correct DOM. This avoids custom history handlers and package changes; the trade-off is a document navigation. Exact evidence and remaining limits: design-qa.md.

## Leadership approach revision — November 12, 2026

User rejected the plain decision-note worksheet. Scoped redesign retains #approach, native radio selection, warm paper/graphite/coral and Inter. Design read: engineering-manager portfolio for hiring teams; technical/editorial, variance6/motion3/density4. Audit: repeated generic yes/no diagram and long document-style labels underrepresented the individual; accepted career/hero/photo/navigation remain out of scope. New heading “How I move the work forward”, shorter conditional first-person steps and a distinct semantic work artifact per scenario: release boundary, technical decision record, AI review/fallback paths. Underlined selectors replace boxes; typography and contrast establish hierarchy. No new client JS, dependencies, animation loops or scroll control. Existing reduced-motion override disables transitions. Existing site palette/type choices take precedence over generic skill theme/font heuristics; no public metrics or invented accomplishments.

## Approach simplification — November 12, 2026

User rejected the scenario-heavy redesign as AI slop. Removed all three essay panels, repeated step lists, hypothetical artifacts and light section. EngineeringPerspective now presents the verified engineer-to-manager transition with a single visual of Code/System/Team focus. Each native selection highlights one nested scope and reveals one short proposed working principle. No timer, new client JS or scroll manipulation. CSS grid reserves description height; reduced-motion and no-:has reading fallback retained. This supersedes the notebook/scenario designs.

## Approved visual-story refinements — November12,2026

Both annotated suggestions implemented: request/return schematic replaces radial capability map; optional AI branch is dashed and labelled, stages inherit existing disclosure loop. Packet animation uses normalized SVG paths, obeys the root autoRunning state and global reduced-motion override. Shorter descriptions reduce reading. Career progress line computes its endpoint from the actual active year pseudo-element and list geometry, preserving native scroll, all six chapters/anchors and progressive entry. Narratives shortened with no date/title changes. About uses three factual milestones in place of prose; credential details remain below. Portrait grows to650px desktop with source image unchanged, native CSS edge mask and quiet oversized DG behind. Hero and contact retain accepted composition.

## Overall scale correction — November12,2026

Owner reported oversized parent/container and page-wide sizing. Measured1512×807 baseline:1384px content,84px name,7217px page,419.6px regular career rows. Corrected owning shared tokens/rules rather than CSS zoom:1120px max content, continuous clamp40–96px total gutters,68px max name,36px max section headings,16px body,64px desktop/48px phone section spacing. Hero582px, experience2036px, approach594px, capabilities838px, About829px, contact452px; whole page5571px (22.8%shorter). Reduced reserved accordion space, chapter intervals, portrait650→480px and hero art; controls remain44px+ and upright text/accepted diagrams retained. Tablet900/901 container sizing is now continuous846/846.94px. This supersedes older large-scale measurements in this document.

## Quiet typography and compact rhythm — November12,2026

Owner approved the live Brittany Chiang comparison: keep Inter and graphite/coral, adopt restrained hierarchy. Name52px desktop/36px phone, role22/20, focus18, section24, experience20 and body16. Weight/spacing carry hierarchy; two focus phrases share a line when space allows. Sections48px desktop/40px phone; career chapters200/220px minimum with natural content growth, no viewport-height reserve. Removed repeated Role01 metadata; kept current-role label and all dates/anchors. Smaller capability headings, credential titles and contact copy; portrait max420px and hero art max380px while preserving all accepted visual/animation content. Desktop page4561px vs5571px before this pass. No new library, copied reference code or content facts.

## Small motion details — November12,2026

Added once-only progressive viewport entries to intro/copy/art/education groups via existing PageMotion client leaf:12px translate,460ms opacity and520ms movement; second education record delays65ms. Existing career entrances remain separate. Waiting state is set only after hydration and only below the initial viewport; no-JS remains visible. Keyboard focus bypasses fade immediately. Reduced-motion switches reveal all waiting entries. Fine mouse pointer adds localized180px coral7%highlight to hero/perspective artwork and±1.5degree portrait depth, without moving the figure layout. Pointer coordinates are rAF-throttled in CSS properties, no React state per movement. Exit/scroll/resize/hidden/preferences reset transient state; observers/listeners/frames/attributes clean up on unmount. Coarse/touch pointers excluded. No new packages, layout dimensions, copy/facts, audio or custom cursor.

## Portrait-first hero — November 12, 2026

The owner identified the abstract hero sculpture as distracting and unclear to visitors. The existing editorial portrait now anchors the hero; abstract art is removed from runtime rather than relocated without an explanatory purpose. Retired SystemStudy/systemScene source remains recoverable. Code/System/Team and conceptual request-flow diagrams remain unchanged. Desktop portrait cap420px; tablet retains two columns; phone places a104–144px portrait beside role/focus below the name. Copy/actions remain full-width. About pairs its compact heading with three factual milestones and education records, without a duplicate portrait. Existing colors, compact upright typography, native scrolling and guarded subtle motion remain. Hero photo uses Next Image preload and reserved dimensions; image content/provenance unchanged.

## Creative portrait composition — November 12, 2026

Preserve-mode refinement following the owner's request for deliberate photo placement. Design read: employment-oriented professional portfolio, restrained editorial composition. Dials: variance6, motion4, density3; existing user-selected Inter, graphite/coral, compact scale and native CSS take precedence over generic skill defaults. Initial live audit found the square image's diffuse edge mask and partially hidden DG still read as an inserted image. Built-in ImageGen background extraction creates a transparent cutout. An offset muted warm plane and an open thin frame sit behind the head/shoulder, while the short coral rule crosses the foreground; silhouette breaks frame edges. Removed the photo monogram after actual desktop/phone inspection found it created stray marks. No new copy, badges, labels, dependencies, routes or scroll behavior. Existing420px cap and104–144px phone sizing retained. New plane/rule entrances animate opacity/transform only, once on load, under no-preference media query; existing±1.5degree pointer depth remains fine-mouse-only. Default still composition is complete without motion.

Scoped preflight: name remains two lines, upright Inter, native links/alt preserved, both actions48px, no new semantic claims or duplicate photo. Existing professional hero copy/hierarchy intentionally retained rather than applying a generic four-element limit. No new forms, cards, marquees, second theme, scroll-pinning or public release. Lighthouse/hosted/physical-device certification is not claimed by scoped localhost checks.

Portrait-edge refinement, November12: owner requested a softer left background edge. Replaced the flat back-plane fill with a transparent-to-warm horizontal gradient reaching full color at28%. Only the back-plane edge feathers; cutout and open frame remain sharp. No filter, raster edit, layout or motion change.

## Single-line name and hero balance — November 12, 2026

Owner requested a one-line name and proactive attention to small details. Removed forced block display on name spans. Desktop name caps44px (previous52), with3.6vw/32px floor; phone usesclamp24px/8vw/32px (25.6at320,31.2at390). Desktop headline now visually aligns with the open frame's top edge; removed extra12px copy padding. Through900px the name uses a full grid row instead of being squeezed into the text column. Through700px portrait sits beside role/focus with description/actions below at full width; image sizes updated to match. Actions use existing compact48px treatment through900px to avoid unnecessary tablet stacking. Milestones remain vertical through800px because intermediate three-column titles wrapped unevenly. No copy/facts, other section hierarchy, colors, assets or animation changes. Native mobile wrapping remains possible under enlarged text rather than clipping it.

## Mobile-first hero — November 12, 2026

Owner rejected the compact phone split as clumsy. Preserve-mode redesign, variance6/motion4/density2: remove the miniature portrait beside text and stop distributing source children with display:contents. Phone source/visual reading order is now name, role/focus, brief introduction, actions, employer/location, then a larger280–320px centered portrait. The default CSS is a single column; only min-width801px adds the split. Removed superseded hero declarations across old max-width breakpoints rather than stacking another override. Desktop keeps44px name cap and420px portrait. Phone role24px, focus17px, body16px with1.7line-height and24px reading/action gaps. Name remains a single line at normal font settings; natural wrapping is allowed on small screens when text is enlarged.

One coral primary action and a quiet underlined Resume action replace competing boxes. Both retain48px targets and fit a row at320px; accessible resume name remains View resume, with native cross-document history. The repeated opening role/employer sentence was removed; both facts remain explicitly visible. No resume/profile summary or career facts changed. Phone header shortened116→96px with44px links and all4destinations visible, matching scroll padding updated. Portrait source, warm back plane/soft left edge/open frame, pointer depth, motion guards and lower sections remain. Responsive Image sizes updated for larger phone portrait. No dependencies or new client JS.

## Section separation — November12,2026

Owner found adjacent sections merged. Shared --section-space:clamp(64px,7vw,96px) now supplies top/bottom padding to all five major sections and bottom padding to the hero. Removed per-section and breakpoint40/44/48px padding overrides. Existing dividers, internal reading/control spacing, typography, chapter intervals, artwork and motion remain. This supersedes the earlier compact outer-section rhythm.

## Illustrated stack walkthrough — November12,2026

Owner rejected the plain request flowchart and asked for a creative, thoughtful overall section. Preserve-mode audit: existing left disclosures and right connected boxes repeated layer names, but did little to explain each responsibility; phone art followed all four long rows. Chosen direction: one small task, four views of responsibility. Original native SVG depicts a note editor with saved feedback, Node.js request checks/save/reply, alternative relational/document storage, and an optional reviewed AI suggestion. Same release-plan note connects the views. This is explicitly illustrative, not a real app, employer case study, connected endpoint, data write or provider call. No private-product references, made-up metrics or management-scope claims. Existing professional tool lists retained.

Four native radios replace disclosures: one selected layer at a time. Mobile2×2controls sit immediately above the illustration, then selected explanation/tools; desktop places controls/details left and illustration right. Art has a shared520×420viewBox, restrained coral/graphite styling and short state transitions. Container-aware SVG type compensates at narrow widths; no generated raster, new package, canvas or WebGL. All four explanation panels share a grid cell with hidden panels reserving natural maximum height. PageMotion selectors updated to new content groups. No-JS fallback exposes all four tool/description sets.

6.5second loop retains Pause/Resume and hover/focus/hidden/reduced-motion guards, but now observes actual illustration visibility (20%), avoiding cycling an offscreen picture while only controls are visible. Only active-view pulse/caret animations run; others pause. No per-frame React updates. Native radios support arrow keys and accessible controlled-content IDs; no live announcements on the automatic cycle. Earlier neutral all-closed/disclosure contracts are superseded.

React review: stable keys and module-level static copy, pure SVG leaf, functional timer state, primitive effect dependency, complete timer/observer/listener cleanup, no data fetching or sensitive props. SVG contains lightweight view transitions/rings; no heavy renderer/library added. Reduced-motion/global guards and no-JS fallback source-reviewed, not separately browser-emulated.

## Background and Contact clarity — November12,2026

User requested easier first-view comprehension of these sections. Removed duplication between the three-milestone background timeline and two long education records. One ordered route now combines subject, award, exact period and full institution, then the first Relfor role with a native career anchor. It is vertical through800px and connected horizontally from801px; no card frames, forced breaks or hidden qualifications. Separate subject/award fields in profile.ts leave original full qualification strings unchanged for Resume. Contact now has one short purpose line, location and two descriptive action rows. Preserved palette, Inter, outer section separation and once-only entrance guards; PageMotion targets current step/action elements. These are implemented design decisions in response to the request, not separate user acceptance.

## Hiring-aligned content — November12,2026

User requested a broader AI-era professional identity. Broadened hero and Engineering focus copy, without replacing the four-stage walkthrough. Compact engineering-priorities definition list follows it: technical direction, delivery/quality and AI-assisted development. It uses14px descriptions/16px labels, natural one-column phone flow and three unboxed columns from801px, retaining outer section rhythm. Existing once-only reveal applies with no new timers or dependencies. Code/System/Team lines now cover AI-code review, system trade-offs and ownership/feedback. See hiring-alignment-2026-11-12.md for sources and facts boundary. Typecheck/actual localhost HTTP pass; fresh desktop/mobile visual and loop checks are pending because the browser connection stopped. This is implemented draft positioning, not separate user acceptance or production evidence.

## Final cosmetic checkpoint — 13 November 2026

Owner requested all small spacing/sizing/cosmetic details checked. Actual hero, career, Approach, engineering focus, Background, Contact and Resume reviewed at desktop and phone sizes. Accepted homepage composition/section rhythm unchanged. Resume controls previously wrapped at320px; larger CV headline, role and download button also exceeded the homepage scale. Resume now uses30–44px name,22px role,24px sections,15px action labels;44px Back and48px Download actions share a row at320px, separated16px, with32px before the identity. Unified download button radius6px with hero controls and consolidated duplicate button hover rules. Four technical-background lines have10px separation on screen; print explicitly retains previous0spacing. No professional content, assets, tool list, dependencies or PDF generation changes. Source reuse review confirms.button is used only by Resume, while the employer.text-link has its own existing size. Native destinations preserved. Local screenshots/evidence in.local/qa/final-cosmetics. Final means this local UI checkpoint, not owner acceptance, hosted/device/print certification or public release.

## Clean engineering-focus redesign — 13 November 2026

Owner rejected the current capability composition as chaotic and requested a fresh design, simple/sophisticated/creative with fewer borders. Diagnosis: four selectors compete with a second diagram, description, counter, Pause and three separate priority descriptions; repeated frames/dividers amplify the fragmentation. Replace this section with two open semantic flows, Application engineering and Applied AI. All content is visible at once; no simulated note UI, selection, counter or auto-loop in this section. Keep known tools; distribute broader-practice meaning through existing hero and Code/System/Team. Use24px heading,18px flow names,16px stages and14px details/tools, generous shared section spacing and short once-only viewport progression, respecting reduced motion. Remove repeated section/row borders and boxed career-year buttons across the page; retain meaningful career/background connectors, portrait framing, focus outlines and scope-diagram boundaries. Preserve header wave/pill, accepted hero, career facts/links, Resume and other meaningful motion. This owner request supersedes earlier capability auto-loop/walkthrough preservation requirements only for the rejected section.

## Identity and resilience finishing — 13 November 2026

Adopted only useful finishing items from the older AI plan: compact DG icon, upright Inter sharing typography in the current palette, and a quiet 404 with one native home action. Kept the accepted homepage design, photo, facts and animations. Chose Next file conventions over a new image dependency or remote generation service. Sharing card deliberately uses clear professional identity and no decorative employer-architecture graphic or invented domain.

Actual no-JavaScript testing exposed a dead Pause action. The playback control is now visible only after its client enhancement is installed and while reduced motion is not requested. Its layout slot is retained with visibility, preventing hydration/preference changes from shifting the section. Native CSS radio selection and all professional content remain usable without scripting. Timer/observer cleanup is unchanged; the enhanced data marker is cleaned up with the effect. Actual Chrome prefers-reduced-motion emulation was verified; no OS preference was modified.


## AI-led content evolution — 13 November 2026

Design read: compact professional engineering portfolio, factual identity and owner-confirmed production work first. Preserve the accepted upright Inter, graphite/coral palette, portrait, native anchors, mobile-first hero and64–96px outer rhythm. Design-taste review retained low visual density and restrained motion; no new framework, card wall, border system, fake application, KPI or testimonial.

ProductionAIWork is a server-rendered two-column evidence pair on desktop and a natural single column below600px. Each entry uses a short title and one sentence; shared context states employer work, OpenAI and tool calling. It remains within Experience so production delivery is not detached from professional identity or attributed to an unknown year. EngineeringFocus now has three readable connected three-stage lists, plus compact supporting definition rows. The same once-only1100ms connector entrance/reduced-motion fallback applies to all three; no new timers or changing diagram heights. The separate Code/System/Team loop remains unchanged.

Type scale and native targets preserved; no italic text. Responsive content/child checks pass320–1920px. Actual desktop/mobile cycle samples show0px scroll or perspective-height movement across complete cycles. Resume controls retain compact48px targets and same-row fit at320px. PDF initially overflowed to a second page; shorter shared case descriptions and an8pt education spacer restored one A4 page without reducing10pt body/14pt leading. Rendered PDF and1200×630 sharing image were visually inspected. Detailed evidence/limits in design-qa.md.


## Ada-inspired visual finish — 13 November 2026

Owner accepted content and requested the colors/styling of https://www.ada.cx/, explicitly excluding its font sizes. Live Chrome review of its hero and lower sections found a near-black base, cool charcoal surfaces, sage-green pill actions, warm copper secondary emphasis and a soft capsule navigation. Observed reference tokens:#050506 base,#0d0e11/#15171b surfaces,#8fbe8e signal,#b9dfb6 bright signal,#c96a42 accent/#dca283 accent ink, white94/62percent text. These are a dated reference observation, not a claim of a permanent Ada design system. No brand, image, company content, metrics or commercial navigation was copied.

Design read: preserve the compact professional portfolio for hiring managers while adapting this calmer technical palette and surface hierarchy. Native CSS; DESIGN_VARIANCE5/MOTION_INTENSITY3/VISUAL_DENSITY3. No new library/theme system. Current font sizes, line heights, weights, tracking, content and IA are locked; mechanical CSS and actual320/390/801/1440px computed-style comparisons pass unchanged.

Applied: coherent palette tokens, one capsule header, sage pill primary controls, quiet charcoal Resume action, two borderless rounded production surfaces and a consistent nested-scope corner family. The accepted wave now runs subtly along the capsule bottom with feathered ends; existing reading-progress/pill movement and all meaningful motion remain. Header preserves72px desktop height; mobile needs104px for the96px inner two-row layout and4px clearance each side. Existing112px mobile anchor offset still clears it. All4nav links remain visible44px targets; primary controls48px. Portrait composition/asset remains unchanged, with a cool back plane and sage foreground rule complementing the existing warm rim light. Open capability paths remain open. Contact gets a quiet surface only on interaction.

The site supports one dark theme; print retains its separate light resume treatment. Existing reduced-motion/no-JS guards remain, with no new timer or animation. No page-wide mesh/glow, irrelevant3D art, fake app UI, extra slogans or type enlargement. OG/icon color-only updates preserve typography and facts. Accepted profile/PDF hashes unchanged. Local verification and boundaries are in design-qa.md.


## Navbar wave and scroll-state correction — 13 November 2026

The owner found the wave broken after the Ada styling. Actual desktop geometry confirmed the defect: capsule bottom66px, wave top62px, so the wave crossed4px into the rounded border. It also spanned1080px of a1512px viewport. The previous fit check ruled out overflow but missed overlapping decorative layers.

The wave now occupies its own6px strip below the capsule across the full viewport, with4px phone/6px desktop clearance. Header overall height is110px phone/78px desktop and remains constant while scrolling. Phone native anchor padding is120px. The capsule retains its accepted styling; the surrounding opaque backdrop, capsule surface/border and shadow strengthen after12px of scrolling. Matching fill/background transitions keep the edge coherent. The existing sage reading-progress line reaches100percent at document bottom. Both SVG layers use the same periodic horizontal phase derived from native scroll position, so base and progress paths align; no animation timer, dependency or scroll capture. Reduced-motion CSS fixes that phase in place and existing global rules disable transitions. Native static SVG remains visible without JS.

Scroll clears stale pointer hover for the pill, while keyboard focus behavior remains. Content, font declarations, portrait, other animations, routes and PDF unchanged. Actual local responsive, top/middle/bottom, native scroll/keyboard/Resume checks and exact proof limits recorded in design-qa.md.


Portrait detail, November13: removed the long foreground baseline and short sage segment at the owner request, along with the unused rule-arrival keyframe. Image asset, soft bottom fade, backdrop/top-right frame, pointer motion and layout unchanged.


### Mobile-first section balance — 13 November2026
Phone base layout uses a natural single-column reading order; desktop grids are added with min-width queries. Hero portrait is280px through800px and420px on desktop. Approach phone scope is200–210px with reserved note height and44px+ controls; desktop introduction aligns to the diagram's first label rather than centering against all controls. AI paths run vertically with label/detail rows through600px and horizontally above600px. Career becomes a sticky summary/detail split only above900px. Section-anchor scroll margin cancels existing top padding while preserving the64–96px section rhythm. Do not force every section into one viewport or clip content on short screens. Current actual local viewport/cycle/navigation evidence is in design-qa.md.


### Personal work-story enhancement brief — 13 November2026
Owner approved adapting the reviewed reference's visual work stories, staged reveals and a restrained contour, explicitly as a personal professional portfolio. Scope: existing two owner-confirmed employer AI examples inside Experience, and original faint portrait-only SVG contour. Keep the person/career hierarchy, content facts, anonymous employer examples, all type sizes, near-black/sage palette, mobile-first layout and wave-only navbar. Each work example gains a compact conceptual Question → Tool call → Booking trace, not a live interface or a claim about exact employer architecture. My role emphasizes existing independent end-to-end ownership. Reveal each story once with staged nodes/connector; reuse PageMotion observer, reduced-motion preference and no-JS visibility. No new section, copied product/brand artwork, company positioning, invented results, network calls or looping background animation. Validate actual home at phone/desktop including320px and short screens; stable geometry, reachable anchors/resume, no overflow, full trace labels, motion fallback/source and task-scoped typecheck.
# Short-screen and accessible-target correction — 13 November2026

Career summary pinning requires min-width901px AND min-height480px. Below either threshold it scrolls normally so all chapter/LinkedIn actions stay reachable; inspect descendant visibility, not only document width. Resume's LinkedIn screen link keeps a44px minimum hit area and max-width100percent, with inline/min-height0 print override. Perspective radios associate their short descriptions through aria-describedby as well as aria-controls. Preserve existing type, colors, section rhythm, stable animation geometry and native navigation. Current actual browser coverage and proof limits are in design-qa.md.



### Resume document direction - 13 November 2026
The owner requested premium professional resume presentation. Keep the site shell/palette/navigation unchanged; resume content sits on one near-white document with dark ink and restrained green labels. Typography is upright Inter,28-36px name,20px role,14px labels/metadata and15-16px content; no boxes/ratings/photo/decorative motion. Five sections: Profile, Experience, Production AI, Expertise, Education. Single-column reading below701px; desktop112px label rail and right-aligned career dates.44px+ screen controls/LinkedIn. PDF uses the same ordering/content on one white A4 page with embedded Inter Regular/SemiBold. Exact full qualifications remain represented as subject plus award with institution/dates. Derive company tenure from shared profile dates; do not invent role achievements or employment scope. Print CSS is scoped; native site anchors remain. Validation and limits:design-qa.md.


### Scroll-filled paths - 13 November2026
The AI paths and background route start muted and fill sage during native scroll, superseding their timed connector entrances/static green markers. Each segment progresses in sequence; dots and background dates turn sage only when reached. Horizontal desktop and vertical mobile layouts use the same reading-progress concept. No changes to type, geometry, text, resume or production stories. One RAF-batched PageMotion enhancement, no timer/scroll capture, with resize/visibility/transition reconciliation and cleanup. Reverse scrolling reverses progress; stationary scroll does not complete it. No-JS leaves muted semantic paths; reduced-motion has no timed/eased fill. Actual local scope/limits recorded in design-qa.md.


### Approach working views - 13 November2026
Owner requested a new visual and closer columns. This supersedes the nested scope-box/caption treatment. Preserve3conceptual working views: a change-review block for Code, change-to-trade-offs graph for System, and priority/ownership/feedback cycle for Team. No employer architecture/headcount claim. Fixed14–15px HTML labels, decorative SVG edges, native radios above the visual, matching short descriptions and48px selector/44px playback targets. Desktop0.7fr/1.3fr grid with32px gap and620px visual cap; one-column mobile/28px gap. No forced paragraph break in the left intro. Retain the5second guarded cycle and pause/manual/keyboard behavior. All3views reserve identical geometry; CSS700ms edge draw/fades obey reduced motion. Keep major section rhythm, current colors/upright Inter and source facts. Current actual QA and fallback/device limits in design-qa.md.


### Delivered AI work first - 13 November 2026

Owner-authorized Stitch refinement adopts hierarchy and grid discipline without importing its aesthetic or claims. Experience leads with the two owner-confirmed production assistants, then six-role career history. Ownership sits beside the heading at901px+ and follows it on smaller screens. Examples stack through800px, pair above800px, and use24px shared spacing. Retain compact upright Inter, sage/near-black, borderless surfaces. Existing three-stage reveal now uses individual connector segments and distinct source-owned Appointment booking / Table reservation endpoints. Question stays short to fit320px. Keep semantic ordered lists and accessible high-level captions; no extra badges, numbering, fictitious booking UI or external assets. Source fallbacks/reduced-motion remain. Exact actual evidence and retention in design-qa.md.


Showcase separation - November13,2026: owner requests showcase and career history as distinct viewport readings. Production work now has a flexible100svh-based minimum minus existing104px anchor clearance and shared section gap; career intro follows with64–96px gap. Long phone/short-screen content grows naturally; no fixed-height clipping or scroll snap. This viewport treatment is specific to this transition. Actual9size/phone/desktop evidence in design-qa.md.


## Appearance and pointer detail — revision44
Light/dark is explicit owner scope: persistent local preference, system default, pre-hydration Next initializer and browser-history theme continuity. Native44px theme and Pause/Resume controls preserve header size/navigation. The original decorative engineer adds mouse following/walking, eye movement, click wave and idle blink, with no input interception or cursor replacement. On-demand frames and preference/visibility/keyboard/touch guards are mandatory. Preserve original3Dscene; adapt only surrounding native text/control colors. Current acceptance and limits:design-qa.md, Themes and little engineer.


## Tiny cat companion — revision47
Owner explicitly selected a tiny animated animal. Original34px ivory cat replaces rejected human source;delayed spring following,click perk,quiet idle/curl and saved native Pause/Resume. Keep themes,native cursor/input,keyboard/visibility/drag/selection cleanup and narrow/coarse/reduced-motion/forced-colors/print/short-height guards. No reference sprite/code copied. Hero,world,resume and professional facts preserved. Focused actual localhost evidence and limitations:design-qa.md,Tiny original cat. Two concurrent timeline edits remain outside this scoped amendment and prevent an aggregate freeze claim.


## Cat clearance and world controls — revision48
Owner explicitly authorized overlap correction and simpler desktop/mobile room controls. Preserve hero and courtyard scene. Cat rests in clear space and fades around content on scrolling;native input and motion guards remain. World navigation uses five48px destinations,one desktop/two mobile rows;exact dates/titles stay in selected-room details. Building pins reveal full labels on desktop hover/focus. Only four component/style inputs amended;no professional-claim changes. Actual20object navigation views,eight widths,camera/keyboard/theme/native ResumeBack,typecheck and56-file freeze pass. Full evidence/limits:design-qa.md,Cat clearance and compact world controls.


## Pixel T-Rex companion — revision50
Owner explicitly selected a tiny original pixel dinosaur replacing the cat. Keep free overlay above content with native click-through,crisp integer positioning,directional walking feet,short click hop and quiet idle. Shared dinosaur artwork owns the header icon;native Pause/Resume retains existing saved preference. Preserve all keyboard/narrow/coarse/reduced-motion/visibility guards. Companion component/style renamed;AppearanceControls consumer updated;hero,world and claims unchanged. Current code/provenance/actual localhost limits:design-qa.md,Original pixel dinosaur. Do not restore the cat or collision avoidance silently.


## Dinosaur gaze and seated idle — revision51
Owner explicitly requests front-facing click eye contact,left/right/up/down mouse gaze and sitting while idle. Pointer-relative head/facing now updates during movement and after arrival;whole-pixel up/down head/eye poses preserve sharpness. Click briefly displays a two-eye frontal head with the existing hop;repeat stationary clicks preserve its1100ms greeting.1600ms idle uses a separate folded-leg seated sprite;6500ms sleep remains seated with closed eye. Preserve free overlay,native click-through,pause/input/keyboard/motion guards. Only DinosaurCompanion component/style changed;hero/world/professional facts/resume unchanged. Current implementation,evidence and browser-capture limits:design-qa.md,Dinosaur gaze and seated idle.


## Whole-page viewport entrances — revision 73
Explicit data-appear markers now cover32homepage groups instead of brittle class selectors. Once per document visit:680ms fade/rise,80ms direct-sibling stagger capped240ms. Text rises24px fine-pointer/18px coarse;groups containing controls and world scene/story fade only. Native scrolling/layout/camera remain unchanged. Focus/pointer activation finishes the containing entrance immediately;hidden/page-return reconciliation and full cleanup preserve readability. System reduced motion skips/cancels;no-JS/print remain visible. Existing career-specific motion stays. Actual evidence and preference/device limits:.local/qa/viewport-entrances-73/report.md anddesign-qa.md.


## Choreographed editorial motion — revision74
Ownerapprovedwhole-pagecoherenceinspiredbyHUMAN.md'spacing,withoutcopyingitsart/layoutorlongrunway. Openingusesseparateorderedname/role/focus/description/actions/locationandportraitarrival. Existing41markersuseleft/right/rise/settle/portrait/turn/fadeprofileswithsharedcubic-bezier(.22,1,.36,1),850msduration/1050msportrait,boundedstaggerandnarrowoffsets. Controlsandworldwrappersremainopacity-only;Approachdrawinghasitsownsubtleturn. Career'sexistingstickyreading/anchorsremain;copyenterssideways. Workflow'sexistingthreephrasesassemblewithnativeCSSviewprogress,forward/reverse;completefeaturesupportrequiredorordinaryentryfallback. Noaddedscrolllistener/state-drivenframework/timerloop. Reducedmotion/focus/hidden/history/noJS/printguardsremain.
PrimaryCSSreferences:[animation-range](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range),[view-timeline-name](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline-name). Actualproof/limits:.local/qa/choreography-74/report.md.


## Rotating illustration clearance — revision 75

The Approach turn entrance uses rotation and scale without vertical translation. Its compact 14px note gap must stay positive throughout the animation, including a direct fragment load. First-frame sampling caught clearance the normal scrolling pass missed. Actual desktop/390px minimum gaps now exceed 8px/13px. Other entrance profiles and layout remain unchanged. Evidence: `.local/qa/choreography-74-crosscheck/report.md`.


## Every Angle — whole-experience direction, revision 76

The owner removed earlier copy/layout/art restrictions and assigned creative ownership. The new direction connects engineering detail and a manager's broader view. The opening's display statement, orbital portrait plane, wider courtyard and interactive typographic AI spread are the main visual events. Native delivery/career chapters provide evidence; toolkit/background intentionally use quieter type, and Contact returns to display scale. Preserve native scrolling and honest scope. The AI spread uses native CSS radios with one visible panel and reserved largest-panel height, no client state/timer. Current38entrance targets retain existing lifecycle/reduced-motion/focus safeguards. No engine/art-source/Resume/fact/dependency changes. This is a locally reviewed design candidate; owner visual acceptance is separate. Exact source/actual browser evidence, corrected intermediate overflow and limits: `.local/qa/creative-direction-76/report.md`.


## Room navigation fit — revision 77

The Every Angle room labels require the two-row grid through699px. Switch to the single-row flex navigation at700px, retaining all5destinations and48px controls. The600px boundary was missed in the original7width matrix; future responsive changes must inspect the control group's own bounds and both sides of its actual breakpoints, not only document width at320/390/768. Actual completed whole-site coverage and limits: `.local/qa/site-crosscheck-76/report.md`.


## Courtyard palette — revision78, November18,2026
Owner explicitly rejects warm beige/brown/olive art. Native Three materials/textures/lighting now use cool stone, slate, pale ash and teal under neutral daylight. Workshop-specific dark/light backdrop and subtle glow match it; neighboring AI transition begins with the same tone. Geometry,cameras,interaction,professional facts,hero,resume and dependencies unchanged. All38fallback captures refreshed from actual live Chrome in boththemes,868×600,WebPquality88,1,252,992bytes;previousprovenance retained. Temporary pin/Back authoringCSS restored. Actual desktop4rooms/10objects boththemes,phone390allrooms/objects across themes,narrow320checkpoint/returns,native7cameraactions no-scroll,0console warnings/errors;typecheck and100-inputfreeze pass. Physical-device/hosted and newly induced fallback journey not certified. Evidence:.local/qa/palette-78/report.md;provenance:docs/design/world-stills-provenance.json. Retain existingPID2418preview,.next andtsconfig.tsbuildinfo untilpreview/tooling ends;no newserver/builddirectory/push/deploy.


## Every Angle connected motion — revision80
Title uses a bounded masked entrance;portrait artwork independently uses the existing portrait pose while its three anchor links fade in stationary. Opening andworkbench frames change their perspective through named nativeCSSviewtimelines,with composed static fallback. Only decoration movescontinuously;native scroll,controlgeometry,documentheight andhistory staybrowser-owned. No newdependency,timer ormotioncomponent. SharedPageMotion finishPose appliesclipPath only to thetitle,avoiding clipping neighboring artwork. Existingfirstclick/focus/hidden/reducedmotion/noJS/print/cleanupguards remain. Actualnative frame transforms differ while scrolling;responsive state/evidence and limits in.local/qa/every-angle-80/report.md.


## Whole-site cross-check and native history restoration — revision81, November18,2026

Fresh actual localhost Chrome desktop1512×807,390phone and320×568light; ten widths320–1920 in both themes; full narrow scroll with35entrances, four rooms/ten objects desktop/narrow, board/table/wall/returns, seven native camera controls without page movement, AI selections/keyboard, six role anchors and perspective controls checked. No checked text/control clipping; final warning/error log empty. Found an exact-offset history defect missed by previous anchor-only tests: Contact ResumeBack9027→8686. Root global smooth scrolling caused the reset. Root now defaultsauto; deliberate valid native fragment links opt into smooth only for their journey, cleared on rest/history/lifecycle/preference/cleanup. Final narrow Contact9027→9027, desktop career4931.5→4931.5; smooth link in-flight and auto atrest verified. No customhistory/scrollrestoration, timers, dependencies or fact/3D changes. Onlyglobals.css/PageMotion.tsx amended;98of100inputs preserved. Maintainedtypecheck/freezegates and exact coverage/limits: `.local/qa/every-angle-80-crosscheck/report.md`, gallery`report.html`. PDF bytes unchanged but not freshly downloaded/rendered this turn; OSreduced/noJS/print, physicaldevices/hosted/FPS/formalAX not certified.


## Creative finish / revision82, November18,2026
Owner requests distinctive wholeexperience. Original transparent paper/glassAIart, native4wayselector, converging deliveryplanes,4steppedtechnicalstrata, compactmobilecareerstrip, descending desktopeducation and resolvingcontactframe. ExistingInter/sage/coolcourtyard/nativehistory remain. Sevenexistinghashes amended,twoadditions;93priorinputsunchanged,102total. Fixed320portraitlinkoverflow, toolkitanchorclearance and600/801/1000art-sweepoverflow;do nothideglobaloverflow to maskbounds. Actualdesktop/320all4rooms10objects/returns,desktop7nativecamera no-scroll,6careeranchorsdesktop/narrow,AIstableheight/nativekeys,39entrances/fullnarrowreading,ResumeBackexact, both themes/breakpoints and0finalconsolewarnings/errors. Evidence/limits:.local/qa/creative-finish-82/report.md andreport.html. Physical/hosted/FPS/Lighthouse/formalAXnotcertified. No newprofessionalclaims,3Dengine/camera/fact/resume/dependencychanges,push/deploy.
