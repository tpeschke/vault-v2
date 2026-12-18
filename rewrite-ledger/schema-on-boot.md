# Schema on boot
status: accepted   date: 2026-10-03

Decision: The v2 server applies a small idempotent schema script before `listen`. No new migration package. Fail closed: if the script errors, do not start the HTTP server.

Why: T-013/T-014 recorded DDL in `backupTables/page1.sql` but nothing applied it. View then crashed on a missing `descriptions` key. A boot script keeps live postgres matched to the code.

Constraints it imposes:
- One module next to the existing pool (`backend/server/db/ensureSchema.ts`). Call it from `vault.ts` before `app.listen`.
- Use the existing `query()` helper. No `node-pg-migrate` or other new dependency.
- Every statement is safe to re-run: `ADD COLUMN IF NOT EXISTS`; `CREATE TABLE IF NOT EXISTS`; table renames guarded by `information_schema` (Postgres folds unquoted names to lowercase).
- Patches this script owns: `v2currentEmotions` child table; drop `v2BasicCharacteristics.currentEmotions` after copying leftover varchar values into rank 0; `v2convictions` → `v2descriptions`; suite description tables empathize/lecture/tempt → influence/inform/inspire; `v2Favor.divineRelationship varchar(500)` (`ADD COLUMN IF NOT EXISTS`); `v2descriptions.label varchar(500)` (copy `value` into `label`, then drop `value`); `v2descriptions.attackEmotion` / `defenseEmotion` varchar(25) (`ADD COLUMN IF NOT EXISTS`); `v2BasicCharacteristics.pageID` (`ADD COLUMN IF NOT EXISTS`; copy `characterid` into `pageID` where `pageID` is null; unique on `pageID`; insert a default row for each page-type-1 `v2CharacterPages.id` that has none). Fail closed if `pageID` is still missing after the patch. Drop a unique constraint or unique index that is **only** `v2CharacterPages.characterid` (several type-1 pages per character; `add-page-type-1.md`). Do not drop `id` PK or a composite unique. Fail closed if a characterid-only unique remains. Snapshot `backupTables/basicData.sql` already has no such unique. Page-type-2 tables (`v2Page2Basics`, `v2GeneralSkillSuites`, `v2AdvancedGeneralSkills`, `v2CombatSkillSuites`, `v2AdvancedCombatSkills`) via `CREATE TABLE IF NOT EXISTS` plus `backupTables/page2.sql` in the same change (`page2-view.md`). `v2Page2Basics.generalSkillNotes` / `combatSkillNotes` `text` (`ADD COLUMN IF NOT EXISTS`). Do not insert `v2CharacterPages` type-2 rows for existing characters. Page-type-3 tables (`v2Page3Basics`, `v2Page3Relationships`, `v2Page3Gear`) via `CREATE TABLE IF NOT EXISTS` plus `backupTables/page3.sql` (`page3-view.md`). `v2Page3Basics.contacts` is `text` (`ADD COLUMN IF NOT EXISTS`, default `''`). If `v2Page3Contacts` exists, copy non-empty `value`s into that column (`string_agg` with newlines, ordered by `index`, `id`; only where `contacts` is null or `''`; insert a basics row when contact rows have no basics row), then `DROP TABLE`. Do not recreate `v2Page3Contacts`. Do not insert `v2CharacterPages` type-3 rows for existing characters.
- If both `v2convictions` and `v2descriptions` exist, drop the empty T-014 `v2descriptions`, then rename `v2convictions`.
- Keep `rank` on the renamed descriptions table (player-facing number, not list order).
- Update `backupTables/page1.sql` in the same change as each page-1 rename so the snapshot matches live names. Page-type-2 snapshot is `backupTables/page2.sql` (`page2-view.md`). Page-type-3 snapshot is `backupTables/page3.sql` (`page3-view.md`). Page-type-4 snapshot is `backupTables/page4.sql` (`page4-view.md`).
- Page-type-4 table `v2Page4Notes` (`pageID` unique, `scene` text default `''`, `name varchar(500)` default `''`) via `CREATE TABLE IF NOT EXISTS` plus that snapshot (`page4-view.md`). Existing DBs get `name` via `ADD COLUMN IF NOT EXISTS`. Do not insert type-4 page rows for existing characters. Do not backfill a name string other than the column default `''`.
- Safehouse tables (`safehouses`, `safehousePages`, `safehousePage1`, `safehousePage1Functions`, `safehousePage2`, `safehousePage2Income`, `safehousePage2Healing`, `safehousePage3`, `safehousePage3Healing`, `safehousePage3Resources`, `safehousePage4`) via `CREATE TABLE IF NOT EXISTS` plus `backend/server/safehouse/safehouse.sql` (`safehouse.md`, `safehouse-damage-healing.md`, `safehouse-stress-healing.md`, `safehouse-notes.md`). `safehousePage2.healingSource` stays and is not the input. `safehousePage3` / healing / resources children are Stress Healing. `safehousePage4` is unique `pageID`, `scene text` default `''`, and `name varchar(500)` default `''` (General Notes). Existing DBs get `name` via `ADD COLUMN IF NOT EXISTS`. Do not insert safehouse rows for existing users. Do not insert type-2, type-3, or type-4 pages for safehouses that already exist. Do not insert income rows. Do not insert healing rows. Do not add a character foreign key column on `safehouses`. Character→safehouse links: `v2Page5SafehouseLink` (`pageID` unique, `safehouseID` references `safehouses`) plus `backupTables/page5.sql` (`character-safehouse-link.md`). Do not insert type-5 pages for existing characters.
- Clan tables (`clans`, `clanPages`, `clanPage1`, `clanPage1Gifts`, `clanPage1Kith`, `clanPage1Kin`, `clanPage2`) via `CREATE TABLE IF NOT EXISTS` plus `backend/server/clan/clan.sql` (`clan.md`). `clanPage1.treasury` is `text` default `''`. `clanPage1.sigil` is `text` default `''` (Notes-shaped scene JSON; `clan-sigil.md`); existing DBs get it via `add column if not exists`. `clanPage2` also has `name varchar(500)` default `''`; existing DBs get it via `ADD COLUMN IF NOT EXISTS`. Do not insert clan rows for existing users. Do not add a character foreign key column on `clans`. Character→clan links: `v2Page6ClanLink` (`pageID` unique, `clanID` references `clans`) plus `backupTables/page6.sql` (`character-clan-link.md`). Do not insert type-6 pages for existing characters.
- Update `backupTables/page1.sql` in the same change as each page-1 rename so the snapshot matches live names. Page-type-2 snapshot is `backupTables/page2.sql` (`page2-view.md`). Page-type-3 snapshot is `backupTables/page3.sql` (`page3-view.md`).
- Textarea trim: `textarea-limits.md`. This script trims stored textarea strings to their caps. `v2Page3Basics.contacts` stays `text`. Skip a statement when the table or column is absent. Do not add a second migration path.
- Quarter Mastering gear size is `'S'` for `qm1`–`qm15`. The boot script updates existing `v2Page3Gear` rows. Idempotent. The cell rule and the slot list stay on `page3-view.md`. `backupTables/page3.sql` stays the table snapshot.

