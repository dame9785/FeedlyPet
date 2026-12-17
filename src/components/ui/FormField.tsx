import type { ReactNode } from 'react';
import Label from '@/components/ui/Label';

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  description?: string;
  required?: boolean;
  children: ReactNode;
  icon?: ReactNode;
}

export default function FormField({ label, htmlFor, error, description, required = false, children, icon }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        {icon && <span className="text-muted-foreground flex items-center">{icon}</span>}
        <Label htmlFor={htmlFor}>
          {label}
          {required && (
            <span className="text-danger ml-1" aria-hidden="true">
              *
            </span>
          )}
        </Label>
      </div>

      {children}

      {error && (
        <p className="text-danger text-sm" role="alert">
          {error}
        </p>
      )}

      {!error && description && <p className="text-text-muted text-sm">{description}</p>}
    </div>
  );
}
