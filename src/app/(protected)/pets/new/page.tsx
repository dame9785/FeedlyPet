import PetForm from '@/components/forms/pets/PetForm';

export default function NewPetPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <PetForm mode="Add" />
    </main>
  );
}
