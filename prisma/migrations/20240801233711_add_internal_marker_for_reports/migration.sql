-- AlterTable
ALTER TABLE "NotificationSettings" ALTER COLUMN "email" SET DEFAULT true,
ALTER COLUMN "sms" SET DEFAULT false;

-- AlterTable
ALTER TABLE "Report" ADD COLUMN     "internal" BOOLEAN NOT NULL DEFAULT false;
