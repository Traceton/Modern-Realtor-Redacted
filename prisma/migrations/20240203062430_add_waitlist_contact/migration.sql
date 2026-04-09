-- CreateTable
CREATE TABLE "WaitlistContact" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "userType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaitlistContact_pkey" PRIMARY KEY ("id")
);
