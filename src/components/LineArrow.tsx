const angles = {
  'up-right': 0,
  'down-right': 90,
  'up-left': -90,
  down: 135,
} as const;

export function LineArrow({ direction = 'up-right' }: { direction?: keyof typeof angles }) {
  return (
    <svg aria-hidden="true" focusable="false" data-line-arrow
      viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18 18 6M8 6h10v10" transform={`rotate(${angles[direction]} 12 12)`} />
    </svg>
  );
}
