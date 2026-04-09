/*
  Warnings:

  - You are about to drop the column `userId` on the `BasicOffer` table. All the data in the column will be lost.
  - Added the required column `agentId` to the `BasicOffer` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "BasicOffer" DROP CONSTRAINT "BasicOffer_userId_fkey";

-- AlterTable
ALTER TABLE "BasicOffer" DROP COLUMN "userId",
ADD COLUMN     "agentId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
