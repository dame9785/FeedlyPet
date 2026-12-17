
import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  placeholder?: string;
}

export default function Select({
  className = "",
  error = false,
  disabled,
  placeholder,
  children,
  ...props
}: SelectProps) {
  return (
    <div className="relative w-full">
      <select
        disabled={disabled}
        aria-invalid={error || undefined}
        className={`
          h-12 w-full appearance-none rounded-md border bg-surface
          px-4 pr-10 text-sm text-text-primary
          border-border
          transition-colors duration-200
          hover:border-primary/50
          focus:border-primary focus:ring-2 focus:ring-primary/20
          focus:outline-none
          disabled:cursor-not-allowed disabled:opacity-50
          ${error ? "border-danger focus:border-danger focus:ring-danger/20" : ""}
          ${className}
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {children}
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
        aria-hidden="true"
      />
    </div>
  );
}
