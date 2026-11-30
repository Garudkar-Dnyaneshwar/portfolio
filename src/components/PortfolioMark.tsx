export function PortfolioMark({
  size = 38,
  ink = 'var(--text)',
  accent = 'var(--accent)',
}: {
  size?: number;
  ink?: string;
  accent?: string;
}) {
  const letteringWidth = size * .94;
  return (
    <span aria-hidden="true" style={{
      position: 'relative',
      display: 'flex',
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <svg data-draft-origin width={letteringWidth} height={letteringWidth * 530 / 966} viewBox="0 0 966 530" fill={ink} focusable="false">
        <path d="
          M0 0 H224 C357 0 466 109 466 262 C466 406 359 523 224 523
          V456 C327 456 404 370 404 262 C404 146 322 59 224 59
          H62 V335 H0 Z
        " />
        <path d="
          M714 1 V56
          C604 56 516 146 516 263 C516 380 603 463 721 463
          C816 463 893 396 899 297 H708 V237 H966 V273
          C966 418 861 529 721 529 C574 529 452 413 452 263
          C452 114 570 1 714 1 Z
        " />
        <circle data-draft-join cx="459" cy="262.5" r="1" fill="none" />
        <path data-mark-accent="rounded" fill={accent} d="
          M0 334 C0 438 102 523 224 523 H225 V456 H224
          C145 456 62 403 62 334 Z
        " />
        <path data-mark-accent="square" fill={accent} d="M713 1 H966 V190 H909 V56 H713 Z" />
      </svg>
    </span>
  );
}
