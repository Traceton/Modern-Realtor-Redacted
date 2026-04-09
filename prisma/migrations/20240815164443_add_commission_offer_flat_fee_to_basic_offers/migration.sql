-- AlterTable
ALTER TABLE "BasicOffer" ADD COLUMN     "commissionOfferFlatFee" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "BuyerInfo" ALTER COLUMN "destinationCityAsWrittenByUser" DROP DEFAULT;
