-- AlterTable
ALTER TABLE "AgentInfo" ADD COLUMN     "licenseNumber" TEXT,
ADD COLUMN     "licenseVerified" BOOLEAN NOT NULL DEFAULT false;
