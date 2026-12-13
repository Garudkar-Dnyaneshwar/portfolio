import { NotebookSketch } from '../NotebookSketch';
import styles from './delivery.module.css';

function Watch({ x, tilt, label, minutes, change }: {
  x: number; tilt: number; label: string; minutes: number; change?: { value: number; className: string };
}) {
  return (
    <g transform={`translate(${x} 92)`} textAnchor="middle">
      <g transform={`rotate(${tilt})`}>
        <path d="M-5-60v-14h10v14m-17-14v-10h24v10ZM34-52l9-12 12 9-9 12" fill="var(--shade)" />
        <path d="M-6-82v6m6-6v6m6-6v6" />
        <circle cx="3" cy="2" r="63" fill="var(--shade)" />
        <circle r="62" fill="var(--sheet)" />
        <circle r="55" />
        {Array.from({ length: 12 }, (_, i) => <path d="M0-50v7" key={i} transform={`rotate(${i * 30})`} />)}
        <g transform={`rotate(${minutes * 6})`}>
          <path d="M0 9v-54" className={change?.className} strokeWidth="3.5" />
        </g>
        <circle r="4" fill="var(--sheet)" />
      </g>
      <text y="33" className={change && styles.original}>{minutes}m</text>
      {change && <text y="33" className={styles.faster}>{change.value}m</text>}
      <text y="100">{label}</text>
    </g>
  );
}

export function DeliverySketch() {
  return (
    <NotebookSketch id="delivery" className={styles.timing}
      title="Where did the time go?"
      scenario="In this example, a customer waits 24 minutes for a reply. Change one step."
      prompt="18 minutes in the queue + 4 to draft + 2 to check."
      choices={[
        { value: 'draft', label: 'Draft with AI', result: <><strong>21 minutes.</strong> The draft takes a minute. The customer still waits 18 minutes in the queue.</> },
        { value: 'queue', label: 'Pick it up sooner', result: <><strong>12 minutes.</strong> The wait drops to six minutes. Drafting and review still take six more.</> },
      ]}>
      <path d="M22 156q51 6 121 2l-66 6m124-6q63 6 139-1l-82 7m132-6q76 5 128-2l-95 8" opacity=".3" strokeWidth="3" />
      <path d="M163 93h21m-10-11v22m181-12 19-1m-10-9 1 20" strokeWidth="3" />
      <Watch x={80} tilt={-7} label="queue" minutes={18} change={{ value: 6, className: styles.queueHand }} />
      <Watch x={270} tilt={4} label="draft" minutes={4} change={{ value: 1, className: styles.draftHand }} />
      <Watch x={460} tilt={-4} label="review" minutes={2} />
    </NotebookSketch>
  );
}
