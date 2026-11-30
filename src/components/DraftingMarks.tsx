import styles from './DraftingMarks.module.css';

const pointerShape = 'M3 2v17l5-5 4 7 3-2-4-6 7-1L3 2Z';
const pixelPointer = 'M3 2h2v2h2v2h2v2h2v2h2v2h2v2h3v2h-6v2h1v2h1v2h-3v-2h-1v-2H9v-2H7v2H5v2H3Z';

const pointer = (
  <svg className={styles.pointer} viewBox="0 0 22 24" width="22" height="24" focusable="false">
    <path className={styles.pointerBody} d={pointerShape} fill="currentColor" stroke="var(--background)" strokeWidth="1.35" strokeLinejoin="round" />
    <g className={styles.ribbonTrail}>
      <circle cx="17.6" cy="17.1" r="1.24" fill="#ff55a3" />
      <circle cx="20.1" cy="20.3" r=".84" fill="#9b71cc" />
      <circle cx="17.2" cy="22" r=".63" fill="#ffc635" />
    </g>
    <path className={styles.pointerShine} d="M5 14V5.5L13.1 11" fill="none" stroke="#fff" strokeWidth=".95" strokeLinecap="round" strokeLinejoin="round" />
    <g className={styles.pixelPointer} shapeRendering="crispEdges">
      <path d={pixelPointer} transform="translate(-1.1 .2)" fill="#f00" stroke="#f00" strokeWidth="1.5" />
      <path d={pixelPointer} transform="translate(1 .55)" fill="#0ff" stroke="#0ff" strokeWidth="1.5" />
      <path d={pixelPointer} fill="#fff" stroke="#000" strokeWidth="1.5" />
      <path d="M1 10.2h4.8m6 3h5.6" fill="none" stroke="#0ff" strokeWidth=".9" />
      <path d="M2 11.4h3m12.2 2.8h2" fill="none" stroke="#f00" strokeWidth=".9" />
    </g>
  </svg>
);

export function DraftingMarks() {
  return (
    <>
      <svg className={styles.pointerPaint} width="0" height="0" focusable="false" aria-hidden="true">
        <defs>
          <linearGradient id="draft-ribbon" x2="1" y2="1">
            <stop stopColor="#ffd03f" />
            <stop offset=".46" stopColor="#ff55a3" />
            <stop offset="1" stopColor="#956ccc" />
          </linearGradient>
          <linearGradient id="draft-gloss" x2=".8" y2="1">
            <stop stopColor="var(--draft-gloss-highlight)" />
            <stop offset=".43" stopColor="var(--draft-gloss-color)" />
            <stop offset="1" stopColor="var(--draft-gloss-shade)" />
          </linearGradient>
        </defs>
      </svg>
      <div data-draft-source hidden aria-hidden="true">
        <span className={styles.marks} data-draft-marks data-draft-launch>
          <span className={styles.plane}>
            <span className={styles.selection}>
              <span className={styles.frame}>
                <span /><span /><span /><span />
              </span>
              <span className={styles.cursor} data-draft-cursor>{pointer}</span>
            </span>
            <span className={styles.guide} />
          </span>
        </span>
      </div>
    </>
  );
}
