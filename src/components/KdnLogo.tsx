interface KdnLogoProps {
  className?: string;
  variant?: 'navy' | 'light';
}

export function KdnLogo({ className = 'w-11 h-11', variant = 'navy' }: KdnLogoProps) {
  const strokeColor = '#C5A45B';
  const frameColor = variant === 'navy' ? '#24364B' : '#FFFFFF';
  const sidePillar = variant === 'navy' ? '#24364B' : '#F1EDE3';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="8"
        stroke={frameColor}
        strokeWidth="2.2"
        strokeOpacity={variant === 'navy' ? '0.9' : '0.8'}
      />
      <path
        d="M15 31L32 16L49 31"
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20" y="31" width="6.5" height="16.5" rx="1" fill={sidePillar} />
      <rect x="28.75" y="24" width="6.5" height="23.5" rx="1" fill={strokeColor} />
      <rect x="37.5" y="34" width="6.5" height="13.5" rx="1" fill={sidePillar} />
      <path
        d="M14 48H50"
        stroke={frameColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
