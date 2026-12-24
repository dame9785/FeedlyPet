import { Suspense } from 'react';

import PetsContent from '@/components/pets/PetContent';

export default function PetPage() {
  return (
    <Suspense fallback={<p className="text-text-secondary p-8">Loading pets...</p>}>
      <PetsContent />
    </Suspense>
  );
}
