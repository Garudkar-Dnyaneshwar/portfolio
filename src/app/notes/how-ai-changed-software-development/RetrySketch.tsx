import styles from './retry.module.css';

function Sheet({ number, duplicate = false }: { number: number; duplicate?: boolean }) {
  return (
    <g className={duplicate ? styles.duplicate : styles.original}>
      <path d="M393 107 390 26l70-2 15 14 2 69Z" fill="var(--sheet)" />
      <path d="m460 25 1 15 14-2M402 69l62-2m-61 12 61-2m-61 12 61-2m-45-18 .6 20m22-21 .6 20" />
      <text x="401" y="59">#{number}</text>
    </g>
  );
}

const requestPath = 'M140 102C210 102 184 49 262 49S310 101 378 101';
const replyPath = 'M365 125C320 125 310 153 266 153S206 125 149 125';

function Exchange({ fresh }: { fresh: boolean }) {
  return (
    <g className={fresh ? styles.fresh : styles.reuse}>
      <text x="266" y="32" textAnchor="middle">{fresh ? 'new ID' : 'same ID'}</text>
      <circle className={styles.packet} style={{ offsetPath: `path('${requestPath}')` }} r="7" fill="currentColor" />
      <g className={styles.reply}>
        <circle className={styles.packet} style={{ offsetPath: `path('${replyPath}')` }} r="7" fill="currentColor" />
        <text x="266" y="190" textAnchor="middle">{fresh ? '2 jobs' : '1 job'}</text>
      </g>
    </g>
  );
}

function ExportMachine() {
  return (
    <svg className={styles.drawing} aria-hidden="true" viewBox="0 0 540 202" fill="none"
      stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d={requestPath} strokeDasharray="5 7" />
      <path d={replyPath} strokeDasharray="4 7" />
      <path d="m164 119-12 6 10 9m188-42 12 8-13 7" />
      <g className={styles.initial}>
        <text x="266" y="32" textAnchor="middle">request</text>
        <g className={styles.lost}>
          <circle cx="266" cy="153" r="13" fill="var(--sheet)" stroke="none" />
          <path d="M258 145l17 17m-17 0 16-18" strokeWidth="4" />
          <text x="266" y="190" textAnchor="middle">reply lost</text>
        </g>
      </g>
      <Exchange fresh />
      <Exchange fresh={false} />
      {/* Little workstation */}
      <path className={styles.hatch} d="M10 171q69-7 157 0l-132 6 94 1m210-5 179-5-146 11 116-1" />
      <path d="m36 33 101-3 14 9-1 103-14 9-103-3Z" fill="var(--shade)" />
      <path d="M30 42q0-9 7-9l93-2q8 0 8 8l-2 103q0 7-7 7l-91-1q-8 0-8-7Z" fill="var(--sheet)" />
      <path d="M44 53q1-6 8-6l63-1q9 0 9 8l-1 49q0 8-8 9l-63-1q-10 0-9-10Z" fill="var(--shade)" />
      <circle cx="84" cy="79" r="22" fill="var(--sheet)" />
      <path d="m84 64-.5 16 11 6M81 52h7m-29 4-6 6m54-6 6 6" strokeWidth="3" />
      <path d="M87 129h35m-77-4h8v7h-8ZM30 151l105 1 21 15-144 2Z" fill="var(--sheet)" />
      <path d="M12 169v5l144-2v-5m-120-9 94-.5m-99 5 106-1" strokeDasharray="5 4" />
      {/* Cutaway of the export queue */}
      <Sheet number={42} />
      <Sheet number={43} duplicate />
      <path d="M360 103l19-16 120-2 20 16 1 54-12 11H373l-14-12Z" fill="var(--shade)" />
      <path d="M359 104q1-4 8-4l144-2q8 0 8 6l1 51-161 1Z" fill="var(--sheet)" />
      <path d="m381 114 79-1 1 25-80 1Z" fill="var(--shade)" />
      <path d="m391 122 59-1m-59 10 39-1" strokeDasharray="3 5" />
      <g className={styles.wheel}>
        <circle cx="490" cy="126" r="15" fill="var(--shade)" />
        <circle cx="490" cy="126" r="5" fill="var(--sheet)" />
        <path d="M490 111v10m0 10v10m-15-15h10m10 0h10" />
      </g>
      <path d="m357 70-10-6m23-5-6-11m146 12 5-11m-1 21 11-5" />
    </svg>
  );
}

export function RetrySketch() {
  return (
    <form className={styles.sketch} id="retry" aria-labelledby="retry-title">
      <h2 id="retry-title">What should Retry do?</h2>
      <p id="timeout">Your CSV export started, but the reply never reached your browser.</p>
      <ExportMachine />
      <div role="radiogroup" aria-labelledby="retry-title" aria-describedby="timeout" className={styles.choices}>
        <label><input type="radio" name="retry" value="new" />Send a new ID</label>
        <label><input type="radio" name="retry" value="same" />Reuse the ID</label>
      </div>
      <div className={styles.result} role="status" aria-atomic="true">
        <p className={styles.prompt}>Try both choices and watch the paper.</p>
        <p className={styles.two}><strong>Two exports.</strong> Job #42 is still running. The new ID starts job #43 for the same file.</p>
        <p className={styles.one}><strong>One export.</strong> The server recognizes the request ID and returns the status of job #42.</p>
      </div>
      <button type="reset" className={styles.reset}>Reset sketch</button>
    </form>
  );
}
