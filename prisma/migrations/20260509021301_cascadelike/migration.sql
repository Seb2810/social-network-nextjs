-- DropForeignKey
ALTER TABLE "Likecomments" DROP CONSTRAINT "Likecomments_commentId_fkey";

-- DropForeignKey
ALTER TABLE "Likelesscomments" DROP CONSTRAINT "Likelesscomments_commentId_fkey";

-- DropForeignKey
ALTER TABLE "Likes" DROP CONSTRAINT "Likes_postId_fkey";

-- AddForeignKey
ALTER TABLE "Likes" ADD CONSTRAINT "Likes_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Likecomments" ADD CONSTRAINT "Likecomments_commentId_fkey" FOREIGN KEY ("commentId") REFERENCES "Comment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Likelesscomments" ADD CONSTRAINT "Likelesscomments_commentId_fkey" FOREIGN KEY ("commentId") REFERENCES "Comment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
