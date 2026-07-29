-- CreateTable
CREATE TABLE "Likeless" (
    "id" SERIAL NOT NULL,
    "likeless" INTEGER NOT NULL DEFAULT 0,
    "postId" INTEGER NOT NULL,

    CONSTRAINT "Likeless_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Likeless_postId_key" ON "Likeless"("postId");

-- AddForeignKey
ALTER TABLE "Likeless" ADD CONSTRAINT "Likeless_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
