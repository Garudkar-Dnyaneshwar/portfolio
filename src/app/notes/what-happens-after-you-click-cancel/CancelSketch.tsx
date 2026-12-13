import { NotebookSketch } from '../NotebookSketch';
import styles from './cancel.module.css';

export function CancelSketch() {
  return (
    <NotebookSketch id="cancel" className={styles.belt}
      title="Can I still stop the file?"
      scenario="The last batch is ready. When does the worker get your cancellation?"
      prompt="Try both timings. Watch the gate."
      choices={[
        { value: 'before', label: 'Before release', result: <><strong>Cancelled.</strong> The worker deletes the temporary file before anyone can download it.</> },
        { value: 'after', label: 'After release', result: <><strong>Completed.</strong> The file was already available. You can still download it.</> },
      ]}>
      <path opacity=".3" strokeWidth="3" d="m17 162 185-3-136 8 97-2m193-3 155-3-82 7" />
      <path d="m69 139-3 19h21l1-19m345-1 1 18 21 1-3-19" fill="var(--shade)" />
      <path d="M53 110q-29 2-30 18t26 17l425-1q28 0 27-19-1-17-25-17Z" fill="var(--shade)" />
      {[51, 99, 147, 195, 243, 291, 339, 387, 435, 478].map(x => (
        <g key={x} transform={`translate(${x} 127)`}>
          <circle r="12" fill="var(--sheet)" />
          <path className={styles.spokes} d="m-8-4 16 8m-11 4 7-16" opacity=".6" />
        </g>
      ))}
      <path d="M111 66q48-21 103-3m-10-12 12 12-16 5m125-4q41-18 84-2m-13-13 15 13-18 6" strokeDasharray="6 7" />
      <g className={styles.file}>
        <path d="m46 26 52-3 17 17-1 69-65 1Z" fill="var(--sheet)" />
        <path d="m98 24 1 17 15-1M57 53l44-2m-43 13 46-2m-47 14 46-2m-45 14 24-1" />
        <path d="m37 39-15-7m12 23-24 1m26 14-12 5" opacity=".7" />
      </g>
      <path d="M259 109l-2-88q0-7 7-7l21-1q7 0 7 9l-1 86Z" fill="var(--shade)" />
      <g className={styles.gate}>
        <path d="M274 99l-77 1-2-18 80-3Z" fill="var(--sheet)" />
        <path d="m204 96 8-10m8 10 8-11m8 10 8-10m8 9 7-10" stroke="var(--pencil)" strokeWidth="6" />
      </g>
      <circle cx="274" cy="89" r="10" fill="var(--sheet)" />
      <circle cx="274" cy="89" r="3" />
      <g className={styles.stop} stroke="var(--pencil)" strokeWidth="5">
        <path d="m173 27 28 30m-29 1 30-32" />
      </g>
      <g className={styles.done}>
        <circle cx="473" cy="64" r="23" fill="var(--sheet)" />
        <path d="m461 64 9 9 17-21" strokeWidth="4" />
      </g>
      <g textAnchor="middle"><text x="79" y="194">private</text><text x="273" y="194">release</text><text x="451" y="194">download</text></g>
    </NotebookSketch>
  );
}
