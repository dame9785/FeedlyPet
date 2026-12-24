import type { ApiResponse } from '@/types/api/api-response';
import type { PetResponse } from '@/types/pet/pet';
import handleServiceError from '@/utils/handleServiceError';
import type { NewPetFormValues } from '@/validators/pets/newPet.schemas';

const API_BASE = '/api/pets';

export async function createPet(data: NewPetFormValues): Promise<ApiResponse<PetResponse>> {
  try {
    const response = await fetch(`${API_BASE}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = (await response.json()) as ApiResponse<PetResponse>;
    return result;
  } catch {
    return handleServiceError();
  }
}

export async function getPets(): Promise<ApiResponse<PetResponse>> {
  try {
    const response = await fetch(`${API_BASE}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = (await response.json()) as ApiResponse<PetResponse>;
    return result;
  } catch {
    return handleServiceError();
  }
}
