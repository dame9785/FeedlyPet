export default function calculatePetAge(birthDate: Date | null): string {
  if (!birthDate) return 'Unknown';

  const today = new Date();

  let years = today.getFullYear() - birthDate.getUTCFullYear();

  const birthdayHasPassed = today.getMonth() > birthDate.getUTCMonth() || (today.getMonth() === birthDate.getUTCMonth() && today.getDate() >= birthDate.getUTCDate());

  if (!birthdayHasPassed) {
    years--;
  }

  if (years < 0) return 'Unknown';
  if (years === 0) return 'Under 1 year';

  return `${years} ${years === 1 ? 'year' : 'years'}`;
}
