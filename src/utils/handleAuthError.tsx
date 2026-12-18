'use client';

import { toast } from 'sonner';

export default function HandleAuthError(title: string, description: string) {
  toast.error(title, { description });
}
