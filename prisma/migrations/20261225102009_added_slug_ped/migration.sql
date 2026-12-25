-- Add slug column
ALTER TABLE `pet`
ADD COLUMN `slug` VARCHAR(191) NULL;

-- Generate unique slugs for existing pets
UPDATE `pet`
SET `slug` = CONCAT('pet-', `id`)
WHERE `slug` IS NULL;

-- Create unique index
CREATE UNIQUE INDEX `pet_slug_key` ON `pet`(`slug`);

-- Make slug required
ALTER TABLE `pet`
MODIFY `slug` VARCHAR(191) NOT NULL;