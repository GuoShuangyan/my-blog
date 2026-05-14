-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_content_types" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "mode" TEXT NOT NULL DEFAULT 'article'
);
INSERT INTO "new_content_types" ("id", "name", "slug") SELECT "id", "name", "slug" FROM "content_types";
DROP TABLE "content_types";
ALTER TABLE "new_content_types" RENAME TO "content_types";
CREATE UNIQUE INDEX "content_types_name_key" ON "content_types"("name");
CREATE UNIQUE INDEX "content_types_slug_key" ON "content_types"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
