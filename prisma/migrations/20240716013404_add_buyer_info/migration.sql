-- CreateTable
CREATE TABLE "BuyerInfo" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "addressId" INTEGER,
    "timeline" TEXT NOT NULL,
    "destinationCountry" TEXT NOT NULL DEFAULT 'United States of America',
    "destinationState" TEXT NOT NULL,
    "destinationCity" TEXT,
    "budget" TEXT,
    "sellingStatus" TEXT,
    "homeDiscoveryExpectations" TEXT,
    "bedroomsWanted" TEXT,
    "bathroomsWanted" TEXT,
    "squareFeetWanted" TEXT,
    "propertyTypeWanted" TEXT,
    "hoaWanted" TEXT,
    "specialRequirements" TEXT,

    CONSTRAINT "BuyerInfo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BuyerInfo_userId_key" ON "BuyerInfo"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "BuyerInfo_addressId_key" ON "BuyerInfo"("addressId");

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BuyerInfo" ADD CONSTRAINT "BuyerInfo_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;
