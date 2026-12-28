'use server';

import { getSession } from '@/utils/getSession';
import { createFeedingLog, deleteFeedingLog, updateFeedingLog } from '@/server/feeding/feeding.service';

import type { ServiceResponse } from '@/types/responses/response';
import type { FeedingLog } from '@/generated/prisma/client';

// CREATE FEEDING LOG
export async function createFeedingLogAction(data: unknown): Promise<ServiceResponse<FeedingLog>> {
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

    return await createFeedingLog(data, session.user.id);
  } catch (error: unknown) {
    console.error('Create feeding log action error:', error);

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
export async function updateFeedingLogAction(id: string, data: unknown): Promise<ServiceResponse<FeedingLog>> {
  try {
    // Get authenticated session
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

    return await updateFeedingLog(id, data, session.user.id);
  } catch (error: unknown) {
    console.error('Update feeding log action error:', error);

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
export async function deleteFeedingLogAction(id: string): Promise<ServiceResponse<{ id: string }>> {
  try {
    // Get authenticated session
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

    return await deleteFeedingLog(id, session.user.id);
  } catch (error: unknown) {
    console.error('Delete feeding log action error:', error);

    return {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    };
  }
}
