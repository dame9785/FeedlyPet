
-- DropForeignKey
ALTER TABLE `pet`
DROP FOREIGN KEY `pet_userId_fkey`;

-- AlterTable
ALTER TABLE `feeding_log`
DROP COLUMN `foodType`;

-- AlterTable
ALTER TABLE `pet`
DROP COLUMN `notes`,
ADD COLUMN `birthDateIsEstimated` BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN `sex` ENUM('MALE', 'FEMALE', 'UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
ADD COLUMN `weightKg` DECIMAL(6, 2) NULL,
MODIFY `species` ENUM('DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER') NOT NULL,
MODIFY `birthDate` DATE NULL;

-- AddForeignKey
ALTER TABLE `pet`
ADD CONSTRAINT `pet_userId_fkey`
FOREIGN KEY (`userId`)
REFERENCES `user`(`id`)
ON DELETE CASCADE
ON UPDATE CASCADE;
