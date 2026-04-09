-- AddForeignKey
ALTER TABLE "BasicOffer" ADD CONSTRAINT "BasicOffer_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "BuyerInfo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
