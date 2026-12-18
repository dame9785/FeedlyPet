'use client';

//Tanstack form && Next routing
import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';

//Components
import FormCard from '@/components/ui/FormCard';
import FormField from '@/components/ui/FormField';
import FormTitle from '@/components/ui/FormTitle';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

//Lucide-react icons
import { Mail } from 'lucide-react';

//Validation schemas
import { forgotPasswordSchema } from '@/validators/auth/forgotPassword.schemas';

//Better auth
import { authClient } from '@/lib/auth-client';

//Utils
import HandleAuthError from '@/utils/handleAuthError';
import HandleAuthSuccess from '@/utils/handleAuthSuccess';

export default function ForgotPasswordForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      email: '',
    },
    validators: {
      onSubmit: forgotPasswordSchema,
      onBlur: forgotPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.requestPasswordReset({
          email: value.email.trim(),
          redirectTo: '/reset-password',
        });

        if (error) {
          console.error('Password reset error:', error);

          HandleAuthError('Unable to send reset link', 'Please try again later.');
          return;
        }

        HandleAuthSuccess('Password reset requested', 'If an account exists with this email address, you will receive a password reset link shortly.');
        form.reset();
      } catch (error: unknown) {
        console.error('Unexpected password reset error:', error);

        HandleAuthError('Something went wrong', 'Please check your connection and try again.');
        return;
      }
    },
  });

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FormTitle title="Forgot your password?" description="Enter your email address and we'll send you a link to reset your password." />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Email */}
          <form.Field name="email">
            {(field) => (
              <FormField label="Email" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Mail size={18} />} required>
                <Input id={field.name} name={field.name} type="email" placeholder="Enter your email" autoComplete="email" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>
          <div className="mt-3 flex flex-col gap-3">
            <form.Subscribe
              selector={(state) => ({
                isSubmitting: state.isSubmitting,
              })}
            >
              {({ isSubmitting }) => (
                <Button type="submit" variant="primary" size="m" className="w-full" disabled={isSubmitting} loading={isSubmitting}>
                  {isSubmitting ? 'Sending link...' : 'Send reset link'}
                </Button>
              )}
            </form.Subscribe>

            <Button type="button" variant="secondary" size="m" className="w-full" onClick={() => router.push('/login')}>
              Go back to login
            </Button>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
