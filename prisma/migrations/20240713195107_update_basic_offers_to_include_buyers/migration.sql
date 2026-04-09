/*
  Warnings:

  - You are about to drop the column `buyOrSell` on the `Address` table. All the data in the column will be lost.
  - Added the required column `buyOrSell` to the `BasicOffer` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "BasicOffer" DROP CONSTRAINT "BasicOffer_addressId_fkey";

-- AlterTable
ALTER TABLE "Address" DROP COLUMN "buyOrSell";

-- AlterTable
ALTER TABLE "BasicOffer" ADD COLUMN     "buyOrSell" TEXT NOT NULL,
ADD COLUMN     "buyerAgreementDocumentLink" TEXT,
ADD COLUMN     "buyerId" INTEGER,
ALTER COLUMN "addressId" DROP NOT NULL,
ALTER COLUMN "sellerId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;
