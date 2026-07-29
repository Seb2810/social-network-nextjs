/*
  Warnings:

  - You are about to drop the `_CommentOnCommentToLikecomments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CommentOnCommentToLikelesscomments` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_CommentOnCommentToLikecomments" DROP CONSTRAINT "_CommentOnCommentToLikecomments_A_fkey";

-- DropForeignKey
ALTER TABLE "_CommentOnCommentToLikecomments" DROP CONSTRAINT "_CommentOnCommentToLikecomments_B_fkey";

-- DropForeignKey
ALTER TABLE "_CommentOnCommentToLikelesscomments" DROP CONSTRAINT "_CommentOnCommentToLikelesscomments_A_fkey";

-- DropForeignKey
ALTER TABLE "_CommentOnCommentToLikelesscomments" DROP CONSTRAINT "_CommentOnCommentToLikelesscomments_B_fkey";

-- DropTable
DROP TABLE "_CommentOnCommentToLikecomments";

-- DropTable
DROP TABLE "_CommentOnCommentToLikelesscomments";
