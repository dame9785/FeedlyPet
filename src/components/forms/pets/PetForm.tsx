'use client';

// TanStack React Form
import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';

// Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import SpeciesSelector from '@/components/forms/pets/SpeciesSelector';
import SexSelector from '@/components/forms/pets/SexSelector';

// Lucide-react icons
import { User2 } from 'lucide-react';

// Validation schemas
import { newPetSchema, type NewPetFormValues } from '@/validators/pets/newPet.schemas';

// Utils
import handleFormError from '@/utils/handleFormError';

// Services
import { createPet } from '@/services/pet.service';
import handleFormSuccess from '@/utils/handleFormSuccess';

export default function PetForm() {
  const router = useRouter();

  const defaultValues: NewPetFormValues = {
    name: '',
    species: 'DOG',
    sex: 'UNKNOWN',
    birthDate: '',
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
        const result = await createPet(value);

        if (!result.success) {
          if (result.error.code === 'VALIDATION_ERROR') {
            console.log('Server validation errors:', result.error.fieldErrors);
            return;
          }

          handleFormError('Failed to add pet', result.error.message);
          return;
        }

        // Success
        handleFormSuccess('Pet Successfully created', '');
        router.push('/pets');
      } catch (error: unknown) {
        console.error('Unexpected error creating pet:', error);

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
              <FormField label="Name" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<User2 size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter your pet's name" autoComplete="off" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Weight */}
          <form.Field name="weightKg">
            {(field) => (
              <FormField label="Weight (kg)" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined}>
                <Input
                  id={field.name}
                  name={field.name}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter your pet's weight (kg)"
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

          {/* Birth date */}
          <form.Field name="birthDate">
            {(field) => (
              <FormField label="Birth date" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined}>
                <Input id={field.name} name={field.name} type="date" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Birth date estimated */}
          <form.Field name="birthDateIsEstimated">
            {(field) => (
              <div className="flex items-center gap-2">
                <input id="birthDateIsEstimated" type="checkbox" checked={field.state.value} onChange={(event) => field.handleChange(event.target.checked)} className="accent-primary size-4 cursor-pointer" />

                <label htmlFor="birthDateIsEstimated" className="text-text-secondary cursor-pointer text-sm">
                  This is an estimated birth date
                </label>
              </div>
            )}
          </form.Field>

          {/* Species */}
          <form.Field name="species">
            {(field) => (
              <FormField label="Species" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <SpeciesSelector value={field.state.value} onChange={field.handleChange} />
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
