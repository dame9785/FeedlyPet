'use client';

//Tanstack-form && next-navigations
import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';

//Components
import FormTitle from '@/components/ui/FormTitle';
import FormCard from '@/components/ui/FormCard';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';

//Validation schemas
import { loginSchema } from '@/validators/auth/login.schemas';

//Lucide-react icons
import { Mail, Lock } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

import Button from '@/components/ui/Button';

import GoogleIcon from '@/components/icons/GoogleIcon';

import Link from 'next/link';
import HandleAuthError from '@/utils/handleAuthError';

export default function LoginForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    validators: {
      onSubmit: loginSchema,
      onBlur: loginSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.signIn.email({
          email: value.email,
          password: value.password,
          rememberMe: value.rememberMe,
        });

        if (error) {
          HandleAuthError('Login failed', 'Invalid email or password. Please try again!');
          return;
        }

        router.push('/dashboard');
      } catch (error: unknown) {
        console.error('Unexpected password reset error:', error);

        HandleAuthError('Something went wrong', 'Please check your connection and try again.');
        return;
      }
    },
  });

  //Google sign in
  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/dashboard',
      });
    } catch (error: unknown) {
      console.error('Google login error:', error);

      HandleAuthError('Google login failed', 'Something went wrong. Please try again.');
    }
  };

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FormTitle title="Welcome back!" description="Sign in to FeedlyPet and keep track of your pet's feeding routine." />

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

          {/* Password */}
          <form.Field name="password">
            {(field) => (
              <FormField label="Password" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Lock size={18} />} required>
                <Input id={field.name} name={field.name} type="password" placeholder="Enter your password" autoComplete="current-password" showPasswordToggle value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          <form.Field name="rememberMe">
            {(field) => (
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={field.state.value} onChange={(event) => field.handleChange(event.target.checked)} />

                <span>Kom ihåg mig</span>
              </label>
            )}
          </form.Field>

          <Button type="button" variant="secondary" size="m" className="w-full" onClick={handleGoogleLogin}>
            <span className="flex items-center justify-center gap-3">
              <GoogleIcon />
              Continue with Google
            </span>
          </Button>

          {/* Form actions */}
          <div className="mt-3 flex flex-col gap-3">
            <form.Subscribe
              selector={(state) => ({
                isSubmitting: state.isSubmitting,
              })}
            >
              {({ isSubmitting }) => (
                <Button type="submit" variant="primary" size="m" className="w-full" disabled={isSubmitting} loading={isSubmitting}>
                  {isSubmitting ? 'Sign in...' : 'Login'}
                </Button>
              )}
            </form.Subscribe>

            <Button type="button" variant="secondary" size="m" className="w-full" onClick={() => router.push('/register')}>
              Dont have an account? Create one
            </Button>
          </div>

          <div className="flex justify-center">
            <Link href="/forgot-password" className="hover:border-link-hover hover:text-link-hover border-b border-solid duration-200">
              Forgot your password?
            </Link>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
