-- AlterTable
ALTER TABLE "BuyerInfo" ADD COLUMN     "investor" BOOLEAN DEFAULT false,
ADD COLUMN     "preApprovalAmount" TEXT,
ADD COLUMN     "preApproved" BOOLEAN DEFAULT false;
