/*
  Warnings:

  - You are about to drop the column `defaultBuyerCommission` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `defaultSellerCommission` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `profileMainText` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `serviceCity` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "defaultBuyerCommission",
DROP COLUMN "defaultSellerCommission",
DROP COLUMN "profileMainText",
DROP COLUMN "serviceCity";

-- CreateTable
CREATE TABLE "AgentInfo" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "serviceCityId" INTEGER NOT NULL,
    "defaultSellerCommission" DOUBLE PRECISION NOT NULL,
    "defaultBuyerCommission" DOUBLE PRECISION NOT NULL,
    "licenseUrl" TEXT,
    "bio" TEXT,

    CONSTRAINT "AgentInfo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AgentInfo_userId_key" ON "AgentInfo"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AgentInfo_serviceCityId_key" ON "AgentInfo"("serviceCityId");

-- AddForeignKey
ALTER TABLE "AgentInfo" ADD CONSTRAINT "AgentInfo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentInfo" ADD CONSTRAINT "AgentInfo_serviceCityId_fkey" FOREIGN KEY ("serviceCityId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
