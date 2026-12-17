'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import type { ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  showPasswordToggle?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ className = '', error = false, type = 'text', showPasswordToggle = false, leftIcon, rightIcon, disabled, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  return (
    <div className="relative w-full">
      {leftIcon && <span className="text-text-muted pointer-events-none absolute inset-y-0 left-3 flex items-center">{leftIcon}</span>}

      <input
        type={inputType}
        ref={ref}
        disabled={disabled}
        aria-invalid={error || undefined}
        className={`bg-surface text-text-primary placeholder:text-text-muted border-border hover:border-primary/50 focus:border-primary focus:ring-primary/20 h-12 w-full rounded-md border px-4 text-sm transition-colors duration-200 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-danger focus:border-danger focus:ring-danger/20' : ''} ${leftIcon ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''} ${className} `}
        {...props}
      />

      {rightIcon && <span className="text-text-muted pointer-events-none absolute inset-y-0 right-3 flex items-center">{rightIcon}</span>}

      {showPasswordToggle && isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          aria-pressed={showPassword}
          className="text-foreground/60 hover:text-primary absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer transition-colors"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
