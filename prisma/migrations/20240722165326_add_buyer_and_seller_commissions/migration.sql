/*
  Warnings:

  - You are about to drop the column `defaultCommission` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "defaultCommission",
ADD COLUMN     "defaultBuyerCommission" DOUBLE PRECISION,
ADD COLUMN     "defaultSellerCommission" DOUBLE PRECISION;
