-- Existing account and session indexes are already present.
-- No need to create them again.

-- AddForeignKey
ALTER TABLE `pet`
ADD CONSTRAINT `pet_userId_fkey`
FOREIGN KEY (`userId`)
REFERENCES `user`(`id`)
ON DELETE CASCADE
ON UPDATE CASCADE;

-- The existing index pet_userId_idx is retained.