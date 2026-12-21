import { toast } from 'sonner';

export default function handleFormError(title: string, description: string) {
  toast.error(title, { description });
}
