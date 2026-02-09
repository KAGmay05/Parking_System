/*
  Warnings:

  - You are about to drop the column `matricule` on the `Vehicule` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[plate]` on the table `Vehicule` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `plate` to the `Vehicule` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Vehicule_matricule_key";

-- AlterTable
ALTER TABLE "Vehicule" DROP COLUMN "matricule",
ADD COLUMN     "plate" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Vehicule_plate_key" ON "Vehicule"("plate");
