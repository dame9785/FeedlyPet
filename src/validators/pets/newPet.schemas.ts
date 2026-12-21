import { z } from 'zod';

export const newPetSchema = z.object({
  name: z.string().trim().min(2, 'Name must contain at least 2 characters.').max(100, 'Name cannot exceed 100 characters.'),
  species: z.enum(['DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER'], {
    error: 'Please select a species',
  }),
  sex: z.enum(['MALE', 'FEMALE', 'UNKNOWN'], {
    error: 'Please select a sex',
  }),
  birthDay: z.string().optional().or(z.literal('')),
  birthDateIsEstimated: z.boolean(),
  weightKg: z.number().positive('Weight must be greater than 0.').max(9999.99, 'Weight is too high.').optional(),
});

export type NewPetFormValues = z.infer<typeof newPetSchema>;
