# Safehouse Damage Healing page
status: accepted   date: 2026-11-02

Decision: Safehouse page type 2 is the Damage Healing sheet, and its body is page 2 of the Safehouse template. `pageTypeID` 2 in `safehousePages`. It is not a character `pageTypeID` and it is not page 3 of that PDF. The card stays the safehouse page (letter box, `v2` type, gutter, save, download). Top to bottom the regions are the printed healing chart, then **NPCs** beside **Income Sources**, with **Resources** in the chart’s lower right. The only healing input is one play-time string in the left column. The hour text is printed. Income is 14 rows and inserts like a Function. A new safehouse gets one type 2 at index 1. `/s/blank` shows it after Functions. Existing safehouses are not given a type 2.

Why: The designer refused a second page type copied from the PDF, then named this page, then on 2026-11-02 asked where the healing times and Income Sources were. The answers that day: the input is the left; do the PDF; 14 income rows and yes they insert; Stress Healing, Item Treasury, and Additional Notes stay off this page; NPCs and Resources use the bands that remain. “The input” is one string, not a field on every hour and not a field per row.

Constraints it imposes:
- Canonical for this page. Functions stays `safehouse.md`. No wordmark, Functions header, or Functions footer on this card. No second copy of Safehouse Name, Location, or C Rank Limit. Do not add Stress Healing, Item Treasury, or Additional Notes.
- Root `.page.card.page-type-safehouse-damage` inside the existing `safehouse-shell` (that shell already has class `v2`). Border box stays 816×1056 (`v2-page-type.md`). Do not set `page-type-safehouse` on this card. Do not grow the box. Do not shrink Functions. Row pitch 17.38px. If the border box is not 816×1056, stop and report. Do not pick another band count.
- Title, centered, chrome: **Damage Healing**. Not the wordmark.
- Chart under the title. Five columns, proportion `1.2fr 1fr 1fr 1fr 1fr` (column 1 is the wide one on the template). Two chrome header rows: `2 Weeks +` | `1 Week +` | `1 Week +` | `1 Week +` | `1 Week +`, then `6 Days +` **Healing Source** | `6 Days +` **Healing** | `2 Days +` **Healing** | `1 Day +` **Healing** | `0 Days +` **Healing**. Body is 35 rows. Empty cells stay empty. Text is chrome, not stored, not an input:

```
24 Hours | 24 Hours | 24 Hours | 24 Hours | 24 Hours
18 Hours | 21 Hours | 23 Hours | 23 Hours | 23 Hours
12 Hours | 18 Hours | 22 Hours | 22 Hours | 22 Hours
6 Hours | 15 Hours | 21 Hours | 21 Hours | 21 Hours
5 Days + | 12 Hours | 20 Hours | 20 Hours | 20 Hours
24 Hours | 9 Hours | 19 Hours | 19 Hours | 19 Hours
18 Hours | 6 Hours | 18 Hours | 18 Hours | 18 Hours
12 Hours | 3 Hours | 17 Hours | 17 Hours | 17 Hours
6 Hours | 5 Days + | 16 Hours | 16 Hours | 16 Hours
4 Days + | 24 Hours | 15 Hours | 15 Hours | 15 Hours
24 Hours | 21 Hours | 14 Hours | 14 Hours | 14 Hours
18 Hours | 18 Hours | 13 Hours | 13 Hours | 13 Hours
12 Hours | 15 Hours | 12 Hours | 12 Hours | 12 Hours
6 Hours | 12 Hours | 11 Hours | 11 Hours | 11 Hours
3 Days + | 9 Hours | 10 Hours | 10 Hours | 10 Hours
24 Hours | 6 Hours | 9 Hours | 9 Hours | 9 Hours
18 Hours | 3 Hours | 8 Hours | 8 Hours | 8 Hours
12 Hours | 4 Days + | 7 Hours | 7 Hours | 7 Hours
6 Hours | 24 Hours | 6 Hours | 6 Hours | 6 Hours
2 Days + | 21 Hours | 5 Hours | 5 Hours | 5 Hours
24 Hours | 18 Hours | 4 Hours | 4 Hours | 4 Hours
18 Hours | 15 Hours | 3 Hours | 3 Hours | 3 Hours
12 Hours | 12 Hours | 2 Hours | 2 Hours | 2 Hours
6 Hours | 9 Hours | 1 Hour | 1 Hour | 1 Hour
1 Day + | 6 Hours |  |  | 
24 Hours | 3 Hours |  |  | 
18 Hours | 3 Days + |  |  | 
12 Hours | 24 Hours |  |  | 
6 Hours | 21 Hours |  |  | 
0 Days + | 18 Hours |  |  | 
24 Hours | 15 Hours |  |  | 
18 Hours | 12 Hours |  |  | 
12 Hours | 9 Hours |  |  | 
6 Hours | 6 Hours |  |  | 
 | 3 Hours |  |  | 
```

