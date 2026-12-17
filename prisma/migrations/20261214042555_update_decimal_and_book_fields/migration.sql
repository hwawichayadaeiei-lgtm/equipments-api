/*
  Warnings:

  - You are about to alter the column `category` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(1))` to `VarChar(30)`.
  - You are about to alter the column `price` on the `books` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(10,2)`.
  - You are about to alter the column `pricePerDay` on the `equipments` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(10,2)`.
  - You are about to alter the column `price` on the `menus` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(10,2)`.

*/
-- AlterTable
ALTER TABLE `books` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `category` VARCHAR(30) NOT NULL,
    MODIFY `price` DECIMAL(10, 2) NOT NULL;

-- AlterTable
ALTER TABLE `equipments` MODIFY `pricePerDay` DECIMAL(10, 2) NOT NULL;

-- AlterTable
ALTER TABLE `menus` MODIFY `price` DECIMAL(10, 2) NOT NULL;
