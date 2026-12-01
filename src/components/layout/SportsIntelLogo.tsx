import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SportsIntelLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-white' : 'text-[#171C20]';
  const markPrimary = isLight ? '#FFFFFF' : '#172B3A';
  const markAccent = '#C66A43';

  const dimensions =
    size === 'lg'
      ? { icon: 'w-9 h-9', text: 'text-[22px] tracking-[0.14em]' }
      : size === 'sm'
      ? { icon: 'w-6 h-6', text: 'text-[13px] tracking-[0.16em]' }
      : { icon: 'w-7 h-7', text: 'text-[15px] tracking-[0.16em]' };

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions.icon}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="3"
          stroke={markPrimary}
          strokeWidth="1.75"
          strokeOpacity={isLight ? 0.32 : 0.22}
        />
        {/* Precision athletic telemetry / upward stride bars */}
        <path
          d="M9 24.5L14.5 11.5H18.4L12.9 24.5H9Z"
          fill={markPrimary}
        />
        <path
          d="M17.2 24.5L21.3 14.8H25.1L21 24.5H17.2Z"
          fill={markPrimary}
          fillOpacity="0.82"
        />
        <rect x="24.5" y="10.5" width="3.5" height="3.5" rx="0.5" fill={markAccent} />
      </svg>
      <span className={`font-display font-extrabold uppercase leading-none ${dimensions.text} ${textColor}`}>
        SPORTS <span className={isLight ? 'text-white/80 font-semibold' : 'text-[#172B3A] font-semibold'}>INTEL</span>
      </span>
    </span>
  );
};
