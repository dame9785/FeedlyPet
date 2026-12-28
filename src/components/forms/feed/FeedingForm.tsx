'use client';

import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';

// Components
import FormCard from '@/components/ui/FormCard';
import FormTitle from '@/components/ui/FormTitle';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

// Validation schemas
import { addFeedingSchema, type AddFeedingFormValues } from '@/validators/feed/addFeed.shcmeas';

// Utils
import handleFormError from '@/utils/handleFormError';
import handleFormSuccess from '@/utils/handleFormSuccess';

// Icons
import { PenTool } from 'lucide-react';

// Actions
import { createFeedingLogAction, updateFeedingLogAction } from '@/actions/feeding.actions';

type FeedingInitialValues = {
  foodName: string | null;
  amountGrams: number;
  fedAt: Date | string;
  notes: string | null;
};

type Props = {
  petId: string;
  selectedDate: string;
  onSuccess: () => void;
  mode?: 'create' | 'edit';
  feedingLogId?: string;
  initialValues?: FeedingInitialValues;
};

function getFieldError(error: unknown): string | undefined {
  if (typeof error === 'string') {
    return error;
  }

  if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }

  return undefined;
}

export default function FeedingForm({ petId, selectedDate, onSuccess, mode = 'create', feedingLogId, initialValues }: Props) {
  const router = useRouter();

  const defaultValues: AddFeedingFormValues = {
    petId,
    foodName: initialValues?.foodName ?? '',
    amountGrams: initialValues?.amountGrams ?? 0,
    fedAt: initialValues ? new Date(initialValues.fedAt) : new Date(`${selectedDate}T12:00:00`),
    notes: initialValues?.notes ?? '',
  };

  const form = useForm({
    defaultValues,

    validators: {
      onSubmit: addFeedingSchema,
      onBlur: addFeedingSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const result =
          mode === 'create'
            ? await createFeedingLogAction(value)
            : await updateFeedingLogAction(feedingLogId!, {
                foodName: value.foodName,
                amountGrams: value.amountGrams,
                fedAt: value.fedAt,
                notes: value.notes,
              });

        if (!result.success) {
          switch (result.error.code) {
            case 'VALIDATION_ERROR': {
              const fieldErrors = result.error.fieldErrors;

              if (fieldErrors?.foodName?.[0]) {
                form.setFieldMeta('foodName', (meta) => ({
                  ...meta,
                  errors: [fieldErrors.foodName[0]],
                }));
              }

              if (fieldErrors?.amountGrams?.[0]) {
                form.setFieldMeta('amountGrams', (meta) => ({
                  ...meta,
                  errors: [fieldErrors.amountGrams[0]],
                }));
              }

              if (fieldErrors?.fedAt?.[0]) {
                form.setFieldMeta('fedAt', (meta) => ({
                  ...meta,
                  errors: [fieldErrors.fedAt[0]],
                }));
              }

              if (fieldErrors?.notes?.[0]) {
                form.setFieldMeta('notes', (meta) => ({
                  ...meta,
                  errors: [fieldErrors.notes[0]],
                }));
              }

              handleFormError('Validation error', result.error.message);
              return;
            }

            case 'UNAUTHORIZED':
              handleFormError('Unauthorized', 'Please log in again.');
              return;

            case 'NOT_FOUND':
              handleFormError('Not found', 'The feeding log could not be found.');
              return;

            case 'INTERNAL_SERVER_ERROR':
              handleFormError('Server error', 'Something went wrong. Please try again later.');
              return;

            default:
              handleFormError('Unexpected error', 'An unexpected error occurred. Please try again.');
              return;
          }
        }

        handleFormSuccess(mode === 'create' ? 'Feeding recorded successfully' : 'Feeding updated successfully', '');

        form.reset();
        onSuccess();
        router.refresh();
      } catch (error: unknown) {
        console.error('Feeding form submission error:', error);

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
      <FormTitle title={mode === 'create' ? 'Add feed' : 'Edit feed'} description={mode === 'create' ? 'Add feed to your pet' : 'Update your feeding information'} />

      <FormCard>
        <div className="flex flex-col gap-5">
          {/* Food name */}
          <form.Field name="foodName">
            {(field) => (
              <FormField label="Food name" htmlFor={field.name} error={getFieldError(field.state.meta.errors[0])} icon={<PenTool size={18} />}>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter food name" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Amount in grams */}
          <form.Field name="amountGrams">
            {(field) => (
              <FormField label="Amount in grams" htmlFor={field.name} error={getFieldError(field.state.meta.errors[0])} icon={<PenTool size={18} />} required>
                <Input id={field.name} name={field.name} type="number" min={1} step={1} placeholder="Enter amount of grams" value={field.state.value} onChange={(event) => field.handleChange(event.target.value === '' ? 0 : Number(event.target.value))} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>

          {/* Feeding date */}
          <form.Field name="fedAt">
            {(field) => (
              <FormField label="Feeding date" htmlFor={field.name} error={getFieldError(field.state.meta.errors[0])} icon={<PenTool size={18} />} required>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={Number.isNaN(field.state.value.getTime()) ? '' : field.state.value.toISOString().split('T')[0]}
                  onChange={(event) => {
                    const value = event.target.value;

                    field.handleChange(value ? new Date(`${value}T12:00:00`) : new Date(''));
                  }}
                  onBlur={field.handleBlur}
                />
              </FormField>
            )}
          </form.Field>

          {/* Notes */}
          <form.Field name="notes">
            {(field) => (
              <FormField label="Notes" htmlFor={field.name} error={getFieldError(field.state.meta.errors[0])} icon={<PenTool size={18} />}>
                <Input id={field.name} name={field.name} type="text" placeholder="Enter note" value={field.state.value} onChange={(event) => field.handleChange(event.target.value)} onBlur={field.handleBlur} />
              </FormField>
            )}
          </form.Field>
        </div>

        <div className="mt-5 flex justify-end">
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" variant="primary" size="m" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : mode === 'create' ? 'Save feeding' : 'Update feeding'}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </FormCard>
    </form>
  );
}
