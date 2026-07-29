-- CreateTable
CREATE TABLE "Likelesscomments" (
    "id" SERIAL NOT NULL,
    "likeless" INTEGER NOT NULL DEFAULT 0,
    "commentId" INTEGER NOT NULL,

    CONSTRAINT "Likelesscomments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Likelesscomments" ADD CONSTRAINT "Likelesscomments_commentId_fkey" FOREIGN KEY ("commentId") REFERENCES "Comment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
