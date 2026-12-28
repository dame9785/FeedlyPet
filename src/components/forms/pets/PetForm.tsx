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
import handleFormSuccess from '@/utils/handleFormSuccess';

// Actions
import { createPetAction, updatePetAction } from '@/actions/pet.actions';

type Props = {
  mode: 'Add' | 'Edit';
  initialValues?: NewPetFormValues;
  petId?: string;
};

export default function PetForm({ mode, initialValues, petId }: Props) {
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
    defaultValues: initialValues ?? defaultValues,

    validators: {
      onSubmit: newPetSchema,
      onBlur: newPetSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        // Create or update pet
        const result = mode === 'Add' ? await createPetAction(value) : petId ? await updatePetAction(petId, value) : null;

        if (!result) {
          handleFormError('Something went wrong', 'Pet ID is missing.');
          return;
        }

        // Handle errors
        if (!result.success) {
          switch (result.error.code) {
            case 'VALIDATION_ERROR': {
              const errors = result.error.fieldErrors;

              form.setFieldMeta('name', (meta) => ({
                ...meta,
                errorMap: {
                  ...meta.errorMap,
                  onSubmit: errors?.name?.[0],
                },
              }));

              form.setFieldMeta('weightKg', (meta) => ({
                ...meta,
                errorMap: {
                  ...meta.errorMap,
                  onSubmit: errors?.weightKg?.[0],
                },
              }));

              form.setFieldMeta('birthDate', (meta) => ({
                ...meta,
                errorMap: {
                  ...meta.errorMap,
                  onSubmit: errors?.birthDate?.[0],
                },
              }));

              form.setFieldMeta('species', (meta) => ({
                ...meta,
                errorMap: {
                  ...meta.errorMap,
                  onSubmit: errors?.species?.[0],
                },
              }));

              form.setFieldMeta('sex', (meta) => ({
                ...meta,
                errorMap: {
                  ...meta.errorMap,
                  onSubmit: errors?.sex?.[0],
                },
              }));

              return;
            }

            case 'NETWORK_ERROR':
              handleFormError('Network error', 'Network error, please try again.');
              return;

            case 'UNAUTHORIZED':
              handleFormError('Unauthorized', 'Please log in and try again.');
              return;

            case 'NOT_FOUND':
              handleFormError('Pet not found', 'The pet could not be found.');
              return;

            default:
              handleFormError(mode === 'Add' ? 'Failed to add pet' : 'Failed to update pet', result.error.message);
              return;
          }
        }

        // Success
        handleFormSuccess(mode === 'Add' ? 'Pet successfully created' : 'Pet successfully updated', '');

        // Redirect
        if (mode === 'Add') {
          router.push('/pets');
        } else {
          router.push(`/pets/${result.data.slug}`);
        }
      } catch (error: unknown) {
        console.error('Unexpected pet form error:', error);

        handleFormError('Something went wrong', 'Please try again later.');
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
      <FormTitle title={mode === 'Add' ? 'Add new pet' : 'Update pet'} description={mode === 'Add' ? 'Register your pet to start tracking feeding times, food portions and daily routines.' : 'Update your pet information.'} />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Name */}
          <form.Field name="name">
            {(field) => (
              <FormField label="Name" htmlFor={field.name} error={field.state.meta.errors[0]?.message ?? (typeof field.state.meta.errorMap.onSubmit === 'string' ? field.state.meta.errorMap.onSubmit : undefined)} icon={<User2 size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter your pet's name" autoComplete="off" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Weight */}
          <form.Field name="weightKg">
            {(field) => (
              <FormField label="Weight (kg)" htmlFor={field.name} error={field.state.meta.errors[0]?.message ?? (typeof field.state.meta.errorMap.onSubmit === 'string' ? field.state.meta.errorMap.onSubmit : undefined)}>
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
              <FormField label="Birth date" htmlFor={field.name} error={field.state.meta.errors[0]?.message ?? (typeof field.state.meta.errorMap.onSubmit === 'string' ? field.state.meta.errorMap.onSubmit : undefined)}>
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
              <FormField label="Species" htmlFor={field.name} error={field.state.meta.errors[0]?.message ?? (typeof field.state.meta.errorMap.onSubmit === 'string' ? field.state.meta.errorMap.onSubmit : undefined)} required>
                <SpeciesSelector value={field.state.value} onChange={field.handleChange} />
              </FormField>
            )}
          </form.Field>

          {/* Sex */}
          <form.Field name="sex">
            {(field) => (
              <FormField label="Sex" htmlFor={field.name} error={field.state.meta.errors[0]?.message ?? (typeof field.state.meta.errorMap.onSubmit === 'string' ? field.state.meta.errorMap.onSubmit : undefined)} required>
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
                  {isSubmitting ? (mode === 'Add' ? 'Creating...' : 'Updating...') : mode === 'Add' ? 'Create Pet' : 'Update Pet'}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </div>
      </FormCard>
    </form>
  );
}
