interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textColor?: string;
  variant?: 'green' | 'white' | 'dark';
}

export function AiroboIcon({ size = 26 }: { size?: number; variant?: 'green' | 'white' | 'dark' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
      aria-label="AIROBOSKILLS Mark"
    >
      <path d="M18 2L29 13L18 24L7 13L18 2Z" stroke="#FF5511" strokeWidth="2.8" />
      <path d="M18 12L29 23L18 34L7 23L18 12Z" stroke="#FF5511" strokeWidth="2.8" strokeOpacity="0.55" />
      <rect x="15.5" y="15.5" width="5" height="5" fill="#FF5511" />
    </svg>
  );
}

export default function AiroboLogo({
  className = '',
  size = 'md',
  showText = true,
  textColor = 'var(--text-primary)',
}: LogoProps) {
  const iconSizes = { sm: 20, md: 24, lg: 30, xl: 38 };
  const titleSizes = { sm: '0.82rem', md: '0.94rem', lg: '1.15rem', xl: '1.45rem' };

  return (
    <div
      className={`airobo-logo-wrapper ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        textDecoration: 'none',
      }}
    >
      <AiroboIcon size={iconSizes[size]} />
      {showText && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: titleSizes[size],
            color: textColor,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          AIROBO<span style={{ color: '#FF5511' }}>SKILLS</span>
        </span>
      )}
    </div>
  );
}
