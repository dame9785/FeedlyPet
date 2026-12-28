import { prisma } from '@/lib/prisma';

export async function createFeedingLog(data: { petId: string; foodName?: string; amountGrams: number; fedAt: Date; notes?: string }) {
  return prisma.feedingLog.create({
    data: {
      petId: data.petId,
      foodName: data.foodName || null,
      amountGrams: data.amountGrams,
      fedAt: data.fedAt,
      notes: data.notes || null,
    },
  });
}
