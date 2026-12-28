'use server';

import { getSession } from '@/utils/getSession';

import { createFeedingLog } from '@/server/feeding/feeding.service';

import type { ServiceResponse } from '@/types/responses/response';
import type { FeedingLog } from '@/generated/prisma/client';

// CREATE FEEDING LOG
export async function createFeedingLogAction(data: unknown): Promise<ServiceResponse<FeedingLog>> {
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

    // Create feeding log
    const result = await createFeedingLog(data, session.user.id);

    if (!result.success) {
      return result;
    }

    return {
      success: true,
      data: result.data,
    };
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
