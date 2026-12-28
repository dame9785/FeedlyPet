import Link from 'next/link';
import { Pencil } from 'lucide-react';
import { PetResponse } from '@/types/pet/pet';

type Props = {
  pet: PetResponse;
};

export default function PetInformation({ pet }: Props) {
  return (
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-text-primary font-semibold">Pet Information</h2>

        <Link href={`/pets/${pet.slug}/edit`} className="text-primary flex items-center gap-2 text-sm font-medium hover:opacity-80">
          <Pencil size={16} />
          Edit
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Age */}
        {/* Weight */}
      </div>
    </div>
  );
}
