/*
  Warnings:

  - You are about to drop the column `fromwho` on the `Likecomments` table. All the data in the column will be lost.
  - You are about to drop the column `fromwho` on the `Likes` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Likecomments" DROP COLUMN "fromwho",
ALTER COLUMN "likecount" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "Likes" DROP COLUMN "fromwho";
