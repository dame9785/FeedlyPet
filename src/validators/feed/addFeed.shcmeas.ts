import { z } from 'zod';

export const addFeedingSchema = z.object({
  petId: z.string().min(1, 'Please select a pet.'),
  foodName: z.string().trim().min(2, 'Name must be at least 2 characters long').max(100, 'Name cannot exceed 100 characters.').or(z.literal('')),

  notes: z.string().trim().max(1000, 'Notes cannot exceed 1000 characters.').or(z.literal('')),
  amountGrams: z.number().int('Amount must be a whole number.').positive('Amount must be greater than 0.').max(10000, 'Amount cannot exceed 10000 grams.'),
  fedAt: z.date({
    error: 'Please select a valid date and time.',
  }),
});

export type AddFeedingFormValues = z.infer<typeof addFeedingSchema>;
