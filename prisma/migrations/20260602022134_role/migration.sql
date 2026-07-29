/*
  Warnings:

  - The values [MEMBER] on the enum `MenuRole` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[role]` on the table `Title` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "MenuRole_new" AS ENUM ('ADMIN');
ALTER TABLE "MenuTitle" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "Title" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "Title" ALTER COLUMN "role" TYPE "MenuRole_new" USING ("role"::text::"MenuRole_new");
ALTER TABLE "MenuTitle" ALTER COLUMN "role" TYPE "MenuRole_new" USING ("role"::text::"MenuRole_new");
ALTER TYPE "MenuRole" RENAME TO "MenuRole_old";
ALTER TYPE "MenuRole_new" RENAME TO "MenuRole";
DROP TYPE "MenuRole_old";
ALTER TABLE "MenuTitle" ALTER COLUMN "role" SET DEFAULT 'ADMIN';
ALTER TABLE "Title" ALTER COLUMN "role" SET DEFAULT 'ADMIN';
COMMIT;

-- CreateIndex
CREATE UNIQUE INDEX "Title_role_key" ON "Title"("role");
