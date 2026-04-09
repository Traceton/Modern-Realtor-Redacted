/*
  Warnings:

  - Added the required column `sellerId` to the `BasicOffer` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BasicOffer" ADD COLUMN     "sellerId" INTEGER NOT NULL;
