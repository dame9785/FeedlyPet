'use client';

import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';

import { UserRound, Mail, Lock, Check, X } from 'lucide-react';
import { toast } from 'sonner';

import FormCard from '@/components/ui/FormCard';
import FormField from '@/components/ui/FormField';
import FormTitle from '@/components/ui/FormTitle';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import PasswordStrength from '@/components/ui/PasswordStrength';

import { authClient } from '@/lib/auth-client';
import { registerSchema } from '@/validators/auth/register.schema';

import { useAuthRedirect } from '@/hooks/useAuthRedirect';
import HandleAuthError from '@/utils/handleAuthError';
import HandleAuthSuccess from '@/utils/handleAuthSuccess';

export default function RegisterUserForm() {
  const router = useRouter();

  const { isRedirecting } = useAuthRedirect({
    mode: 'guest',
  });

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },

    validators: {
      onSubmit: registerSchema,
      onBlur: registerSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.signUp.email({
          name: value.name,
          email: value.email,
          password: value.password,
        });

        // Handle registration errors
        if (error) {
          const message = error.message?.toLowerCase() ?? '';
          const isEmailTaken = message.includes('already') || message.includes('exists');

          HandleAuthError(isEmailTaken ? 'Email already registered' : 'Registration failed', isEmailTaken ? 'An account with this email address already exists.' : error.message || 'Something went wrong. Please try again.');

          console.error('Registration failed:', error);
          return;
        }

        // Registration successful
        HandleAuthSuccess('Account created successfully!', 'Welcome to FeedlyPet! Your account is ready.');

        router.push('/');
      } catch (error: unknown) {
        console.error('Unexpected password reset error:', error);

        HandleAuthError('Something went wrong', 'Please check your connection and try again.');
        return;
      }
    },
  });

  //Checking is user is authenticationed
  if (isRedirecting) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <p className="text-text-secondary">Checking authentication...</p>
      </div>
    );
  }

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FormTitle title="Create your account" description="Join FeedlyPet and keep track of your pet's feeding routine." />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Full name */}
          <form.Field name="name">
            {(field) => (
              <FormField label="Full name" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<UserRound size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter your full name" autoComplete="name" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Email */}
          <form.Field name="email">
            {(field) => (
              <FormField label="Email" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Mail size={18} />} required>
                <Input id={field.name} name={field.name} type="email" placeholder="Enter your email" autoComplete="email" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Password */}

          <form.Field name="password">
            {(field) => (
              <FormField label="Password" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Lock size={18} />} description="Use at least 8 characters." required>
                <Input id={field.name} name={field.name} type="password" placeholder="Enter your password" autoComplete="new-password" showPasswordToggle value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />

                <PasswordStrength password={field.state.value} />
              </FormField>
            )}
          </form.Field>

          {/* Confirm password */}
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

          {/* Form actions */}
          <div className="mt-3 flex flex-col gap-3">
            <form.Subscribe
              selector={(state) => ({
                isSubmitting: state.isSubmitting,
              })}
            >
              {({ isSubmitting }) => (
                <Button type="submit" variant="primary" size="m" className="w-full" disabled={isSubmitting} loading={isSubmitting}>
                  {isSubmitting ? 'Creating account...' : 'Create account'}
                </Button>
              )}
            </form.Subscribe>

            <Button type="button" variant="secondary" size="m" className="w-full" onClick={() => router.push('/login')}>
              Already have an account? Sign in
            </Button>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
