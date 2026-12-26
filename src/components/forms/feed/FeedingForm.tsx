//Tanstack react-form
import { useForm } from '@tanstack/react-form';

//Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';

//Validation schemas
import { AddFeedingFormValues, addFeedingSchema } from '@/validators/feed/addFeed.shcmeas';

//Utils
import handleFormError from '@/utils/handleFormError';

//Lucide react icons
import { PenTool } from 'lucide-react';
import { PetOption } from '@/types/pet/pet';
import PetSelector from './PetSelector';

type Props = {
  pets: PetOption[];
};

export default function FeedingForm({ pets }: Props) {
  const defaultValues: AddFeedingFormValues = {
    petId: '',
    foodName: '',
    amountGrams: 0,
    fedAt: new Date(),
    notes: '',
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: addFeedingSchema,
      onBlur: addFeedingSchema,
    },
    onSubmit: async ({ value }) => {
      try {
      } catch (error: unknown) {
        console.error('Unexpected error creating pet:', error);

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
      <FormTitle title="Add feed" description="Add feed to your pet" />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Food name */}
          <form.Field name="foodName">
            {(field) => (
              <FormField label="FoodName" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<PenTool size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter food name" autoComplete="foodName" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Amount of gram */}
          <form.Field name="amountGrams">
            {(field) => (
              <FormField label="AmountGrams" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<PenTool size={18} />} required>
                <Input id={field.name} name={field.name} type="number" min={1} step={1} placeholder="Enter amount of grams" value={field.state.value} onChange={(event) => field.handleChange(event.target.value === '' ? 0 : Number(event.target.value))} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Notes */}
          <form.Field name="notes">
            {(field) => (
              <FormField label="Notes" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} icon={<PenTool size={18} />} required>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter note" autoComplete="foodName" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Pet selector */}
          <form.Field name="petId">
            {(field) => (
              <FormField label="Select pet" htmlFor={field.name} error={field.state.meta.isTouched ? field.state.meta.errors[0]?.message : undefined} required>
                <PetSelector pets={pets} value={field.state.value} onChange={field.handleChange} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>
        </div>
      </FormCard>
    </form>
  );
}
