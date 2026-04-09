-- AlterTable
ALTER TABLE "User" ADD COLUMN     "finishedBuyerOnboarding" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "finishedSellerOnboarding" BOOLEAN NOT NULL DEFAULT false;
