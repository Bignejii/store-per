/*
  Warnings:

  - Added the required column `area` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `order` ADD COLUMN `area` VARCHAR(191) NOT NULL;
