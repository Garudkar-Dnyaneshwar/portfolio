import styles from './DrawingJourney.module.css';

// Each path is one uninterrupted pen stroke. The same geometry is both the
// finished illustration and the route for the page marker.
type Stroke = [d: string, style?: string, control?: 'trend' | 'knob'];

function circle(x: number, y: number, r: number): string {
  return `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`;
}

function gear(x: number, y: number, r: number, teeth: number, style: string, phase = 0): Stroke[] {
  const point = (a: number, radius: number) =>
    `${(x + Math.cos(a + phase) * radius).toFixed(2)} ${(y + Math.sin(a + phase) * radius).toFixed(2)}`;
  const rim = Array.from({ length: teeth * 4 }, (_, i) =>
    point(Math.PI + i * Math.PI / (2 * teeth), i % 4 < 2 ? r : r - 9));
  const spokes = Array.from({ length: 6 }, (_, i) => {
    const angle = Math.PI + i * Math.PI / 3;
    const a = point(angle, r * .41);
    const b = point(angle, r * .73);
    return i % 2 ? `M${a}L${b}` : `M${b}L${a}`;
  });
  return [`M${rim.join('L')}Z`, circle(x, y, r * .73), ...spokes,
    circle(x, y, r * .41), circle(x, y, r * .17)].map(d => [d, style]);
}

const sketches: [string, string, Stroke[]][] = [
  ['Drafting', 'I studied mechanical engineering in 2013–17.', [
    ['M0 80H90', styles.trace], ['M90 5V155', styles.fine],
    ['M90 148H43V110', styles.fine], ['M38 153l11-11', styles.fine],
    ...gear(90, 80, 67, 16, styles.driver),
    ['M90 80L196 54', styles.fine], ['M196 4V105', styles.fine],
    ...gear(196, 54, 51, 12, styles.follower, -.105),
    ['M142 110V148H90', styles.fine], ['M136 153l11-11', styles.fine],
    ['M196 54L240 80H260', styles.trace],
  ]],
  ['My first role', 'In 2018 I built e-commerce features in React.', [
    ['M0 80H30', styles.trace],
    ['M30 80V37Q30 20 47 20H213Q230 20 230 37V123Q230 140 213 140H47Q30 140 30 123Z', styles.trace],
    ['M30 49H230', styles.trace],
    ...[78, 64, 50].map((x): Stroke => [circle(x, 35, 2.8), styles.pin]),
    ['M95 77 72 96l23 19'], ['M109 124l26-58'], ['M148 77l23 19-23 19'],
    ['M190 115V76'], ['M230 80H260', styles.trace],
  ]],
  ['Dashboards', 'I maintained screens that showed stock levels.', [
    ['M0 80H53', styles.trace],
    ['M53 80V22Q53 10 65 10H195Q207 10 207 22V138Q207 150 195 150H65Q53 150 53 138Z', styles.trace],
    ['M53 80H207', styles.trace], ['M188 63H65', styles.fine],
    ['M72 63V51h15v12'], ['M99 63V41h15v22'], ['M126 63V30h15v33'], ['M153 63V47h15v16'],
    ['M185 23 164 34 132 20 105 32 77 43', styles.trend, 'trend'],
    ['M162 115a16 16 0 0 1-16 16h-32a16 16 0 0 1 0-32h32a16 16 0 0 1 16 16', styles.track],
    [circle(146, 115, 12), styles.knob, 'knob'], ['M207 80H260', styles.trace],
  ]],
  ['Working with AI', 'I ask AI for edge cases and test them myself.', [
    ['M0 80H45', styles.trace],
    ['M45 80 130 20 215 80 130 140 45 80 130 80 130 20 45 42 130 80 215 118 130 140', styles.trace],
    ['M130 140V80L215 42 130 20', styles.trace],
    ['M130 140 45 118 130 80H215', styles.trace],
    ['M215 118V42', styles.fine], ['M45 42V118', styles.fine],
    ...[[45,118],[45,80],[45,42],[130,20],[130,80],[130,140],[215,118],[215,80],[215,42]]
      .map(([x,y]): Stroke => [circle(x,y,x === 130 ? 10 : 7), styles.node]),
    ['M215 80H260', styles.trace],
  ]],
  ['Leading a team', 'I help sales and development agree on priorities.', [
    ['M0 80H45', styles.trace], ['M45 80Q45 48 75 48T105 80', styles.trace],
    [circle(75, 30, 17)], [circle(130, 29, 26), styles.trace], ['M130 55V80', styles.trace],
    ['M45 80H215', styles.trace], ['M215 80Q215 48 185 48T155 80', styles.trace],
    [circle(185, 30, 17)], ['M185 80V105Q185 123 165 123H95Q75 123 75 105V80', styles.trace],
    [circle(130, 123, 24), styles.node], ['M119 122l8 9 16-17'], ['M215 80H260', styles.trace],
  ]],
  ['Dnyaneshwar Garudkar', 'Still asking how things fit together.', [
    ['M0 80C53 79 80 49 90 22C97 4 43 144 59 129C227 23 44 2 32 60C22 96 156 79 189 38C199 6 122 35 118 98C113 146 192 61 180 76C143 186 103 157 179 103C225 75 184 93 205 98Q215 99 222 88Q223 98 230 94L260 80'],
    ['M244 108 22 129', styles.fine], ['M48 140 189 126', styles.fine],
  ]],
];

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
        {sketches.map(([title, caption, strokes], index) => (
          <li key={title} data-appear-group data-sketch-caption>
            <div className={styles.drawing}>
              <svg data-pen={index === 5 ? 'signature' : 'diagram'} viewBox="0 0 260 160" aria-hidden="true" focusable="false">
                {strokes.map(([d, style, control]) => (
                  <path key={d} d={d} className={style} data-chart={control} pathLength="1" />
                ))}
              </svg>
              {index === 2 && (
                <label className={styles.check}>
                  <input type="checkbox" defaultChecked aria-label="Show trend in the chart" />
                </label>
              )}
            </div>
            <h3 data-appear="heading" data-draft><span aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p data-appear="copy" data-draft>{caption}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
