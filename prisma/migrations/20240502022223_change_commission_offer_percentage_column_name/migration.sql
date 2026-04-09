/*
  Warnings:

  - You are about to drop the column `commissionOffer` on the `BasicOffer` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "BasicOffer" DROP COLUMN "commissionOffer",
ADD COLUMN     "commissionOfferPercentage" DOUBLE PRECISION;
