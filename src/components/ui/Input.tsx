
import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import type { ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      error = false,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <div className="relative w-full">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={error || undefined}
          className={`
            h-12 w-full rounded-md border bg-surface px-4
            text-sm text-text-primary
            placeholder:text-text-muted
            transition-colors duration-200
            border-border
            hover:border-primary/50
            focus:border-primary focus:ring-2 focus:ring-primary/20
            focus:outline-none
            disabled:cursor-not-allowed disabled:opacity-50
            ${error ? "border-danger focus:border-danger focus:ring-danger/20" : ""}
            ${leftIcon ? "pl-10" : ""}
            ${rightIcon ? "pr-10" : ""}
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted">
            {rightIcon}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
