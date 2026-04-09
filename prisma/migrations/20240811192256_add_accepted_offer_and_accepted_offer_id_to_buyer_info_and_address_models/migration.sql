-- AlterTable
ALTER TABLE "Address" ADD COLUMN     "acceptedOffer" BOOLEAN DEFAULT false,
ADD COLUMN     "acceptedOfferId" INTEGER;

-- AlterTable
ALTER TABLE "BuyerInfo" ADD COLUMN     "acceptedOffer" BOOLEAN DEFAULT false,
ADD COLUMN     "acceptedOfferId" INTEGER;
