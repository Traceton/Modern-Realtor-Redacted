/*
  Warnings:

  - Added the required column `timeline` to the `Address` table without a default value. This is not possible if the table is not empty.
  - Made the column `buyOrSell` on table `Address` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Address" ADD COLUMN     "timeline" TEXT NOT NULL,
ALTER COLUMN "buyOrSell" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "addressId" INTEGER,
ADD COLUMN     "allowedAgentContacts" TEXT[],
ADD COLUMN     "defaultCommission" DOUBLE PRECISION,
ADD COLUMN     "profileMainText" TEXT,
ADD COLUMN     "serviceCity" TEXT,
ADD COLUMN     "tempProfilePicUrl" TEXT;

-- CreateTable
CREATE TABLE "BasicOffer" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "addressId" INTEGER NOT NULL,
    "message" TEXT NOT NULL,
    "commissionOffer" DOUBLE PRECISION,
    "status" TEXT NOT NULL DEFAULT 'pending',

    CONSTRAINT "BasicOffer_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
