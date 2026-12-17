import type { ReactNode } from 'react';

interface FormCardProps {
  children: ReactNode;
}

export default function FormCard({ children }: FormCardProps) {
  return <div className="border-border bg-surface w-full rounded-2xl border p-6 shadow-xl sm:p-8">{children}</div>;
}