- The input is the left column only. One play-time textarea in column 1, left of that column’s printed hours, spanning the 35 body rows. Day labels in that column stay printed and readable. Columns 2–5 have no input. The string is `healingSource`, column `text`, cap 1350 (`textarea-limits.md`), key `textareaCaps.safehouseHealingSource`. Attribute `safehouseHealingSource`. Always a textarea. Blank is read-only and does not POST. Blur POSTs when `pageID > 0`, the viewer owns the safehouse, and Edit is off. While editing, blur does not POST; full Save writes the string. Do not give this textarea `.safehouse-damage-notes`, or the PDF stripe painter will cover the chart.
- **Resources** occupies columns 3–5 from body row 26 through row 35 (the ten rows after the five-column block; row 25’s right side stays empty). Heading **Resources**, then one textarea `calc(8 * 17.38px)` min and max. Abilities zebra, first band white, `#fff` / `#f3f3f3`, `background-attachment: local`, text 15px, line-height 1.2, `overflow: hidden`, no scroll, no grow. Cap 1350, key `textareaCaps.safehouseResources`. Washes stay the Contacts washes already on this page.
- Bottom, side by side, the page’s existing half split (`calc(50% - 7.5px)`, 15px gap): **NPCs** and **Income Sources**. The two headings share one row. NPCs textarea min and max `calc(15 * 17.38px)`, same zebra, cap, and washes. Key `textareaCaps.safehouseNpcs`. Do not use 57.
- **Income Sources** is a row list on the Functions pattern, not an Abilities pane. Cap 14 (`SAFEHOUSE_INCOME_CAP`). Column heads **Source**, **Amount**, **Last Accounting**. Three strings, each max 500, the function-name limit, not 1350. Amount is text (`1d4! cc`), not a number. No rank, no ruin flag, no roll, no product. Insert row while `length < 14`, then leftover pads, same as `Functions.tsx`. Insert, cell blur, and delete-when-empty follow `insertFunction` / `blurFunctionCell` / the empty-row delete. Play-time when Edit is off. While editing, local until Save. Blank is read-only and does not POST.
- Store: `safehousePage2` gains `healingSource text not null default ''`. Child `safehousePage2Income` (`id` serial, `pageID`, `source varchar(500)`, `amount varchar(500)`, `lastAccounting varchar(500)`, `index`). Applied from `ensureSchema` `createSafehouseTables` and `backend/server/safehouse/safehouse.sql` (`schema-on-boot.md`). `ADD COLUMN IF NOT EXISTS` for `healingSource`, because the table may already exist. Do not insert type-2 pages for safehouses that lack one. Do not insert income rows for existing pages. A type-2 page that already exists reads `''` and an empty list.
- Create still inserts type 1 at index 0 and type 2 at index 1, and one `safehousePage2` row. No income insert. A failed insert still runs the partial delete, which also deletes `safehousePage2Income` before `safehousePage2`.
- View: `pageTypeID` 2 assembles `{ type: 2, pageID, healingSource, npcs, resources, income }`. `income` is `{ id, key?, source, amount, lastAccounting }[]` ordered by `index`. A missing `safehousePage2` row is empty strings and `income: []`, not `type: 404`.
- Save: a posted type 2 writes `healingSource`, `npcs`, `resources`, and the income rows. `pageID <= 0` inserts the page, the `safehousePage2` row, and the income rows. `pageID > 0` updates that page’s index and those strings only when the row is `pageTypeID` 2 for this safehouse, then inserts, updates, and deletes income the way Functions rows already do. Over 1350 on any of the three textareas, or over 500 on an income string, responds `{ message: 'Text is too long' }` and does not write that page. Omitted persisted type-2 ids delete income, then `safehousePage2`, then that `safehousePages` row. A list with no type 1 is still refused. A list with no type 2 is allowed.
- Field POST: `safehouseHealingSource` updates that one column on a type-2 page of this safehouse. Income attributes update one column, or insert, or delete, and only a type-2 page of this safehouse. Over cap: `{ success: false, message: 'Text is too long' }`, no write. Function and footer attributes still require `pageTypeID` 1. `safehouseNpcs` and `safehouseResources` still require type 2.
- Gutter unchanged: **+ Functions**, then **+ Damage Healing**, far-right `fa-rotate-left`. Cap 15 unchanged. Do not add either label to the character gutter.
- Download: every `.safehouse-shell .page` is one letter page. The chart and the income inputs are text, so the existing field copy paints them. The two notes keep `.safehouse-damage-notes > .character-value` so `downloadSafehouse.ts` still paints their bands. Do not paint the chart. Do not edit `downloadCharacter.ts`.

Rejected:
- A field on every hour, or one input per chart row.
- Stacking the chart, then full-width notes, then income. The template’s overlap stands.
- Stress Healing, Item Treasury, or Additional Notes on this page.
- The 57-band notes boxes.
- Putting **NPCs**, **Resources**, or **Income Sources** on the Functions page.
- Backfilling type 2 onto safehouses that do not have it.
- Importing `NotesPanes` or `Functions.tsx`.
- A wordmark, Functions header, or Functions footer on this card.
- A character gutter label, or a character `pageTypeID`.

Touches: `app/src/pages/safehouse/`; `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; `00-START-HERE.yaml`
TODOs: T-179–T-182; T-183–T-185

Revised 2026-11-02 (healing times and Income Sources):
- “The body is NPCs and Resources” — **revised**: the template’s page-2 regions. Those two notes stay, and they use the bands that remain.
- Both notes `calc(57 * 17.38px)` — **revised**: Resources `calc(8 * 17.38px)`, NPCs `calc(15 * 17.38px)`.
- “No row list for these two strings” — **retained** for NPCs and Resources. Income is its own list.
- “Rejected: a page type whose layout is the uploaded PDF’s second page” — **revised**: this card is that page’s regions. It is still not a character page type, and page 3 stays out.
