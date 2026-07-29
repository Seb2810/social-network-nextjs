/*
  Warnings:

  - A unique constraint covering the columns `[postId]` on the table `Likes` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Likes_postId_key" ON "Likes"("postId");
