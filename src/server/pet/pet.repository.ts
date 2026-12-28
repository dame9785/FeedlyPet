import { prisma } from '@/lib/prisma';
import type { FeedingLog, Pet } from '@/generated/prisma/client';
import type { NewPetFormValues } from '@/validators/pets/newPet.schemas';

// CREATE PET
export async function create(formValue: NewPetFormValues, userId: string, slug: string): Promise<Pet> {
  return prisma.pet.create({
    data: {
      name: formValue.name,
      species: formValue.species,
      sex: formValue.sex,
      birthDate: formValue.birthDate ? new Date(`${formValue.birthDate}T00:00:00.000Z`) : null,
      birthDateIsEstimated: formValue.birthDateIsEstimated,
      weightKg: formValue.weightKg ?? null,
      slug,
      userId,
    },
  });
}

// GET ALL PETS
export async function getPets(userId: string): Promise<Pet[]> {
  return prisma.pet.findMany({
    where: {
      userId,
    },
  });
}

// FIND PET BY SLUG
export async function findPetBySlug(slug: string): Promise<{ id: string } | null> {
  return prisma.pet.findUnique({
    where: { slug },
    select: { id: true },
  });
}

// GET PET BY SLUG
export async function getPetBySlug(slug: string): Promise<Pet | null> {
  return prisma.pet.findUnique({
    where: { slug },
  });
}

// GET FEEDING LOGS BY PET ID
export async function getFeedingLogsByPetId(petId: string): Promise<FeedingLog[]> {
  return prisma.feedingLog.findMany({
    where: { petId },
    orderBy: {
      fedAt: 'desc',
    },
  });
}

// GET PETS BY USER ID
export async function getPetsByUserId(userId: string): Promise<Pet[]> {
  return prisma.pet.findMany({
    where: { userId },
  });
}

// GET PET BY USER ID AND SLUG
export async function getPetByUserIdAndSlug(userId: string, slug: string): Promise<Pet | null> {
  return prisma.pet.findFirst({
    where: {
      userId,
      slug,
    },
  });
}

// GET PET BY ID AND USER ID
export async function getPetByIdAndUserId(petId: string, userId: string): Promise<Pet | null> {
  return prisma.pet.findFirst({
    where: {
      id: petId,
      userId,
    },
  });
}

// UPDATE PET
export async function update(petId: string, userId: string, formValue: NewPetFormValues) {
  return prisma.pet.updateMany({
    where: {
      id: petId,
      userId,
    },
    data: {
      name: formValue.name,
      species: formValue.species,
      sex: formValue.sex,
      birthDate: formValue.birthDate ? new Date(`${formValue.birthDate}T00:00:00.000Z`) : null,
      birthDateIsEstimated: formValue.birthDateIsEstimated,
      weightKg: formValue.weightKg ?? null,
    },
  });
}

// GET RECENT FEEDING LOGS BY PET ID
export async function getRecentFeedingLogsByPetId(petId: string): Promise<FeedingLog[]> {
  return prisma.feedingLog.findMany({
    where: { petId },
    orderBy: { fedAt: 'desc' },
    take: 3,
  });
}
