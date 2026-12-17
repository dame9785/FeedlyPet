
import type { ReactNode } from "react";
import Label from "./Label";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  description?: string;
  required?: boolean;
  children: ReactNode;
}

export default function FormField({label, htmlFor, error, description, required = false, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>
        {label}
        {required && (
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </Label>

      {children}

      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      {!error && description && (
        <p className="text-sm text-text-muted">{description}</p>
      )}
    </div>
  );
}
