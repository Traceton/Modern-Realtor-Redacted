/*
  Warnings:

  - You are about to drop the column `stripeAccountPaid` on the `AgentInfo` table. All the data in the column will be lost.
  - You are about to drop the column `stripeCustomerId` on the `AgentInfo` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "AgentInfo" DROP COLUMN "stripeAccountPaid",
DROP COLUMN "stripeCustomerId";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "stripeAccountPaid" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "stripeCustomerId" TEXT;
