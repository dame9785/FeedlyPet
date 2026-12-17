'use client';

//Components
import FormTitle from '@/components/ui/FormTitle';
import FormCard from '@/components/ui/FormCard';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';

//Lucide-icons
import { User, Mail, Lock } from 'lucide-react';

export default function RegisterUserForm() {
  return (
    <form className="w-full max-w-md">
      <FormTitle title="Create your account" description="Join FeedlyPet and keep track of your pet's feeding routine." />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Full name */}
          <FormField label="Full name" htmlFor="name" icon={<User size={18} />} required>
            <Input id="name" name="name" type="text" placeholder="Enter your full name" autoComplete="name" />
          </FormField>

          {/* Email */}
          <FormField label="Email" htmlFor="email" icon={<Mail size={18} />} required>
            <Input id="email" name="email" type="email" placeholder="Enter your email" autoComplete="email" />
          </FormField>

          {/* Password */}
          <FormField label="Password" htmlFor="password" icon={<Lock size={18} />} required>
            <Input id="password" name="password" type="password" placeholder="Enter your password" showPasswordToggle autoComplete="new-password" />
          </FormField>

          {/* Confirm password */}
          <FormField label="Confirm password" htmlFor="confirmPassword" icon={<Lock size={18} />} required>
            <Input id="confirmPassword" name="confirmPassword" type="password" showPasswordToggle placeholder="Confirm your password" autoComplete="new-password" />
          </FormField>
        </div>
      </FormCard>
    </form>
  );
}
