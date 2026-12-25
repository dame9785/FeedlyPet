export function generateSlug(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      // Handle Swedish characters
      .replace(/å/g, 'a')
      .replace(/ä/g, 'a')
      .replace(/ö/g, 'o')
      // Normalize special characters
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      // Replace spaces and underscores with hyphens
      .replace(/[\s_]+/g, '-')
      // Remove characters that are not letters, numbers or hyphens
      .replace(/[^a-z0-9-]/g, '')
      // Replace multiple hyphens with one
      .replace(/-+/g, '-')
      // Remove leading and trailing hyphens
      .replace(/^-|-$/g, '')
  );
}
