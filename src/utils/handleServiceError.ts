import type { ServiceResponse } from '@/types/responses/response';

export default function handleServiceError<T>(): ServiceResponse<T> {
  return {
    success: false,
    error: {
      code: 'NETWORK_ERROR',
      message: 'Unable to connect to the server. Please try again.',
    },
  };
}
