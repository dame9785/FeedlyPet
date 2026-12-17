import { Check, X } from 'lucide-react';

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const requirements = [
    {
      label: 'At least 8 characters',
      met: password.length >= 8,
    },
    {
      label: 'One uppercase letter',
      met: /[A-Z]/.test(password),
    },
    {
      label: 'One number',
      met: /[0-9]/.test(password),
    },
    {
      label: 'One special character',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const score = requirements.filter((item) => item.met).length;

  const strength = [
    { label: 'Weak', color: 'bg-danger' },
    { label: 'Weak', color: 'bg-danger' },
    { label: 'Fair', color: 'bg-warning' },
    { label: 'Good', color: 'bg-warning' },
    { label: 'Strong', color: 'bg-success' },
  ][score];

  return (
    <div className="flex flex-col gap-3">
      {/* Strength indicator */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs">
          <span className="text-text-muted">Password strength</span>
          <span className={`font-semibold ${score === 4 ? 'text-success' : score >= 2 ? 'text-warning' : 'text-danger'}`}>{strength.label}</span>
        </div>

        <div className="flex gap-1">
          {[1, 2, 3, 4].map((level) => (
            <div key={level} className={`h-1.5 flex-1 rounded-full ${score >= level ? strength.color : 'bg-surface-elevated'}`} />
          ))}
        </div>
      </div>

      {/* Password requirements */}
      <div className="grid grid-cols-2 gap-2">
        {requirements.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 text-xs">
            {item.met ? <Check size={14} className="text-success shrink-0" /> : <X size={14} className="text-text-muted shrink-0" />}

            <span className={item.met ? 'text-success' : 'text-text-muted'}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
