import { NotebookSketch } from '../NotebookSketch';
import styles from './autosave.module.css';

function Hills() {
  return (
    <g>
      <path d="M1 3 121 0l2 85-122 3Z" fill="var(--sheet)" />
      <path d="M9 12 112 9l2 59-104 3Z" fill="var(--shade)" />
      <circle cx="87" cy="27" r="9" fill="var(--sheet)" />
      <path d="M10 54q14-7 31-30 10 6 33 26l21-12 18 13 1 17-104 3Z" fill="var(--sheet)" />
      <path d="m30 38 10-2 5 4 5-8m-23 26q17-14 42-7 17 4 30 1M68 51Q45 62 50 70m18-19q-20 15 7 18" />
      <path d="m18 63 5-6m58 4 6-5m1 7 5-6m3 6 5-6" opacity=".45" />
    </g>
  );
}

export function AutosaveSketch() {
  return (
    <NotebookSketch id="autosave" className={styles.draft}
      title="Which title survives?"
      scenario="While a photo uploads, you rename “Hills” to “Sunday ride”. The new title saves first."
      prompt="Finish the upload. Keep an eye on the title."
      choices={[
        { value: 'replace', label: 'Save old draft', result: <><strong>Back to “Hills”.</strong> Saving the whole draft from the start of the upload overwrites the edit.</> },
        { value: 'attach', label: 'Attach photo', result: <><strong>“Sunday ride” stays.</strong> Adding just the photo to the current draft keeps both changes.</> },
      ]}>
      <path d="m14 167 151-5-96 10m249 19 191-2-111 7" opacity=".3" strokeWidth="3" />
      <g transform="translate(27 34) rotate(-7 60 45)">
        <Hills />
        <path d="m33 77 45-2" />
      </g>
      <text x="86" y="153" textAnchor="middle">upload</text>
      <path d="M163 82q82-64 161 1" strokeDasharray="5 7" />
      <path d="m315 65 11 18-19-3" />
      <g transform="rotate(2 409 102)">
        <path d="m328 23 169-2 2 156-170 2Z" fill="var(--shade)" />
        <path d="m322 15 169-1 2 155-170 2Z" fill="var(--sheet)" />
        <path d="M337 24q-7-22 7-16l2 15m17 1q-7-21 7-16l2 15m17 0q-7-21 7-16l2 15m17 1q-7-22 7-16l2 15m17 1q-7-21 7-16l2 15m17 1q-7-21 7-16l2 15" />
        <path d="M338 69h138m-137 11h136m-136 17h136m-136 17h136m-136 17h136m-136 17h136" opacity=".18" />
        <g textAnchor="middle">
          <text className={styles.current} x="408" y="59">Sunday ride</text>
          <text className={styles.old} x="408" y="59">Hills</text>
        </g>
        <path d="m359 85 95-2 2 68-98 2Z" strokeDasharray="4 6" opacity=".6" />
        <g className={styles.print}><g transform="translate(353 78) scale(.86)"><Hills /></g></g>
      </g>
      <g transform="translate(207 148) rotate(-32)">
        <path d="m0 0 20-8h89q8 7 0 16H20Z" fill="var(--sheet)" />
        <path d="m20-8 4 8-4 8m4-8h68m0-8v16m7-16v16M0 0l8-3v6Z" fill="currentColor" />
      </g>
    </NotebookSketch>
  );
}
