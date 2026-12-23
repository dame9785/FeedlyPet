'use client';

//Tanstak react-form
import { useForm } from '@tanstack/react-form';

//Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import SpeciesSelector from '@/components/forms/pets/SpeciesSelector';
import SexSelector from '@/components/forms/pets/SexSelector';

//Lucide-react icons
import { User2 } from 'lucide-react';

//Validation schemas
import { newPetSchema, type NewPetFormValues } from '@/validators/pets/newPet.schemas';

//Utils
import handleFormError from '@/utils/handleFormError';
import Button from '@/components/ui/Button';

export default function PetForm() {
  const defaultValues: NewPetFormValues = {
    name: '',
    species: 'DOG',
    sex: 'UNKNOWN',
    birthDay: '',
    birthDateIsEstimated: false,
    weightKg: undefined,
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: newPetSchema,
      onBlur: newPetSchema,
    },
    onSubmit: async ({ value }) => {
      try {
      } catch (error: unknown) {
        console.error('Unexpected password reset error:', error);
        handleFormError('Failed to add pet', 'Please check your connection and try again.');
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
      <FormTitle title="Add a new pet" description="Register your pet to start tracking feeding times, food portions and daily routines." />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Name */}
          <form.Field name="name">
            {(field) => (
              <FormField label="name" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<User2 size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter your pets name" autoComplete="name" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Weight */}
          <form.Field name="weightKg">
            {(field) => (
              <FormField label="Weight (kg)" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <Input
                  id={field.name}
                  name={field.name}
                  type="number"
                  placeholder="Enter your pets weight (kg)"
                  value={field.state.value ?? ''}
                  onChange={(event) => {
                    const value = event.target.value;

                    field.handleChange(value === '' ? undefined : Number(value));
                  }}
                  onBlur={field.handleBlur}
                />
              </FormField>
            )}
          </form.Field>

          {/*BirthDate */}
          <form.Field name="birthDay">
            {(field) => (
              <FormField label="birthDay" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<User2 size={18} />} required>
                <Input id={field.name} name={field.name} type="date" placeholder="Enter your pets birth day" autoComplete="birthDay" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Birth date estimated */}
          <form.Field name="birthDateIsEstimated">
            {(field) => (
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={field.state.value} onChange={(event) => field.handleChange(event.target.checked)} className="accent-primary size-4 cursor-pointer" />

                <span className="text-text-secondary text-sm">This is an estimated birth date</span>
              </label>
            )}
          </form.Field>

          {/* Species */}
          <form.Field name="species">
            {(field) => (
              <FormField label="Species" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <SpeciesSelector value={field.state.value} onChange={field.handleChange}></SpeciesSelector>
              </FormField>
            )}
          </form.Field>

          {/* Sex */}
          <form.Field name="sex">
            {(field) => (
              <FormField label="Sex" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <SexSelector value={field.state.value} onChange={field.handleChange} />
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
                  {isSubmitting ? 'Creating...' : 'Create'}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
