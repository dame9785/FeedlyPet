'use client';

//Tanstack-form && next-navigations
import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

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

//Sonner toast
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import { useAuthRedirect } from '@/hooks/useAuthRedirect';

export default function LoginForm() {
  const router = useRouter();

  const { isRedirecting } = useAuthRedirect({
    mode: 'guest',
  });

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onSubmit: loginSchema,
      onBlur: loginSchema,
    },

    onSubmit: async ({ value }) => {
      const { error } = await authClient.signIn.email({
        email: value.email,
        password: value.password,
      });

      if (error) {
        toast.error('Login failed', {
          description: 'Invalid email or password. Please try again!',
        });

        return;
      }

      router.push('/');
    },
  });

  //Checking is user is authenticationed
  if (isRedirecting) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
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
              <FormField label="Password" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<Lock size={18} />} description="Use at least 8 characters." required>
                <Input id={field.name} name={field.name} type="password" placeholder="Enter your password" autoComplete="new-password" showPasswordToggle value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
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
                  {isSubmitting ? 'Sign in...' : 'Login'}
                </Button>
              )}
            </form.Subscribe>

            <Button type="button" variant="secondary" size="m" className="w-full" onClick={() => router.push('/register')}>
              Dont have any account? Register
            </Button>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
