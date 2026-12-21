'use client';

//Tanstak react-form
import { useForm } from '@tanstack/react-form';

//Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import SpeciesSelector from '@/components/forms/pets/SpeciesSelector';

//Lucide-react icons
import { User2 } from 'lucide-react';

//Validation schemas
import { newPetSchema, type NewPetFormValues } from '@/validators/pets/newPet.schemas';

//Utils
import handleFormError from '@/utils/handleFormError';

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

          {/* Species */}
          <form.Field name="species">
            {(field) => (
              <FormField label="Species" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <SpeciesSelector value={field.state.value} onChange={field.handleChange}></SpeciesSelector>
              </FormField>
            )}
          </form.Field>
        </div>
      </FormCard>
    </form>
  );
}
