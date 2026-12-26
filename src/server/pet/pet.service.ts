import type { FeedingLog, Pet } from '@/generated/prisma/client';

import type { ServiceResponse } from '@/types/responses/response';

import { NewPetFormValues, newPetSchema } from '@/validators/pets/newPet.schemas';

import { create as createPetRepository, getPets as getPetRepository, getPetBySlug as getPetBySlugRepository, getFeedingLogsByPetId as getFeedingLogsByPetIdRepository, getPetsByUserId as getPetsByUserIdRepository } from '@/server/pet/pet.repository';

import { generateSlug } from '@/utils/generateSlug';
import { isUniqueConstraintError } from '@/utils/isUniqueConstraintError';

export async function createPet(formValue: NewPetFormValues, userId: string): Promise<ServiceResponse<Pet>> {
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

    const data = validation.data;

    // Generate slug from pet name
    const baseSlug = generateSlug(data.name);

    if (!baseSlug) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Pet name cannot generate a valid slug.',
        },
      };
    }

    // Create pet with unique slug
    let slug = baseSlug;
    let counter = 2;

    while (true) {
      try {
        const pet = await createPetRepository(data, userId, slug);

        return {
          success: true,
          data: pet,
        };
      } catch (error: unknown) {
        if (!isUniqueConstraintError(error)) {
          throw error;
        }

        slug = `${baseSlug}-${counter}`;
        counter++;
      }
    }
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

export async function getPets(userId: string): Promise<ServiceResponse<Pet[]>> {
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

export async function getPetBySlug(slug: string): Promise<ServiceResponse<Pet>> {
  try {
    const pet = await getPetBySlugRepository(slug);

    if (!pet) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Pet not found.',
        },
      };
    }

    return {
      success: true,
      data: pet,
    };
  } catch (error: unknown) {
    console.error('Get pet by slug service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

//GET FEEDING LOG BY PET ID
export async function getFeedingLogsByPetId(petId: string): Promise<ServiceResponse<FeedingLog[]>> {
  try {
    const feedingLogs = await getFeedingLogsByPetIdRepository(petId);

    return {
      success: true,
      data: feedingLogs,
    };
  } catch (error: unknown) {
    console.error('Get feeding logs service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

//GET ALL PETS BY USER ID
export async function getPetsByUserId(userId: string): Promise<ServiceResponse<Pet[]>> {
  try {
    const pets = await getPetsByUserIdRepository(userId);
    return {
      success: true,
      data: pets,
    };
  } catch (error: unknown) {
    console.error('Get pets by user id error:', error);
    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
