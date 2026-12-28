import { updateFeedingSchema } from '@/validators/feed/updateFeed.schema';
import { addFeedingSchema } from '@/validators/feed/addFeed.shcmeas';

import { createFeedingLog as createFeedingLogRepository, getFeedingLogById as getFeedingLogByIdRepository, updateFeedingLog as updateFeedingLogRepository, deleteFeedingLog as deleteFeedingLogRepository } from '@/server/feeding/feed.repository';

import { getPetByIdAndUserId as getPetByIdAndUserIdRepository } from '@/server/pet/pet.repository';

import type { ServiceResponse } from '@/types/responses/response';
import type { FeedingLog } from '@/generated/prisma/client';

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

// UPDATE FEEDING LOG
export async function updateFeedingLog(id: string, formValue: unknown, userId: string): Promise<ServiceResponse<FeedingLog>> {
  try {
    // Validate form data
    const validation = updateFeedingSchema.safeParse(formValue);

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

    // Find feeding log
    const feedingLog = await getFeedingLogByIdRepository(id);

    if (!feedingLog) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    // Check that pet belongs to authenticated user
    const pet = await getPetByIdAndUserIdRepository(feedingLog.petId, userId);

    if (!pet) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    // Update feeding log with ownership verification
    const result = await updateFeedingLogRepository(id, userId, validation.data);

    if (result.count === 0) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    // Get updated feeding log
    const updatedFeedingLog = await getFeedingLogByIdRepository(id);

    if (!updatedFeedingLog) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    return {
      success: true,
      data: updatedFeedingLog,
    };
  } catch (error: unknown) {
    console.error('Update feeding log service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}

// DELETE FEEDING LOG
export async function deleteFeedingLog(id: string, userId: string): Promise<ServiceResponse<{ id: string }>> {
  try {
    // Find feeding log
    const feedingLog = await getFeedingLogByIdRepository(id);

    if (!feedingLog) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    // Check that pet belongs to authenticated user
    const pet = await getPetByIdAndUserIdRepository(feedingLog.petId, userId);

    if (!pet) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    // Delete feeding log with ownership verification
    const result = await deleteFeedingLogRepository(id, userId);

    if (result.count === 0) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Feeding log not found.',
        },
      };
    }

    return {
      success: true,
      data: { id },
    };
  } catch (error: unknown) {
    console.error('Delete feeding log service error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
