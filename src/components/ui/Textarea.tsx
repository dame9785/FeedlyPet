import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export default function Textarea({ className = '', error = false, disabled, rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      disabled={disabled}
      aria-invalid={error || undefined}
      className={`bg-surface text-text-primary placeholder:text-text-muted border-border hover:border-primary/50 focus:border-primary focus:ring-primary/20 min-h-24 w-full resize-y rounded-md border px-4 py-3 text-sm transition-colors duration-200 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-danger focus:border-danger focus:ring-danger/20' : ''} ${className} `}
      {...props}
    />
  );
}
