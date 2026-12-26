import { PetOption } from '@/types/pet/pet';

type Props = {
  pets: PetOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export default function PetSelector({ pets, value, onChange, onBlur }: Props) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} onBlur={onBlur} className="border-border bg-surface w-full rounded-xl border p-3">
      <option value="">Select a pet</option>

      {pets.map((pet) => (
        <option key={pet.id} value={pet.id}>
          {pet.name}
        </option>
      ))}
    </select>
  );
}
