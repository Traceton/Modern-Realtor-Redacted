/*
  Warnings:

  - You are about to drop the column `destinationCity` on the `BuyerInfo` table. All the data in the column will be lost.
  - You are about to drop the column `destinationState` on the `BuyerInfo` table. All the data in the column will be lost.
  - Made the column `cityId` on table `BuyerInfo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `stateId` on table `BuyerInfo` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "BuyerInfo" DROP CONSTRAINT "BuyerInfo_cityId_fkey";

-- DropForeignKey
ALTER TABLE "BuyerInfo" DROP CONSTRAINT "BuyerInfo_stateId_fkey";

-- AlterTable
ALTER TABLE "BuyerInfo" DROP COLUMN "destinationCity",
DROP COLUMN "destinationState",
ALTER COLUMN "cityId" SET NOT NULL,
ALTER COLUMN "stateId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
