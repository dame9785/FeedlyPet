
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export default function Textarea({className = "", error = false, disabled, rows = 4, ...props}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      disabled={disabled}
      aria-invalid={error || undefined}
      className={`
        w-full min-h-24 rounded-md border bg-surface px-4 py-3
        text-sm text-text-primary
        placeholder:text-text-muted
        border-border
        transition-colors duration-200
        hover:border-primary/50
        focus:border-primary focus:ring-2 focus:ring-primary/20
        focus:outline-none
        disabled:cursor-not-allowed disabled:opacity-50
        resize-y
        ${error ? "border-danger focus:border-danger focus:ring-danger/20" : ""}
        ${className}
      `}
      {...props}
    />
  );
}
