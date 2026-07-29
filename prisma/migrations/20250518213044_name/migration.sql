-- CreateTable
CREATE TABLE "Likes" (
    "id" SERIAL NOT NULL,
    "likecount" INTEGER NOT NULL,
    "postId" INTEGER NOT NULL,

    CONSTRAINT "Likes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Likecomments" (
    "id" SERIAL NOT NULL,
    "likecount" INTEGER NOT NULL,
    "commentId" INTEGER NOT NULL,

    CONSTRAINT "Likecomments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Likes" ADD CONSTRAINT "Likes_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Likecomments" ADD CONSTRAINT "Likecomments_commentId_fkey" FOREIGN KEY ("commentId") REFERENCES "Comment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
