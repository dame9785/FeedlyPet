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

export async function updateFeedingLog(
  id: string,
  data: {
    foodName?: string;
    amountGrams: number;
    fedAt: Date;
    notes?: string;
  },
) {
  return prisma.feedingLog.update({
    where: { id },
    data: {
      foodName: data.foodName?.trim() || null,
      amountGrams: data.amountGrams,
      fedAt: data.fedAt,
      notes: data.notes?.trim() || null,
    },
  });
}

// DELETE FEEDING LOG
export async function deleteFeedingLog(id: string) {
  return prisma.feedingLog.delete({
    where: { id },
  });
}
