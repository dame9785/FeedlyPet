import type { FeedingLog } from '@/generated/prisma/client';
import type { ServiceResponse } from '@/types/responses/response';

import { addFeedingSchema } from '@/validators/feed/addFeed.shcmeas';

import { createFeedingLog as createFeedingLogRepository } from '@/server/feeding/feed.repository';

import { getPetByIdAndUserId as getPetByIdAndUserIdRepository } from '@/server/pet/pet.repository';

// CREATE FEEDING LOG
export async function createFeedingLog(formValue: unknown, userId: string): Promise<ServiceResponse<FeedingLog>> {
  try {
    // Validate form data
    const validation = addFeedingSchema.safeParse(formValue);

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

    // Check that pet belongs to authenticated user
    // Check that pet belongs to authenticated user
    const pet = await getPetByIdAndUserIdRepository(data.petId, userId);

    if (!pet) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Pet not found.',
        },
      };
    }

    // Create feeding log
    const feedingLog = await createFeedingLogRepository({
      petId: data.petId,
      foodName: data.foodName,
      amountGrams: data.amountGrams,
      fedAt: data.fedAt,
      notes: data.notes,
    });

    return {
      success: true,
      data: feedingLog,
    };
  } catch (error: unknown) {
    console.error('Create feeding log service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
