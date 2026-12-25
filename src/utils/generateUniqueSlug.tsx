import { generateSlug } from './generateSlug';
import { findPetBySlug } from '@/server/pet/pet.repository';

export async function generateUniqueSlug(name: string): Promise<string> {
  const baseSlug = generateSlug(name);

  if (!baseSlug) {
    throw new Error('Unable to generate slug from pet name.');
  }

  let slug = baseSlug;
  let counter = 2;

  while (true) {
    const existingPet = await findPetBySlug(slug);

    if (!existingPet) {
      return slug;
    }

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
}
