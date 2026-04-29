/*
  Warnings:

  - Added the required column `author` to the `todos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `priceRequest` to the `todos` table without a default value. This is not possible if the table is not empty.
  - Made the column `description` on table `todos` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "todos" ADD COLUMN     "author" TEXT NOT NULL,
ADD COLUMN     "priceRequest" INTEGER NOT NULL,
ALTER COLUMN "description" SET NOT NULL;
