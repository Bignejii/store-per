/*
  Warnings:

  - You are about to drop the column `inStock` on the `product` table. All the data in the column will be lost.
  - You are about to drop the column `stockCount` on the `product` table. All the data in the column will be lost.
  - You are about to drop the `admin` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE `product` DROP COLUMN `inStock`,
    DROP COLUMN `stockCount`,
    ADD COLUMN `discountPercent` INTEGER NULL,
    ADD COLUMN `isOnSale` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `originalPrice` DOUBLE NULL,
    MODIFY `description` VARCHAR(191) NULL,
    MODIFY `image` VARCHAR(191) NULL;

-- DropTable
DROP TABLE `admin`;
