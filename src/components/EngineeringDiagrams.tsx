const descriptions = [
  'Illustrative note interface: enter a release-plan title, save it and receive feedback.',
  'Illustrative Node.js request: check input, apply access rules, save and return a result.',
  'Illustrative storage choice: a relational row in MySQL or a document in MongoDB, selected for the task.',
  'Illustrative optional AI step: generate a suggestion, review it and decide whether to use it.',
];

/** A deliberately small teaching example, not employer work or a connected application. */
export function StackDiagram({ active }: { active: number }) {
  return (
    <figure className="request-study workbench-study" id="stack-walkthrough">
      <figcaption><span>A note, across the stack.</span><span className="workbench-step" aria-label={`Perspective ${active + 1} of 4`}>0{active + 1} / 04</span></figcaption>
      <svg className="stack-diagram workbench-diagram" viewBox="0 0 520 420" fill="none" role="img" aria-label={descriptions[active] ?? descriptions[0]}>
        <defs>
          <linearGradient id="workbench-wash" x1="52" y1="80" x2="460" y2="348" gradientUnits="userSpaceOnUse"><stop stopColor="#f28d75" stopOpacity=".08" /><stop offset="1" stopColor="#f28d75" stopOpacity="0" /></linearGradient>
        </defs>
        <path className="workbench-backplane" d="M80 66H472V330M64 80H456V346" />

        <g className="workbench-stage" data-active={active === 0} aria-hidden={active !== 0}>
          <rect className="workbench-panel" x="40" y="96" width="408" height="260" rx="12" />
          <path className="workbench-divider" d="M40 148H448" />
          <text className="walk-title" x="68" y="131">Notes</text>
          <path className="workbench-icon" d="M414 114v18m-9-9h18" />
          <text className="walk-label" x="68" y="188">Title</text>
          <rect className="workbench-input" x="68" y="202" width="352" height="58" rx="5" />
          <text className="walk-body" x="84" y="239">Release plan</text>
          <path className="workbench-caret walk-motion" d="M244 217v30" />
          <path className="workbench-tick" d="m68 305 6 6 11-13" /><text className="walk-small" x="96" y="312">Saved</text>
          <rect className="workbench-button" x="268" y="282" width="152" height="48" rx="6" />
          <text className="walk-button-label" x="290" y="313">Save note</text>
          <circle className="workbench-tap walk-motion" cx="408" cy="327" r="13" />
          <path className="workbench-pointer" d="m401 314 6 26 6-9 10-4-22-13Z" />
          <path className="workbench-footline" d="M68 382H420" />
          <text className="walk-small" x="68" y="407">React</text>
        </g>

        <g className="workbench-stage" data-active={active === 1} aria-hidden={active !== 1}>
          <rect className="workbench-panel" x="40" y="96" width="408" height="260" rx="12" />
          <path className="workbench-divider" d="M40 148H448" />
          <text className="walk-title" x="68" y="131">POST /notes</text>
          <path className="workbench-icon" d="m392 115-8 8 8 8m17-16 8 8-8 8" />
          <path className="workbench-route" d="M124 213H364" />
          <circle className="workbench-check" cx="124" cy="213" r="24" /><path className="workbench-tick" d="m114 213 7 7 13-15" />
          <circle className="workbench-check walk-process-two" cx="244" cy="213" r="24" /><path className="workbench-tick" d="m234 213 7 7 13-15" />
          <circle className="workbench-check walk-process-three" cx="364" cy="213" r="24" /><path className="workbench-tick" d="m354 213 7 7 13-15" />
          <circle className="workbench-tap walk-motion" cx="124" cy="213" r="30" />
          <circle className="workbench-tap walk-motion walk-delay-one" cx="244" cy="213" r="30" />
          <circle className="workbench-tap walk-motion walk-delay-two" cx="364" cy="213" r="30" />
          <text className="walk-body walk-center" x="124" y="267">Check</text><text className="walk-body walk-center" x="244" y="267">Save</text><text className="walk-body walk-center" x="364" y="267">Reply</text>
          <path className="workbench-divider" d="M68 291H420" />
          <text className="walk-small" x="68" y="328">Input + access rules</text>
          <path className="workbench-footline" d="M68 382H420" />
          <text className="walk-small" x="68" y="407">Node.js</text>
        </g>

        <g className="workbench-stage" data-active={active === 2} aria-hidden={active !== 2}>
          <rect className="workbench-panel" x="40" y="96" width="408" height="260" rx="12" />
          <path className="workbench-divider" d="M40 148H448" />
          <text className="walk-title" x="68" y="131">Choose the model</text>
          <text className="walk-label" x="68" y="187">MySQL</text>
          <rect className="workbench-record" x="68" y="203" width="152" height="91" rx="5" />
          <path className="workbench-divider" d="M68 233H220M109 203V294" />
          <text className="walk-small" x="79" y="226">id</text><text className="walk-small" x="122" y="226">title</text>
          <path className="workbench-record-line" d="M80 255h16m27 0h77m-120 22h16m27 0h53" />
          <text className="walk-label" x="268" y="187">MongoDB</text>
          <rect className="workbench-record" x="268" y="203" width="152" height="91" rx="5" />
          <path className="workbench-brace" d="M286 218c-7 0-7 8-7 15s-3 10-7 10c4 0 7 3 7 10s0 20 7 20m115-55c7 0 7 8 7 15s3 10 7 10c-4 0-7 3-7 10s0 20-7 20" />
          <path className="workbench-record-line" d="M297 225h88m-88 20h58m-58 20h75" />
          <text className="walk-small walk-center" x="244" y="254">or</text>
          <path className="workbench-choice" d="M144 309v15h200v-15M244 324v17" />
          <circle className="workbench-tap walk-motion" cx="244" cy="324" r="11" />
          <path className="workbench-footline" d="M68 382H420" />
          <text className="walk-small" x="68" y="407">Release plan → record</text>
        </g>

        <g className="workbench-stage" data-active={active === 3} aria-hidden={active !== 3}>
          <rect className="workbench-panel" x="40" y="96" width="408" height="260" rx="12" />
          <path className="workbench-divider" d="M40 148H448" />
          <text className="walk-title" x="68" y="131">Suggest, then review</text>
          <path className="workbench-optional" d="M113 181H375" />
          <text className="walk-label" x="68" y="212">AI suggestion</text>
          <rect className="workbench-input" x="68" y="228" width="352" height="49" rx="5" />
          <text className="walk-body" x="84" y="260">Plan the release.</text>
          <path className="workbench-choice" d="M244 278v19M244 297H144v12m100-12h100v12" />
          <text className="walk-label walk-center" x="144" y="335">Keep</text><text className="walk-label walk-center" x="344" y="335">Edit</text>
          <circle className="workbench-tap walk-motion" cx="244" cy="297" r="12" />
          <path className="workbench-footline" d="M68 382H420" />
          <text className="walk-small" x="68" y="407">Optional · reviewed by a person</text>
        </g>
      </svg>
      <p className="request-caption">Illustrative workflow</p>
    </figure>
  );
}
