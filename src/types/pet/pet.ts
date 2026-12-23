export const PET_SPECIES = ['DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER'] as const;
export const PET_SEX = ['MALE', 'FEMALE', 'UNKNOWN'] as const;

export type PetSpecies = (typeof PET_SPECIES)[number];
export type PetSex = (typeof PET_SEX)[number];
