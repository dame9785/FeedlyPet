import type { PetSpecies } from '@/types/pet/pet';
import Image from 'next/image';

type Props = {
  value: PetSpecies | '';
  onChange: (value: PetSpecies) => void;
};

const speciesOptions: {
  value: PetSpecies;
  label: string;
  image: string;
}[] = [
  { value: 'DOG', label: 'Dog', image: '/images/pets/dog.png' },
  { value: 'CAT', label: 'Cat', image: '/images/pets/cat.png' },
  { value: 'RABBIT', label: 'Rabbit', image: '/images/pets/rabbit.png' },
  { value: 'BIRD', label: 'Bird', image: '/images/pets/bird.png' },
  { value: 'OTHER', label: 'Other', image: '/images/pets/other.png' },
];

export default function SpeciesSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {speciesOptions.map((species) => {
        const isSelected = value === species.value;

        return (
          <button
            key={species.value}
            type="button"
            onClick={() => onChange(species.value)}
            aria-pressed={isSelected}
            className={`group focus-visible:outline-primary relative flex cursor-pointer flex-col items-center gap-2 overflow-hidden rounded-lg border p-3 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isSelected ? 'border-primary bg-surface-elevated shadow-[0_0_0_1px_var(--fp-primary)]' : 'border-border bg-surface hover:border-primary hover:bg-surface-elevated'
            } `}
          >
            {isSelected && <span className="bg-primary text-background absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full">✓</span>}

            <div className="flex h-24 w-full items-center justify-center">
              <Image src={species.image} alt={species.label} width={112} height={112} className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105" />
            </div>

            <span className={`text-sm font-medium transition-colors ${isSelected ? 'text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>{species.label}</span>
          </button>
        );
      })}
    </div>
  );
}
