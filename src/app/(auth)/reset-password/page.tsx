import { Suspense } from 'react';
import ResetPasswordForm from '@/components/forms/auth/ResetPasswordForm';

export default function ResetPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <Suspense
        fallback={
          <div className="flex min-h-75 items-center justify-center">
            <p className="text-text-secondary">Loading reset password...</p>
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