Rejected:
- `node-pg-migrate` / a versioned history table (four renames and one column).
- Applying DDL only by hand.

Revised 2026-12-13 (`safehouse-notes.md`):
- Safehouse boot tables stop at Stress Healing page-3 children — **revised**: also `safehousePage4`. No type-4 page backfill.

Revised 2026-12-12 (`safehouse-damage-healing.md`, healing rows):
- `healingSource` is the left input — **revised**: the column stays and is not read. Child `safehousePage2Healing`, 29 slots, no insert.

Revised 2026-11-02 (`safehouse-damage-healing.md`, healing chart):
- `safehousePage2` is `npcs` and `resources` only — **revised**: `ADD COLUMN IF NOT EXISTS healingSource text`. Child `safehousePage2Income`. No income backfill. No type-2 page backfill.

Revised 2026-11-02 (`safehouse-damage-healing.md`):
- Safehouse boot tables stop at `safehousePage1Functions` — **revised**: also `safehousePage2`. No type-2 page backfill.

Revised 2026-12-16 (`clan.md`, `character-clan-link.md`):
- Boot tables stop at safehouse + page5 — **revised**: also clan tables and `v2Page6ClanLink`. No clan or type-6 backfill. No FK on `clans`; FK is on the link child.

Revised 2026-12-14 (`character-safehouse-link.md`):
- “Do not add a character foreign key” — **revised**: no FK on `safehouses`; `v2Page5SafehouseLink.safehouseID` → `safehouses` is allowed. No type-5 backfill.

Revised 2026-11-01 (`safehouse.md`):
- Boot patches stopped at character page type 4 — **revised**: also `safehouses`, `safehousePages`, `safehousePage1`, `safehousePage1Functions`, snapshotted at `backend/server/safehouse/safehouse.sql`. No character foreign key on `safehouses`. No backfill.

Revised 2026-10-30 (`page4-view.md`):
- Boot patches stopped at page type 3 — **revised**: `v2Page4Notes` plus `backupTables/page4.sql`. No type-4 backfill.

Revised 2026-10-28 (`page3-view.md` Contacts string):
- Page-type-3 tables include `v2Page3Contacts` — **revised**: `contacts text` on `v2Page3Basics`. Copy then drop `v2Page3Contacts`. Do not recreate it.

Touches: `backend/server/db/` (unindexed); `backend/server/vault.ts` (unindexed); `backend/server/v2/backupTables/page1.sql` (unindexed); `backend/server/v2/backupTables/page2.sql`; `backend/server/v2/backupTables/page3.sql`; `backend/server/v2/backupTables/page4.sql`
TODOs: T-017, T-018, T-022, T-036 (done); Descriptions columns: T-041 (done); basics pageID: T-055 (done); pages characterid unique: T-068 (done); page type 2 tables: T-077 (done); leftover notes columns: T-094 (done); page type 3 tables: T-101 (done); contacts string: T-113 (done); page type 4 table: T-135; safehouse tables: T-159; safehouse page type 3: T-196; safehousePage3Resources: T-206 (done; `safehouse-stress-healing.md`)
Revised 2026-10-30 (`page3-view.md` Quarter Mastering size):
- Boot patches are schema, the contacts copy, and the textarea trim — **revised**: also set `v2Page3Gear.size` to `'S'` for `qm1`–`qm15`.
- `page3.sql` changes in the same change as a page-3 schema edit — **retained**. This size write is not a schema edit.

Touches: `backend/server/db/` (unindexed); `backend/server/vault.ts` (unindexed); `backend/server/v2/backupTables/page1.sql` (unindexed); `backend/server/v2/backupTables/page2.sql`; `backend/server/v2/backupTables/page3.sql`
TODOs: T-017, T-018, T-022, T-036 (done); Descriptions columns: T-041 (done); basics pageID: T-055 (done); pages characterid unique: T-068 (done); page type 2 tables: T-077 (done); leftover notes columns: T-094 (done); page type 3 tables: T-101 (done); contacts string: T-113 (done); textarea trim: T-136; Quarter Mastering size `'S'`: T-140 (done)
