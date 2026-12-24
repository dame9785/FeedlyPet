import { PetResponse } from '@/types/pet/pet';

type Props = {
  pet: PetResponse;
  age: number | null;
};

export default function PetInformation({ pet, age }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 p-5">
      <div className="bg-surface-elevated rounded-lg p-3">
        <p className="text-text-muted text-xs font-medium">Age</p>

        <p className="text-text-primary mt-1 text-base font-semibold">{age !== null ? `${pet.birthDateIsEstimated ? '~' : ''}${age} ${age === 1 ? 'year' : 'years'}` : 'Not specified'}</p>
      </div>

      <div className="bg-surface-elevated rounded-lg p-3">
        <p className="text-text-muted text-xs font-medium">Weight</p>

        <p className="text-text-primary mt-1 text-base font-semibold">{pet.weightKg !== null ? `${pet.weightKg} kg` : 'Not specified'}</p>
      </div>
    </div>
  );
}
