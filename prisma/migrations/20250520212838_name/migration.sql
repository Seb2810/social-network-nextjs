/*
  Warnings:

  - A unique constraint covering the columns `[commentId]` on the table `Likecomments` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[commentId]` on the table `Likelesscomments` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Likecomments_commentId_key" ON "Likecomments"("commentId");

-- CreateIndex
CREATE UNIQUE INDEX "Likelesscomments_commentId_key" ON "Likelesscomments"("commentId");
