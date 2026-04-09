/*
  Warnings:

  - You are about to drop the column `buyerId` on the `BasicOffer` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "BasicOffer" DROP CONSTRAINT "BasicOffer_buyerId_fkey";

-- AlterTable
ALTER TABLE "BasicOffer" DROP COLUMN "buyerId",
ADD COLUMN     "buyerInfoId" INTEGER;

-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_buyerInfoId_fkey" FOREIGN KEY ("buyerInfoId") REFERENCES "BuyerInfo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
