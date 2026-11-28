import styles from './DraftingMarks.module.css';

const pointer = (
  <svg viewBox="0 0 22 24" width="22" height="24" focusable="false">
    <path d="M3 2v17l5-5 4 7 3-2-4-6 7-1L3 2Z" fill="currentColor" stroke="var(--background)" strokeWidth="1.35" strokeLinejoin="round" />
  </svg>
);

export function DraftingMarks() {
  return (
    <div data-draft-source hidden aria-hidden="true">
      <span className={styles.marks} data-draft-marks>
        <span className={styles.plane}>
          <span className={styles.selection}>
            <span className={styles.frame}>
              <span /><span /><span /><span />
            </span>
            <span className={styles.cursor}>{pointer}</span>
          </span>
          <span className={styles.guide} />
          <span className={styles.alignCursor}>{pointer}</span>
        </span>
      </span>
    </div>
  );
}
