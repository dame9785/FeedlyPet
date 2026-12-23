import type { ApiResponse } from '@/types/api/api-response';

export default function handleServiceError<T>(): ApiResponse<T> {
  return {
    success: false,
    error: {
      code: 'NETWORK_ERROR',
      message: 'Unable to connect to the server. Please try again.',
    },
  };
}
