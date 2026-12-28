'use server';

import { getSession } from '@/utils/getSession';

import { createPet, updatePet } from '@/server/pet/pet.service';

import type { ServiceResponse } from '@/types/responses/response';
import type { PetResponse } from '@/types/pet/pet';

// CREATE PET
export async function createPetAction(data: unknown): Promise<ServiceResponse<PetResponse>> {
  try {
    const session = await getSession();

    if (!session) {
      return {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Please log in to continue.',
        },
      };
    }

    const result = await createPet(data, session.user.id);

    if (!result.success) {
      return result;
    }

    const pet = result.data;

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
export async function updatePetAction(petId: string, data: unknown): Promise<ServiceResponse<PetResponse>> {
  try {
    const session = await getSession();

    if (!session) {
      return {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Please log in to continue.',
        },
      };
    }

    const result = await updatePet(petId, session.user.id, data);

    if (!result.success) {
      return result;
    }

    const pet = result.data;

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
