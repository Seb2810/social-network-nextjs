/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `Conversation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `Conversation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Conversation" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Conversation_key_key" ON "Conversation"("key");
