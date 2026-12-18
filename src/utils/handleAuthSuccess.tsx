'use client';

import { toast } from 'sonner';

export default function HandleAuthSuccess(title: string, description: string) {
  toast.success(title, { description });
}
