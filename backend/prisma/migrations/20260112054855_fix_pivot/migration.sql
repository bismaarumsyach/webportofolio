/*
  Warnings:

  - You are about to drop the column `id` on the `ProjectSkill` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ProjectSkill" (
    "projectId" INTEGER NOT NULL,
    "skillId" INTEGER NOT NULL,

    PRIMARY KEY ("projectId", "skillId"),
    CONSTRAINT "ProjectSkill_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "ProjectSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_ProjectSkill" ("projectId", "skillId") SELECT "projectId", "skillId" FROM "ProjectSkill";
DROP TABLE "ProjectSkill";
ALTER TABLE "new_ProjectSkill" RENAME TO "ProjectSkill";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
