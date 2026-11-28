# Connected world — November 16, 2026

## Intent and authority
The owner authorized the Natochi-reference recommendation: make the existing courtyard a coherent spatial reading experience. Preserve the original hero, building geometry/materials, native resume, page anchors, professional facts, Inter, sage themes and Connected Fieldnotes rules. This is a refinement of the selected existing visual target, not an image-to-code clone or a new visual concept requiring selection. No new raster asset, dependency, product identity, claim, release or remote service.

## Before
The building and its explanatory story occupied consecutive blocks. Object selection often moved the scene above the viewport while the reader was below it. All room/object exits reset rotation, tilt and zoom. The sidebar of the story repeated dates already present in its heading and role records. Screenshots: .local/qa/connected-world/before-*.jpg.

## Interaction storyboard
| State | Scene | Native reading | Return |
| --- | --- | --- | --- |
| Overview | Whole two-level courtyard; four room pins and direct staircase/checkpoint targets | Short route through education and one employer; choose any room | Existing page navigation remains available |
| Room | Camera approaches selected space; objects become discoverable | Exact role dates/titles and an object index beside the scene on desktop | Overview restores its previous camera |
| Object | Close inspection; existing board leaf, software layers, table pages or sequential stair labels | Object story beside scene; concise native content and relevant controls | Back to room restores that room camera |
| Mobile | Same scene and controls, above native reading, no text overlay on artwork | Compact one-column story, course list expandable, all 44px actions | Same two-level return, page scroll remains native |
| Reduced motion / no WebGL | Existing guarded motion or native fallback | No content depends on animation/WebGL | Same native room/object choices |

## Design decisions
Preserve mode. Existing variance 6, motion 5, density 4; refinement 6/6/3. Open editorial inspector shares a vertical rule with the scene. No glass card, additional mascot, cinematic scroll capture, new tree artwork or decorative progress meter. All camera actions remain explicit. Broad AI examples match the already accepted documents, knowledge, content and workflow areas; assistants remain selected examples.

## Verification plan
Actual shared localhost Chrome preview: four rooms, ten objects, both table pages, three board stages and board tap/drag distinction, layer open/close, course disclosure and staircase-to-role, next chapter direct entry, room and Overview returns, camera limits and remembered views, keyboard arrows/Escape, mobile 390/320 and desktop/tablet, themes, offscreen resize, native resume Back and unchanged hero. Source checks supplement browser evidence. Physical iOS/Android and hosted proof remain untested.

## Retention
Reuse shared preview PID81648 at127.0.0.1:3175. Keep .next and tsconfig.tsbuildinfo while ongoing preview/tooling needs them; remove only after owning runtime stops and continued use is ruled out. QA captures and pre-change source snapshots are local review/recovery evidence, not build caches.

## Implemented result
- A shared scene/story composition replaces the detached story block. Desktop >=1000px keeps the scene beside an open ruled inspector; all ten closed object stories reserve632px at the tested1280px desktop width. 700–999px keeps the native heading/body reading split beneath the scene; phones stack normally. Expanded course notes and enlarged text can grow naturally.
- One spatial breadcrumb identifies Overview, room and object. Dates/titles remain native. Software-layer controls now sit with their explanation. The13 course subjects use an optional native disclosure; the3D stair labels still reveal sequentially.
- A bounded15-view cache remembers room/object rotation, tilt and zoom. Back to room and Overview restore their own camera. Camera buttons do not scroll the page, including on320x568.
- The table turns by direct tap, with native tabs synchronized. Its AI page uses Read/Find/Create/Act, matching the compact broader-AI section. Context links lead to Internal tools or Applied AI; role screens retain timeline links. No new professional claim or named product.
- Native Resume navigation remains an ordinary anchor. One optional, bounded per-tab session snapshot is tied to the browser-owned NavigationHistoryEntry.key. It restores the selected room/object, camera, table page, board stage and software-layer state on a matching return or cached pageshow. It never changes URLs, replaces history, adds entries, intercepts navigation or sets scroll restoration. Unsupported APIs, unavailable storage, invalid data and a different entry keep normal navigation. Only the latest saved entry is retained, up to15 views and20KB input. No visitor identity, analytics or network storage.
- Disposal explicitly releases a retired renderer context after removing context-loss listeners; input/resize scheduling reads current document visibility. A readable native fallback replaces the decorative unavailable-scene rows. These changes do not prove Chrome GPU recovery or a memory defect fixed.

## Verification and limits
Current local evidence is in design-qa.md and .local/qa/connected-world. All four rooms and ten objects were exercised in Chrome before its GPU interruption, then again against the final source in the in-app browser. Final desktop closed-object story heights are632px; final390px phone objects have zero measured native overflow.320px light and short568px-height camera checks pass. Native board/tap/drag, table pages, layers, course/landing, checkpoint, camera bounds/returns, keyboard and offscreen marker resize were checked. Fresh desktop Resume Back restores Shared plan at120%; phone Back restores the AI page. Chrome native Back also restores Mechanical Engineering after a fresh source load, while its3D view remains unavailable.

