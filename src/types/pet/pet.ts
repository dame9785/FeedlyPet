export const PET_SPECIES = ['DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER'] as const;
export const PET_SEX = ['MALE', 'FEMALE', 'UNKNOWN'] as const;

export type PetSpecies = (typeof PET_SPECIES)[number];
export type PetSex = (typeof PET_SEX)[number];

export type PetResponse = {
  id: string;
  name: string;
  species: PetSpecies;
  sex: PetSex;
  birthDate: string | null;
  birthDateIsEstimated: boolean;
  weightKg: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
  slug: string;
};

export type PetOption = {
  id: string;
  name: string;
};

export type CreateFeedingLogData = {
  petId: string;
  foodName?: string;
  amountGrams: number;
  fedAt: Date;
  notes?: string;
};
