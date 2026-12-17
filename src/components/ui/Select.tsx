import { ChevronDown } from 'lucide-react';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  placeholder?: string;
}

export default function Select({ className = '', error = false, disabled, placeholder, children, ...props }: SelectProps) {
  return (
    <div className="relative w-full">
      <select
        disabled={disabled}
        aria-invalid={error || undefined}
        className={`bg-surface text-text-primary border-border hover:border-primary/50 focus:border-primary focus:ring-primary/20 h-12 w-full appearance-none rounded-md border px-4 pr-10 text-sm transition-colors duration-200 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-danger focus:border-danger focus:ring-danger/20' : ''} ${className} `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {children}
      </select>

      <ChevronDown size={18} className="text-text-muted pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" aria-hidden="true" />
    </div>
  );
}