Chrome later reports GL_VENDOR/GL_RENDERER Disabled and cannot create WebGL contexts, including in a temporary fresh tab. The browser's GPU settings and other active tabs/processes were left alone. Final3D/layout checks use the actual localhost app in the in-app browser, not a mocked scene. Final Chrome graphics recertification remains blocked. Physical phones, Safari, OS reduced-motion toggling, hosted/runtime performance and production are not certified.

Relevant API sources: [Three renderer lifecycle](https://threejs.org/docs/pages/WebGLRenderer.html), [browser-owned history entry key](https://developer.mozilla.org/en-US/docs/Web/API/NavigationHistoryEntry/key), [cached-page pageshow](https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event). Installed Next16.4.6 native-history guidance and app-router cached-page restoration were read. Next may replace its own history metadata; the final implementation therefore uses the browser entry key and a bounded session snapshot, preserving native route history.


## Browser graphics fallback repair — revision72,November17,2026
The owner showed the blank Chrome pane and3development issues. All3were the same disabled-WebGL context failure. The app now acquires one native context before constructing Three with it; expected unavailability avoids Three's redundant creation-error logs without suppressing console output. Original graphics/materials/geometry and native history remain unchanged.

When WebGL is unavailable,19genuine still views in eachtheme replace the blank area. Native room/object/board/table/layer choices select the matching captured view. Stillview status is explicit; no orbit controls pretend to manipulate a picture. Try3Dagain is manual,busy-guarded and preserves the current image while attempting. No retry loop or browser graphics-setting change. A later successful renderer restores the current selection,boardstage and remembered camera; successful in-place recovery itself remains unverified while Chrome's GPU stays unavailable.

Assets:38WebPs,1,011,696bytes,actual752×520courtyard captures,format conversion only. UI pins/Back hidden via temporary authoringCSS,removed before verification. Provenance:world-stills-provenance.json. Recapture the affected states in both themes when scene artwork changes. Images mount only in fallback,2selectedthemefiles/1visible;healthy3Dhas0stills.

Actual fresh Chrome fallback:10objects,board3stages,table/layers,returns,retry,nativeResumeBack;320–1512px checked breakpoints have0visible native overflow.320native retry preserves scroll1440/document9786.0newJSerrors/0issuebadge after clean load. HealthyIAB:10objects,1canvas/0stills,320phone zoom/reset,0warnings/errors. Typecheck and100-input revision72freeze pass;59other frozen inputs unchanged. No claim that Chrome GPU is repaired;no physical-device/hosted certification. Exact evidence and retention:.local/qa/webgl-recovery-72/report.md.


## Actual Chrome live3D recovery — November17,2026
The owner explicitly authorized a normal Chrome relaunch. Same revision72source now renders actualWebGL in Chrome:1canvas/0stillimages in both restored portfolio tabs. All4rooms/10objects verified at1512×863 and390×844,includingzoom/reset/roommemory;camera bounds,board/tablephysicaltaps,layers,13-subjectcourse/landing,directphonecheckpoint,keyboard andnativeResumeBack pass. Six widths320–1512have0document/checkedvisiblecopyoverflow;short320×568camera keepsscroll1471.5.0warnings/errors.

No application code/asset/geometry/history change was needed;100frozeninputs match. The still fallback remains solely for genuine WebGLunavailability. BrowserGPU/internal URL inspection was blocked by policy and was not bypassed;ordinaryowner-approvedrelaunch cleared the observableWebGLfailure. The exact initiatingGPUcause and permanentdriverrepair remain unproven. Priorfailureproof remains dated history;currentChrome is verifiedlive. Exactfresh evidence/limits/retention:.local/qa/chrome-live-recovery/report.md.


## Courtyard palette — revision78, November18,2026
Owner explicitly rejects warm beige/brown/olive art. Native Three materials/textures/lighting now use cool stone, slate, pale ash and teal under neutral daylight. Workshop-specific dark/light backdrop and subtle glow match it; neighboring AI transition begins with the same tone. Geometry,cameras,interaction,professional facts,hero,resume and dependencies unchanged. All38fallback captures refreshed from actual live Chrome in boththemes,868×600,WebPquality88,1,252,992bytes;previousprovenance retained. Temporary pin/Back authoringCSS restored. Actual desktop4rooms/10objects boththemes,phone390allrooms/objects across themes,narrow320checkpoint/returns,native7cameraactions no-scroll,0console warnings/errors;typecheck and100-inputfreeze pass. Physical-device/hosted and newly induced fallback journey not certified. Evidence:.local/qa/palette-78/report.md;provenance:docs/design/world-stills-provenance.json. Retain existingPID2418preview,.next andtsconfig.tsbuildinfo untilpreview/tooling ends;no newserver/builddirectory/push/deploy.
