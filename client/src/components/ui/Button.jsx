import React from 'react';
import Spinner from './Spinner';

/**
 * @param {'primary'|'secondary'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconRight,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base disabled:opacity-40 disabled:pointer-events-none rounded-xl select-none';

  const variants = {
    primary:
      'gradient-primary text-white shadow-lg shadow-accent/25 hover:-translate-y-0.5 hover:shadow-glow active:translate-y-0',
    secondary:
      'bg-white/[0.045] border border-border hover:bg-hover hover:border-border-active text-text-primary hover:-translate-y-0.5 active:translate-y-0',
    ghost:
      'bg-transparent hover:bg-white/[0.055] text-text-secondary hover:text-text-primary hover:-translate-y-0.5',
    danger:
      'bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 h-8',
    md: 'text-sm px-5 py-2.5 h-10',
    lg: 'text-sm px-6 py-3 h-12',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Spinner size={size === 'sm' ? 12 : 14} />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      {children}
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
};

export default Button;
