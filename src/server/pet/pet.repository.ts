import { prisma } from '@/lib/prisma';
import { NewPetFormValues } from '@/validators/pets/newPet.schemas';
import type { FeedingLog, Pet } from '@/generated/prisma/client';

export async function create(formValue: NewPetFormValues, userId: string, slug: string): Promise<Pet> {
  return await prisma.pet.create({
    data: {
      name: formValue.name,
      species: formValue.species,
      sex: formValue.sex,
      birthDate: formValue.birthDate ? new Date(`${formValue.birthDate}T00:00:00.000Z`) : null,
      birthDateIsEstimated: formValue.birthDateIsEstimated,
      weightKg: formValue.weightKg,
      slug,
      userId,
    },
  });
}

export async function getPets(userId: string): Promise<Pet[]> {
  return await prisma.pet.findMany({
    where: {
      userId,
    },
  });
}

//Find pet by slug
export async function findPetBySlug(slug: string): Promise<{ id: string } | null> {
  return await prisma.pet.findUnique({
    where: { slug },
    select: { id: true },
  });
}

//Get Pet by slug
export async function getPetBySlug(slug: string): Promise<Pet | null> {
  return await prisma.pet.findUnique({
    where: { slug },
  });
}

// Get all feeding logs by pet ID
export async function getFeedingLogsByPetId(petId: string): Promise<FeedingLog[]> {
  return await prisma.feedingLog.findMany({
    where: { petId },
    orderBy: {
      fedAt: 'desc',
    },
  });
}

//Get pets by user id
export async function getPetsByUserId(userId: string): Promise<Pet[]> {
  return await prisma.pet.findMany({
    where: { userId },
  });
}
