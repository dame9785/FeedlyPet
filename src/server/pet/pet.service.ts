import type { FeedingLog, Pet } from '@/generated/prisma/client';
import type { ServiceResponse } from '@/types/responses/response';

import { type NewPetFormValues, newPetSchema } from '@/validators/pets/newPet.schemas';

import {
  create as createPetRepository,
  getPets as getPetRepository,
  getPetBySlug as getPetBySlugRepository,
  getFeedingLogsByPetId as getFeedingLogsByPetIdRepository,
  getPetsByUserId as getPetsByUserIdRepository,
  getPetByUserIdAndSlug as getPetByUserIdAndSlugRepository,
  getPetByIdAndUserId as getPetByIdAndUserIdRepository,
  update as updatePetRepository,
  getRecentFeedingLogsByPetId as getRecentFeedingLogsByPetIdRepository,
} from '@/server/pet/pet.repository';

import { generateSlug } from '@/utils/generateSlug';
import { isUniqueConstraintError } from '@/utils/isUniqueConstraintError';

// CREATE PET
export async function createPet(formValue: NewPetFormValues, userId: string): Promise<ServiceResponse<Pet>> {
  try {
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

// GET ALL PETS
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
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

// GET PET BY SLUG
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

// GET FEEDING LOGS BY PET ID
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

// GET ALL PETS BY USER ID
export async function getPetsByUserId(userId: string): Promise<ServiceResponse<Pet[]>> {
  try {
    const pets = await getPetsByUserIdRepository(userId);

    return {
      success: true,
      data: pets,
    };
  } catch (error: unknown) {
    console.error('Get pets by user ID error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

// GET PET BY USER ID AND SLUG
export async function getPetByUserIdAndSlug(userId: string, slug: string): Promise<ServiceResponse<Pet>> {
  try {
    const pet = await getPetByUserIdAndSlugRepository(userId, slug);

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
    console.error('Get pet by user ID and slug error:', error);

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
export async function updatePet(petId: string, userId: string, formValue: unknown): Promise<ServiceResponse<Pet>> {
  try {
    // Validate form data
    const validation = newPetSchema.safeParse(formValue);

    if (!validation.success) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          fieldErrors: validation.error.flatten().fieldErrors,
          message: 'Please check the form fields.',
        },
      };
    }

    // Update pet
    const result = await updatePetRepository(petId, userId, validation.data);

    if (result.count === 0) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Pet not found.',
        },
      };
    }

    // Get updated pet
    const updatedPet = await getPetByIdAndUserIdRepository(petId, userId);

    if (!updatedPet) {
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
      data: updatedPet,
    };
  } catch (error: unknown) {
    console.error('Update pet service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

// GET RECENT FEEDING LOGS BY PET ID
export async function getRecentFeedingLogsByPetId(petId: string): Promise<ServiceResponse<FeedingLog[]>> {
  try {
    const feedingLogs = await getRecentFeedingLogsByPetIdRepository(petId);

    return {
      success: true,
      data: feedingLogs,
    };
  } catch (error: unknown) {
    console.error('Get recent feeding logs error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
