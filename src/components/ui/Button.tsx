import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

// ==========================================
// PUBLIC – BUTTON COMPONENT
// ==========================================

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  text?: string;
  children?: ReactNode;
  size?: 's' | 'm' | 'l';
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
};

// ==========================================
// BUTTON SIZES
// ==========================================

const sizes = {
  s: 'px-3 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm',
  m: 'px-4 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base',
  l: 'px-5 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base lg:px-8 lg:py-4 lg:text-lg',
};

// ==========================================
// BUTTON STYLES
// ==========================================

const baseStyles =
  'inline-flex w-auto cursor-pointer items-center justify-center gap-2 rounded-xl text-center font-semibold tracking-wide transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98]';

const variants = {
  primary: 'bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 hover:brightness-110',
  secondary: 'border border-primary/30 bg-surface-elevated text-text-primary shadow-sm hover:border-primary/60 hover:bg-primary/10 hover:-translate-y-0.5 hover:shadow-md',
  outline: 'border border-primary/40 bg-transparent text-foreground hover:-translate-y-0.5 hover:border-primary hover:bg-primary/5 hover:shadow-sm',
};

// ==========================================
// COMPONENT
// ==========================================

export default function Button({ text, children, size = 'm', variant = 'primary', type = 'button', disabled = false, loading = false, className = '', ...props }: Props) {
  return (
    <button type={type} disabled={disabled || loading} className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {loading && <Loader2 size={18} className="animate-spin" />}
      {children ?? text}
    </button>
  );
}
