-- CreateEnum
CREATE TYPE "MenuRole" AS ENUM ('ADMIN', 'MEMBER');

-- CreateTable
CREATE TABLE "Title" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "role" "MenuRole" NOT NULL DEFAULT 'ADMIN',

    CONSTRAINT "Title_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MenuTitle" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "icon" TEXT,
    "role" "MenuRole" NOT NULL DEFAULT 'ADMIN',

    CONSTRAINT "MenuTitle_pkey" PRIMARY KEY ("id")
);
