import { prisma } from '@/lib/prisma';
import type { CreateFeedingLogData } from '@/types/pet/pet';

export async function createFeedingLog(data: CreateFeedingLogData) {
  return prisma.feedingLog.create({
    data: {
      petId: data.petId,
      foodName: data.foodName?.trim() || null,
      amountGrams: data.amountGrams,
      fedAt: data.fedAt,
      notes: data.notes?.trim() || null,
    },
  });
}

export async function getFeedingLogById(id: string) {
  return prisma.feedingLog.findUnique({
    where: { id },
  });
}

export async function deleteFeedingLog(id: string, userId: string) {
  return prisma.feedingLog.deleteMany({
    where: {
      id,
      pet: {
        userId,
      },
    },
  });
}

export async function updateFeedingLog(
  id: string,
  userId: string,
  data: {
    foodName?: string;
    amountGrams: number;
    fedAt: Date;
    notes?: string;
  },
) {
  return prisma.feedingLog.updateMany({
    where: {
      id,
      pet: {
        userId,
      },
    },
    data: {
      foodName: data.foodName?.trim() || null,
      amountGrams: data.amountGrams,
      fedAt: data.fedAt,
      notes: data.notes?.trim() || null,
    },
  });
}
