import { PET_SPECIES, PET_SEX } from '@/types/pet/pet';

export const speciesLabels = {
  DOG: 'Dog',
  CAT: 'Cat',
  RABBIT: 'Rabbit',
  BIRD: 'Bird',
  OTHER: 'Other',
} satisfies Record<(typeof PET_SPECIES)[number], string>;

export const sexLabels = {
  MALE: 'Male',
  FEMALE: 'Female',
  UNKNOWN: 'Unknown',
} satisfies Record<(typeof PET_SEX)[number], string>;

export const speciesImages = {
  DOG: '/images/pets/dog.png',
  CAT: '/images/pets/cat.png',
  RABBIT: '/images/pets/rabbit.png',
  BIRD: '/images/pets/bird.png',
  OTHER: '/images/pets/other.png',
} satisfies Record<(typeof PET_SPECIES)[number], string>;
