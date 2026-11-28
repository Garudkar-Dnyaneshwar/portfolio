# Personal workflow story — 14 November 2026

Owner authorized the proposed before/after requirement-workflow story in the portfolio side conversation, with no product traces or interruption of the workshop task.

## Meaning and placement

A compact case story after the six-role career history and before Approach. The existing role description states responsibility; this section makes one confirmed example understandable. The owner described sales requests discussed in meetings, tracked in Excel, assigned deadlines, implemented and handed over, with poor cross-team visibility. He identified this gap and built a shared internal platform where sales and development can see work in progress, completed work and deadlines. Requirement tracking is one example of broader internal-tool work, not its whole scope.

No platform identity, private interface, client data, technical architecture, invented dates, metrics or outcomes. No claims of hiring, direct reports, speed improvement or automation. Text is an anonymous summary of owner testimony, not independently verified employer evidence.

## Implementation

`src/components/WorkflowStory.tsx` and `WorkflowStory.module.css`, imported/mounted once in `src/app/page.tsx`. Server-rendered semantic section, fieldset and native Before/After radios. CSS :has controls visibility; no added client JavaScript, timer, dependency or backend. Before shows a dashed handoff line; After shows a single sage connection. Mobile uses vertical stages, wider layouts horizontal stages; two-column composition starts at960px. Existing Inter/palette/24px section heading/16px body retained. One quiet surface, no repeated card borders.

Both panels occupy the same grid area and reserve their natural maximum height. Hidden panel is excluded from the accessibility tree via visibility:hidden. Native arrow-key selection and44px label targets.220ms opacity transition; reduced-motion disables transitions, forced-colors retains selection outline and native semantic control, print shows both stories. Reduced-motion/forced-colors/print are source-reviewed, not actual OS/device certification.

## Actual localhost verification

Shared serverPID25325 at127.0.0.1:3175, checkout /Users/danny/Projects/dnyaneshwar-portfolio, route http://portfolio.localhost:3175/#workflow-story. Personal static public page; no tenant/backend data actions. Dedicated Chrome QA tab329647832, closed after verification; temporary viewport override reset.

Actual desktop1440x900 and mobile390x844 visual review; responsive matrix320,600,800,960,1440 widths at900px height. Both states tested through actual labels; no document or visible child horizontal overflow. Each label88x44px. Before/After section heights identical per viewport, including1225.27px at320 and697.37px at1440. Keyboard ArrowRight/ArrowLeft select expected panels,2px focus outline. AX tree exposes only the selected story. Browser warning/error log empty. No physical-phone touch/FPS certification claimed.

Typecheck passed with Node22.23.5 (`npm run typecheck`). Before typecheck:735GiB free disk,84percent memory free. Source review found and corrected an overly broad border-style declaration that thickened the desktop connector; final screenshot has a single thin sage line. Page diff contains only the new import and mount; no workshop files, hero/footer components, profile, resume or global styles edited by this task. No task contact, server restart, dependency/Git/release operation.

## Evidence and retention

.local/qa/workflow-story/page-before.tsx, viewport-metrics.json, desktop-after.png and mobile-after.png retained as local source recovery/QA evidence. The scoped freeze amendment updates only page.tsx and adds the two new component files; unrelated active changes remain independent.

No task-owned server or compiler directory created. Shared /Users/danny/Projects/dnyaneshwar-portfolio/.next and /Users/danny/Projects/dnyaneshwar-portfolio/tsconfig.tsbuildinfo remain for the active preview; remove only after preview owner confirms closure/no consumers and live-reference checks pass. No disposable task-owned build output remains to clean.


## Final desktop/mobile review — 14 November 2026

Owner requested final typography, spacing and switching review. Found a28px stage offset at360px: Before heading wrapped into three lines while After used two. Previous validation measured overall panel height but missed internal row alignment. Corrected with four shared intrinsic CSS subgrid rows; both headings and subsequent stages now align without fixed heights or text clipping. Removed the visibility transition so the outgoing story leaves immediately while the incoming story fades in over180ms, avoiding overlapping text. Print resets the subgrid to block. Only WorkflowStory.module.css changed; content, page integration, workshop and other sections were not edited.

Actual shared localhost Chrome QA tab329647837. Visual checks at960desktop,320/360mobile and1440desktop; initial boundary inspection at599/600 and959/960. Final source matrix320,360,390,600,960,1440: no visible child or document horizontal overflow; both panel height and relative step Y match for both states. At360 both headings84px and step offset173.695px. Stable type scale across widths: section24px, panel20px, body/stage16px, details14px. Existing44px targets remain. Arrow-key selection verified each width; selected control has2px focus outline. Six repeated desktop toggles retained section top373.296875px and height697.3671875px exactly. AX exposes only selected story; browser warnings/errors empty. Reduced-motion, forced-colors and print remain source-reviewed; physical-device certification not claimed.

Typecheck passed under Node22.23.5;736GiB free disk/85percent memory free before check. Evidence: .local/qa/workflow-story/final-metrics.json, repeated-switching.json, final-mobile-360.png, final-desktop.png and styles-before-final.css. Temporary viewport reset and task tab closed. Shared previewPID25325 preserved; no new server/compiler directory and no task-owned disposable build output. Retain existing .next and tsconfig.tsbuildinfo for the ongoing preview under the removal condition above. Scoped manifest amendment includes only the changed CSS hash; no whole-site freeze or workshop verification claim.


## Current presentation — revision43, 15 November 2026
The current section remains immediately after the world, before the AI case and career history. Personal copy now distinguishes What I noticed and What I built. The After view connects Sales and Development to one platform, then Register requirements / Plan deadlines / Follow progress and completion. Both stories retain shared intrinsic grid rows, native radios, keyboard selection and equal-height switching. A visible illustration caption avoids implying private product UI. No profile facts, private system details or outcomes changed. Eight-width actual verification and source boundaries:design-qa.md, Reference-led work presentation.


## Owner-authorized compact layout — revision60
This supersedes the three-paragraph intro and native Before/After switcher. The homepage case now uses one ownership sentence and a static comparison of scattered Meeting/Excel/Handover steps with a shared requirement workflow. Both states remain visible:two columns at700px+,natural stacking on phones. Text137->66visible words;390px section1314->909px with meaningful text14px minimum. Exact values/limitations and final screenshots are in design-qa.md. Full work rationale remains in profile/internal platform object;resume/PDF and all professional facts unchanged.
