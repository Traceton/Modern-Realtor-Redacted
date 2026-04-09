-- AlterTable
ALTER TABLE "AgentInfo" ADD COLUMN     "stripeAccountPaid" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "stripeCustomerId" TEXT;
