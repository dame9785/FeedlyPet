import type { Pet } from '@/generated/prisma/client';

import type { ApiResponse } from '@/types/api/api-response';

import { newPetSchema } from '@/validators/pets/newPet.schemas';

import { create as createPetRepository, getPets as getPetRepository } from '@/server/pet/pet.repository';

export async function createPet(formValue: unknown, userId: string): Promise<ApiResponse<Pet>> {
  try {
    // Validate input
    const validation = newPetSchema.safeParse(formValue);
    if (!validation.success) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Please check the form fields.',
          fieldErrors: validation.error.flatten().fieldErrors,
        },
      };
    }

    // Create pet
    const pet = await createPetRepository(validation.data, userId);

    return {
      success: true,
      data: pet,
    };
  } catch (error: unknown) {
    console.error('Create pet service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

export async function getPets(userId: string): Promise<ApiResponse<Pet[]>> {
  try {
    const pets = await getPetRepository(userId);
    return {
      success: true,
      data: pets,
    };
  } catch (error: unknown) {
    console.error('Get pets service error:', error);
    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong, Please try again.',
      },
    };
  }
}
