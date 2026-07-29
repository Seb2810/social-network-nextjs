/*
  Warnings:

  - You are about to drop the column `commentor` on the `CommentOnComment` table. All the data in the column will be lost.
  - Added the required column `authorId` to the `CommentOnComment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Comment" DROP CONSTRAINT "Comment_authorId_fkey";

-- AlterTable
ALTER TABLE "CommentOnComment" DROP COLUMN "commentor",
ADD COLUMN     "authorId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "_CommentOnCommentToLikecomments" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CommentOnCommentToLikecomments_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CommentOnCommentToLikelesscomments" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CommentOnCommentToLikelesscomments_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CommentOnCommentToLikecomments_B_index" ON "_CommentOnCommentToLikecomments"("B");

-- CreateIndex
CREATE INDEX "_CommentOnCommentToLikelesscomments_B_index" ON "_CommentOnCommentToLikelesscomments"("B");

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommentOnComment" ADD CONSTRAINT "CommentOnComment_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CommentOnCommentToLikecomments" ADD CONSTRAINT "_CommentOnCommentToLikecomments_A_fkey" FOREIGN KEY ("A") REFERENCES "CommentOnComment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CommentOnCommentToLikecomments" ADD CONSTRAINT "_CommentOnCommentToLikecomments_B_fkey" FOREIGN KEY ("B") REFERENCES "Likecomments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CommentOnCommentToLikelesscomments" ADD CONSTRAINT "_CommentOnCommentToLikelesscomments_A_fkey" FOREIGN KEY ("A") REFERENCES "CommentOnComment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CommentOnCommentToLikelesscomments" ADD CONSTRAINT "_CommentOnCommentToLikelesscomments_B_fkey" FOREIGN KEY ("B") REFERENCES "Likelesscomments"("id") ON DELETE CASCADE ON UPDATE CASCADE;
