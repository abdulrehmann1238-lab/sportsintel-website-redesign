import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost-light' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  withArrow?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[#172B3A] text-white hover:bg-[#1F394D] border border-[#172B3A]',
  secondary:
    'bg-white text-[#171C20] hover:bg-[#F1ECE4] border border-[#D9D0C3]',
  'ghost-light':
    'bg-transparent text-white hover:bg-white/12 border border-white/40 hover:border-white/75',
  accent:
    'bg-[#C66A43] text-white hover:bg-[#B35A35] border border-[#C66A43]',
  outline:
    'bg-transparent text-[#172B3A] hover:bg-[#172B3A] hover:text-white border border-[#172B3A]/30 hover:border-[#172B3A]',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.12em]',
  md: 'px-6 py-3 text-xs tracking-[0.14em]',
  lg: 'px-7 py-3.5 text-xs sm:text-[13px] tracking-[0.14em]',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const base = `group inline-flex items-center justify-center gap-2.5 font-display font-semibold uppercase rounded-[3px] transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={base}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={base}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {content}
    </button>
  );
};
