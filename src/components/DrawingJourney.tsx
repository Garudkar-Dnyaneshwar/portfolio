import styles from './DrawingJourney.module.css';

// These uninterrupted pen strokes use absolute coordinate pairs. JourneyThread
// follows the same paths, in reverse on alternate rows, at the rendered scale.
const sketches = [
  [
    'Drafting',
    'I studied mechanical engineering in 2013–17.',
    'M 0 80 L 41 80 C 41 15 139 15 139 80 C 139 145 41 145 41 80 L 63 80 C 63 44 117 44 117 80 C 117 116 63 116 63 80 L 90 80 L 164 54 C 164 12 228 12 228 54 C 228 96 164 96 164 54 L 196 54 L 240 80 L 260 80',
  ],
  [
    'My first role',
    'In 2018 I built e-commerce features in React.',
    'M 0 80 L 30 80 L 30 37 Q 30 20 47 20 L 213 20 Q 230 20 230 37 L 230 123 Q 230 140 213 140 L 47 140 Q 30 140 30 123 L 30 80 L 30 49 L 230 49 L 230 80 L 260 80',
  ],
  [
    'Dashboards',
    'I maintained screens that showed stock levels.',
    'M 0 80 L 53 80 L 53 22 Q 53 10 65 10 L 195 10 Q 207 10 207 22 L 207 138 Q 207 150 195 150 L 65 150 Q 53 150 53 138 L 53 80 L 207 80 L 260 80',
  ],
  [
    'Working with AI',
    'I ask AI for edge cases and test them myself.',
    'M 0 80 L 45 80 L 130 20 L 215 80 L 130 140 L 45 80 L 130 80 L 130 20 L 45 42 L 130 80 L 215 118 L 130 140 L 130 80 L 215 42 L 130 20 L 130 140 L 45 118 L 130 80 L 215 80 L 260 80',
  ],
  [
    'Leading a team',
    'I help sales and development agree on priorities.',
    'M 0 80 L 45 80 Q 45 48 75 48 Q 105 48 105 80 L 130 80 L 130 55 C 91 55 91 3 130 3 C 169 3 169 55 130 55 L 130 80 L 155 80 Q 155 48 185 48 Q 215 48 215 80 L 185 80 L 185 105 Q 185 123 165 123 L 95 123 Q 75 123 75 105 L 75 80 L 260 80',
  ],
  [
    'Dnyaneshwar Garudkar',
    'Still asking how things fit together.',
    'M 0 80 C 53 79 80 49 90 22 C 97 4 43 144 59 129 C 227 23 44 2 32 60 C 22 96 156 79 189 38 C 199 6 122 35 118 98 C 113 146 192 61 180 76 C 143 186 103 157 179 103 C 225 75 184 93 205 98 Q 215 99 222 88 Q 223 98 230 94 L 260 80',
  ],
] as const;

function Gear({ teeth, r }: { teeth: number; r: number }) {
  const points = Array.from({ length: teeth * 4 }, (_, n) => {
    const a = (Math.PI * n) / (2 * teeth);
    const radius = n % 4 < 2 ? r : r - 9;
    return [Math.cos(a) * radius, Math.sin(a) * radius].map((v) => v.toFixed(2)).join(',');
  });
  return (
    <g className={styles.cog}>
      <polygon points={points.join(' ')} />
      <circle r={r * 0.41} />
      <circle r={r * 0.17} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} transform={`rotate(${a})`} d={`M0 ${r * 0.48}V${r * 0.72}`} />
      ))}
    </g>
  );
}

function Detail({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <path className={styles.fine} d="M14 80H245M90 0V157M196 2V105M43 110v38h99v-38M38 153l11-11m86 11 11-11" />
          <g transform="translate(90 80)">
            <Gear teeth={16} r={67} />
          </g>
          <g transform="translate(196 54) rotate(-6)">
            <Gear teeth={12} r={51} />
          </g>
        </>
      );
    case 1:
      return (
        <>
          {[50, 64, 78].map((x) => (
            <circle key={x} cx={x} cy="35" r="3" fill="currentColor" />
          ))}
          <path d="M95 77 72 96l23 19m53-38 23 19-23 19m-13-49-26 58" />
          <path className={styles.caret} d="M190 76v39" />
        </>
      );
    case 2:
      return (
        <>
          <path d="M72 63V51h15v12m12 0V41h15v22m12 0V30h15v33m12 0V47h15v16" />
          <path className={styles.trend} pathLength="1" d="M77 43 105 32 132 20 164 34 185 23" />
          <path className={styles.fine} d="M65 63h123M69 27h31" />
        </>
      );
    case 3:
      return (
        <>
          <path className={styles.fine} d="M45 42V118M215 42V118M45 42 215 118M45 118 215 42" />
          {[
            [45, 42],
            [45, 80],
            [45, 118],
            [130, 20],
            [130, 80],
            [130, 140],
            [215, 42],
            [215, 80],
            [215, 118],
          ].map(([x, y]) => (
            <circle key={x + ',' + y} cx={x} cy={y} r={x === 130 ? 10 : 7} fill="var(--background)" />
          ))}
        </>
      );
    case 4:
      return (
        <>
          <circle cx="75" cy="30" r="17" />
          <circle cx="185" cy="30" r="17" />
          <circle cx="130" cy="123" r="24" fill="var(--background)" />
          <path className={styles.tick} pathLength="1" d="m119 122 8 9 16-17" />
        </>
      );
    default:
      return <path className={styles.fine} d="M22 129 244 108M48 140l141-14" />;
  }
}

export function DrawingJourney() {
  return (
    <section className={`page-width ${styles.story}`} id="one-line" aria-labelledby="line-title">
      {/* Existing #workshop bookmarks land on the drawing too. */}
      <header id="workshop" data-appear-group>
        <p className="folio-note" data-appear="fade" data-draft>
          One continuous line
        </p>
        <h2 id="line-title" data-appear="heading" data-draft>
          It started with <span className="accent-phrase">a drawing.</span>
        </h2>
        <p data-appear="copy" data-draft>
          I started with machine parts. Today I work with people to build software.
        </p>
      </header>
      <ol className={styles.paper} role="list">
        {sketches.map(([title, caption, path], index) => (
          <li key={title}>
            <div className={styles.drawing}>
              <svg viewBox="0 0 260 160" aria-hidden="true" focusable="false">
                <path data-pen d={path} className={styles.trace} />
                <Detail index={index} />
              </svg>
              {index === 2 && (
                <label className={styles.check}>
                  <input type="checkbox" aria-label="Show trend in the chart" />
                  <span aria-hidden="true" />
                </label>
              )}
            </div>
            <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p>{caption}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
