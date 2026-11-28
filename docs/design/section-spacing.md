# Homepage section spacing — 15 November 2026

Owner request: check all sections and make their gaps consistent. This narrowly reopens outer homepage spacing, superseding the old full-viewport showcase minimum. Content, typography, controls, artwork and workshop internals are preserved.

## Change

`src/app/page.module.css` supplies one responsive gap: `clamp(80px, 9vw, 128px)`. Each adjacent major section contributes half. The hero retains its32/40px top inset and the existing milestone strip remains part of the introduction. The showcase-to-career transition uses the same complete gap, replacing a roughly460px desktop blank runway. Section fragment margins follow the new half-gap so fixed-header navigation remains clear. Contact flows into the unchanged signature canvas; career stacking retains its required scroll hold.

Only the homepage imports the module. Resume spacing, global tokens, workshop source and all interaction components remain unchanged.

## Actual localhost verification

Existing shared Next preview: `http://portfolio.localhost:3175/`, standalone checkout `/Users/danny/Projects/dnyaneshwar-portfolio`, no backend/auth. Own temporary Chrome tab329647896 closed and viewport reset afterward; no other task tabs or server were stopped.

Measured all eight sections at320×568,390×844,768×1024,1024×768,1440×900 and1920×1080. Insets agree across major sections; no page horizontal overflow. Reviewed desktop showcase/career, Approach/AI, AI/Background and Background/Contact transitions; phone Approach/AI, Contact/signature and career/workflow transitions. Native Experience, Approach, About and Contact navigation remain clear of the header. Phone2018 year link lands at134px with2018 active. Browser warning/error log empty. Node22.23.5 `npm run typecheck` passed. Physical-device rendering is not certified by browser viewport checks. The full freeze verifier reports concurrent drift in `src/lib/atelierScene.ts`; that workshop source was not modified or re-baselined here. This is scoped spacing verification, not whole-site freeze certification.

Evidence: `.local/qa/section-spacing/measurements.json`, desktop-showcase.png, desktop-background-contact.png, mobile-transition.png and mobile-career-workflow.png. Measurements taken immediately after a resize may include the existing short reveal transform; settled showcase gap was128px on desktop. Source before snapshot and hashes are retained alongside evidence.

## Retention

No new server or compiler directory created. Existing `/Users/danny/Projects/dnyaneshwar-portfolio/.next` and `tsconfig.tsbuildinfo` remain in use by the shared preview/workshop task; retain until that preview is no longer needed, then the owning task must check live references before cleanup. Local QA evidence is retained for this spacing decision. No Git mutation, production build or deployment.


## Owner correction — desktop viewport chapters

The owner found the compact desktop rhythm too dense and explicitly requested one chapter per viewport, entrance animation and section snapping. This supersedes the prior desktop compact-showcase decision above; mobile80px spacing remains.

At width1024px+ and height600px+, major sections have a minimum height of100svh minus the78px desktop header. The hero and68px milestone strip share the first viewport. Showcase content is vertically centered in its own reading screen; career history follows separately. Approach, workflow, capabilities, background and contact are balanced within their chapter. Taller content is never clipped or fixed-height: the workshop and full career continue naturally. Native CSS `scroll-snap-type: y proximity` and normal stops assist chapter arrival without wheel/touch interception. Career intro is an additional snap target. Phones and short windows disable snap and viewport minima. Reduced-motion disables snap/reveals; no-JS content remains visible. Resume is outside the homepage selector and retains no snapping.

PageMotion reuses its existing once-only IntersectionObserver for hero copy/milestones, workshop introduction, workflow columns and contact columns. No workshop scene, room, camera, marker, canvas, text or control implementation was changed. Existing520ms entrance becomes650ms translation/600ms opacity on the homepage. Existing focus-visible/reduced-motion fallback remains.

Actual shared localhost Chrome verification:1440×900 sections822px,1920×1080 sections1002px;1024×768 uses690px minima and lets the denser AI section grow to703px. Forward native wheel from Approach snaps AI section to78.24px; reverse returns Approach to78.24px.2018 native year link still lands at102.05px with2018 active; reverse wheel changes active career to2021 without snapping away. Fresh320×568 and390×844 pages have no horizontal overflow and snap none.1440×500 has no snap or viewport minima. Contact and showcase desktop screenshots show a single centered chapter. Resume navigation clears homepage snap. Browser warning/error log empty; typecheck passed underNode22.23.5.

During rapid desktop-to-phone resizing, workshop overlay marker coordinates temporarily produced horizontal overflow until reload. Fresh phone loads were clean. This observation is retained in `.local/qa/viewport-sections/checks.json`; workshop source is owned by the concurrent task and was neither modified nor silently masked here. Physical-device gesture/performance and OS reduced-motion runtime are not certified by these viewport checks; reduced-motion guards were source-reviewed.

Evidence: `.local/qa/viewport-sections/desktop-approach.png`, desktop-ai-chapter.png, desktop-contact.png, mobile-contact.png and checks.json. Task tab329647903 closed and viewport reset. Existing shared preview and its.next/tsconfig.tsbuildinfo remain retained under the removal condition above. Only page.module.css and PageMotion.tsx hashes were amended; concurrent workshop scene drift is not adopted into this freeze.


## Final section motion review — 15 November 2026

Full actual-localhost desktop1440×900 and phone390×844 walkthroughs covered hero/milestones, workshop entry and long-section reading flow, production showcase, career entry/year navigation, Before/After workflow, Approach, AI capabilities, Background, Contact, signature/footer and return navigation. All recorded reading positions have no horizontal page overflow or visible content stranded in a waiting reveal state. Desktop sections retain822px minimums and gentle proximity snapping; long workshop/career content scrolls freely. Once-revealed content stays visible on return.

One preventative correction: `.career-intro` is a snap target, so its entrance now fades without translating the target itself. Fresh load confirms waiting opacity0 with translate none; arrival confirms opacity1, translate none and heading top109.98px below the header. Explicit focus-within transition none keeps keyboard-reached content immediate. No section geometry/content/font changes.

Desktop Before/After switch: section height822px and scrollY4816 before/after. Mobile native visible-control tap: height1094.88px and scrollY5870 before/after; keyboard Left returns to Before at the same scroll position. Initial Playwright locator probes auto-scrolled to the tiny native input; direct coordinate tap and keyboard checks isolated this from actual layout behavior. Do not misreport that automation scroll as a product layout jump.

Fresh320×568,768×1024,1024×768 and1440×500 checks confirm no horizontal overflow and no visible waiting content. Snap is enabled only at1024×768 among those sizes; phones/tablet/short window retain natural reading. No console warnings/errors were observed. Reduced-motion and no-JS/focus fallbacks were reviewed in source; no physical iOS/Android, OS preference runtime or frame-rate certification is claimed. Existing workshop scene edits and its earlier live-resize marker observation remain outside this motion correction.

Evidence: `.local/qa/section-motion-final/checks.json`, desktop-career.png, mobile-contact.png and scoped source snapshot. Shared preview PID25325 remains running; own Chrome tab329647907 was closed, viewport reset requested. No workshop task messages, scene edits, extra server, compiler output directory, Git operation or deployment. Existing shared.next and tsconfig.tsbuildinfo retained for the ongoing preview under the removal condition above.
