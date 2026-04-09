-- AlterTable
ALTER TABLE "BuyerInfo" ADD COLUMN     "cityId" INTEGER,
ADD COLUMN     "stateId" INTEGER;

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE SET NULL ON UPDATE CASCADE;
