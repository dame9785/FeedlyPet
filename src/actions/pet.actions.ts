'use server';

import { getSession } from '@/utils/getSession';

import { createPet, updatePet } from '@/server/pet/pet.service';

import type { ServiceResponse } from '@/types/responses/response';
import type { PetResponse } from '@/types/pet/pet';

import type { NewPetFormValues } from '@/validators/pets/newPet.schemas';

// CREATE PET
export async function createPetAction(data: NewPetFormValues): Promise<ServiceResponse<PetResponse>> {
  try {
    // Get authenticated session
    const session = await getSession();

    if (!session) {
      return {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Unauthorized',
        },
      };
    }

    // Create pet
    const result = await createPet(data, session.user.id);

    if (!result.success) {
      return result;
    }

    const pet = result.data;

    // Map Prisma Pet to PetResponse
    return {
      success: true,
      data: {
        ...pet,
        birthDate: pet.birthDate?.toISOString() ?? null,
        weightKg: pet.weightKg?.toString() ?? null,
        createdAt: pet.createdAt.toISOString(),
        updatedAt: pet.updatedAt.toISOString(),
      },
    };
  } catch (error: unknown) {
    console.error('Create pet action error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

// UPDATE PET
export async function updatePetAction(petId: string, data: NewPetFormValues): Promise<ServiceResponse<PetResponse>> {
  try {
    // Get authenticated session
    const session = await getSession();

    if (!session) {
      return {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Unauthorized',
        },
      };
    }

    // Update pet
    const result = await updatePet(petId, session.user.id, data);

    if (!result.success) {
      return result;
    }

    const pet = result.data;

    // Map Prisma Pet to PetResponse
    return {
      success: true,
      data: {
        ...pet,
        birthDate: pet.birthDate?.toISOString() ?? null,
        weightKg: pet.weightKg?.toString() ?? null,
        createdAt: pet.createdAt.toISOString(),
        updatedAt: pet.updatedAt.toISOString(),
      },
    };
  } catch (error: unknown) {
    console.error('Update pet action error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
