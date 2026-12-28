import { z } from 'zod';

import { PET_SPECIES, PET_SEX } from '@/types/pet/pet';

export const newPetSchema = z
  .object({
    name: z.string().trim().min(2, 'Name must contain at least 2 characters.').max(100),

    species: z.enum(PET_SPECIES, {
      error: 'Please select a species.',
    }),

    sex: z.enum(PET_SEX, {
      error: 'Please select a sex.',
    }),

    birthDate: z.union([z.iso.date(), z.literal('')]),

    birthDateIsEstimated: z.boolean(),

    weightKg: z.number().positive('Weight must be greater than 0.').max(9999.99, 'Weight is too high.').optional(),
  })
  .superRefine((data, ctx) => {
    if (data.birthDateIsEstimated && !data.birthDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['birthDate'],
        message: 'Please enter an estimated birth date.',
      });
    }
  });

export const updatePetSchema = newPetSchema;

export type NewPetFormValues = z.infer<typeof newPetSchema>;
export type EdittPetFormValues = z.infer<typeof updatePetSchema>;
