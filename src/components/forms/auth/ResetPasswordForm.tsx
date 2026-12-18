'use client';

//Tanstack form && Next routing
import { useForm } from '@tanstack/react-form';
import { useSearchParams, useRouter } from 'next/navigation';

//Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import PasswordStrength from '@/components/ui/PasswordStrength';
import Button from '@/components/ui/Button';

//Validation schemas
import { resetPasswordSchema } from '@/validators/auth/resetPassword.schemas';

//Lucied icons
import { Check, Lock, X } from 'lucide-react';

//Utils
import HandleAuthError from '@/utils/handleAuthError';
import HandleAuthSuccess from '@/utils/handleAuthSuccess';

//Auth
import { authClient } from '@/lib/auth-client';

export default function ResetPasswordForm() {
  const router = useRouter();

  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const form = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    validators: {
      onSubmit: resetPasswordSchema,
      onBlur: resetPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        if (!token) {
          HandleAuthError('Invalid reset link', 'Your password reset link is missing or invalid');
          return;
        }

        const { error } = await authClient.resetPassword({
          newPassword: value.password,
          token,
        });

        if (error) {
          HandleAuthError('Reset password failed', error.message || 'Please request a new reset link');
          return;
        }

        HandleAuthSuccess('Password has been reseted', 'You can now sign in with your new password.');
        router.push('/login');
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
          {/* Password */}
          <form.Field name="password">
            {(field) => (
              <FormField label="Password" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Lock size={18} />} description="Use at least 8 characters." required>
                <Input id={field.name} name={field.name} type="password" placeholder="Enter your password" autoComplete="new-password" showPasswordToggle value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
                <PasswordStrength password={field.state.value} />
              </FormField>
            )}
          </form.Field>

          <form.Field name="confirmPassword">
            {(field) => (
              <form.Subscribe
                selector={(state) => ({
                  password: state.values.password,
                })}
              >
                {({ password }) => {
                  const hasValue = field.state.value.length > 0;
                  const passwordsMatch = password === field.state.value;

                  return (
                    <FormField label="Confirm password" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Lock size={18} />} required>
                      <Input id={field.name} name={field.name} type="password" placeholder="Confirm your password" autoComplete="new-password" showPasswordToggle value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />

                      {hasValue && (
                        <div className="flex items-center gap-2 text-xs">
                          {passwordsMatch ? (
                            <>
                              <Check size={14} className="text-success" />
                              <span className="text-success">Passwords match</span>
                            </>
                          ) : (
                            <>
                              <X size={14} className="text-danger" />
                              <span className="text-danger">Passwords do not match</span>
                            </>
                          )}
                        </div>
                      )}
                    </FormField>
                  );
                }}
              </form.Subscribe>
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
                  {isSubmitting ? 'Reseting password...' : 'Reset password'}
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
