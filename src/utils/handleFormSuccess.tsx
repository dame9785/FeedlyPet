import { toast } from 'sonner';

export default function handleFormSuccess(title: string, description: string) {
  toast.success(title, { description });
}
