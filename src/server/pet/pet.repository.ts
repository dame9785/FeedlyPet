import { prisma } from '@/lib/prisma';
import { NewPetFormValues } from '@/validators/pets/newPet.schemas';
import type { Pet } from '@/generated/prisma/client';

export async function create(formValue: NewPetFormValues, userId: string): Promise<Pet> {
  return await prisma.pet.create({
    data: {
      name: formValue.name,
      species: formValue.species,
      sex: formValue.sex,
      birthDate: formValue.birthDate ? new Date(`${formValue.birthDate}T00:00:00.000Z`) : null,
      birthDateIsEstimated: formValue.birthDateIsEstimated,
      weightKg: formValue.weightKg,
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
