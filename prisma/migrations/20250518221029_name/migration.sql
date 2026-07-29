/*
  Warnings:

  - Added the required column `fromwho` to the `Likecomments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fromwho` to the `Likes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Likecomments" ADD COLUMN     "fromwho" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Likes" ADD COLUMN     "fromwho" TEXT NOT NULL;
