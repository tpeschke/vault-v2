# Safehouse Damage Healing page
status: accepted   date: 2026-11-02

Decision: Safehouse page type 2 is the Damage Healing sheet, and its body is page 2 of the Safehouse template. `pageTypeID` 2 in `safehousePages`. It is not a character `pageTypeID` and it is not page 3 of that PDF. The card stays the safehouse page (letter box, `v2` type, gutter, save, download). Top to bottom the regions are the printed healing chart, then **NPCs** beside **Income Sources**, with **Additional Notes** in the chart’s lower right. The chart is cells. A day label is a heading and has no input. Resources covers columns 3–5 of body indexes 25–34, and those cells have no input. Every other body cell has one play-time input, capped at 500, stored as its own child row. That is 136 inputs. Each input stays inside its 17.38px row at 15px, the same ink as a Function row. The hour text is printed. Income is 16 rows and inserts like a Function. The Additional Notes box still covers columns 3–5 from body row 26. Its heading and writing area have a 15px top and left margin, and the writing area has a 15px bottom margin. The chart does not show in that margin. Its heading is the same 24px bar as NPCs, and its writing area is 9 bands. The stored field stays `resources`. NPCs are 17 bands. A new safehouse gets one type 2 at index 1. `/s/blank` shows it after Functions. Existing safehouses are not given a type 2.

Why: The designer refused a second page type copied from the PDF, then named this page, then on 2026-11-02 asked where the healing times and Income Sources were. The answers that day: the input is the left; do the PDF; 14 income rows and yes they insert; Stress Healing, Item Treasury, and Additional Notes stay off this page; NPCs and Resources use the bands that remain. On 2026-12-12 the designer corrected the left input: the lines are rows in styling and in function. Day rows are headings. The inputs are child rows. The cap is 500. The same day, the input was painting past its row, and the other columns had no fields. The answers: the field stays inside the 17.38px row at 15px, and the other columns are inputs. On 2026-12-13 the designer asked for a 15px top and left margin on Resources, two more Resources rows, and three more rows on NPCs and Income. Those rows pass the letter box while the Resources heading stays 24px. The answer: shrink that bar to one row and move the block down. Do not drop the rows, and do not grow the box.

Constraints it imposes:
- Canonical for this page. Functions stays `safehouse.md`. Stress Healing is `safehouse-stress-healing.md`. No wordmark, Functions header, or Functions footer on this card. No second copy of Safehouse Name, Location, or C Rank Limit. Do not add Stress Healing or Item Treasury on this card. Do not add a second notes box. The lower-right box is headed **Additional Notes** and still stores `resources`.
- Root `.page.card.page-type-safehouse-damage` inside the existing `safehouse-shell` (that shell already has class `v2`). Border box stays 816×1056 (`v2-page-type.md`). Do not set `page-type-safehouse` on this card. Do not grow the box. Do not shrink Functions. Row pitch 17.38px. If the border box is not 816×1056, stop and report. Do not pick another band count.
- Title, centered, chrome: **Damage Healing**. Not the wordmark.
- Chart under the title. Five columns, proportion `1.2fr 1fr 1fr 1fr 1fr` (column 1 is the wide one on the template). Two chrome header rows: `2 Weeks +` | `1 Week +` | `1 Week +` | `1 Week +` | `1 Week +`, then `6 Days +` **Healing Source** | `6 Days +` **Healing** | `2 Days +` **Healing** | `1 Day +` **Healing** | `0 Days +` **Healing**. Body is 35 rows. Printed text is chrome, not stored. An empty printed cell that is a legal input still has an input:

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

- Each of the 35 body lines is a row: height 17.38px, five columns `1.2fr 1fr 1fr 1fr 1fr`, a `#bdbdbd` rule between columns, the same rule Functions and Income use. First body row white, even body rows `#f3f3f3`. Heading rows take that same stripe. The second chrome header row is filled `#f3f3f3` across all five columns. The first chrome header row is not filled. Printed hour and day text stays 11px so the label fits the row. Do not paint these bands with the notes gradient, and do not add them to the PDF stripe selector. A solid row background is enough.
- A day label is a heading cell, not a field. Column 1 (0-based column 0), body indexes 4, 9, 14, 19, 24, and 29: `5 Days +`, `4 Days +`, `3 Days +`, `2 Days +`, `1 Day +`, `0 Days +`. Column 2 (column 1), body indexes 8, 17, and 26: `5 Days +`, `4 Days +`, `3 Days +`. No input in a heading cell. A heading in one column does not clear the other columns of that row.
- Resources covers columns 3–5 (columns 2, 3, and 4) of body indexes 25–34. Those 30 cells have no input. The box starts at the top of index 25 and at the column-3 edge, so the chart under it stays covered. The heading and the writing area have `margin-top: 15px` and `margin-left: 15px`. That margin is the box’s own white. It is not a gap of healing rows. The printed hour text under that pane stays. Body index 24, columns 2–4, is the empty right side above Resources, and those three cells are inputs.
- Every other body cell is one single-line `input.character-value`, left of that cell’s printed text. `isSafehouseHealingCell(index, column)` is that rule, and `SAFEHOUSE_HEALING_CELLS` is 136. The printed text stays readable. The input’s border box is the row’s 17.38px and does not grow the row or paint over the next row. Text 15px, the same as a Function row. It is not a textarea and it is not inside `.safehouse-damage-notes`. Blank is read-only and does not POST. Otherwise blur writes that one cell when `pageID > 0`, the viewer owns the safehouse, and Edit is off. While editing, the change stays local until Save. Cap 500 (`SAFEHOUSE_FUNCTION_TEXT_MAX`). Not 1350. Not `textareaCaps`. The stored `index` is the body row, 0 through 34. The stored `column` is 0 through 4. Not a slot that skips headings.
- **Resources** sits on columns 3–5. Its top is `calc(25 * 17.38px)` and its left is `calc(100% * 2.2 / 5.2)`. Do not add 15px to either offset. Heading **Additional Notes** is the same bar as NPCs: 16px HamletOrNot, 4px padding, 24px tall. Do not set its height to 17.38px, and do not clip it. It keeps `margin: 15px 0 0 15px`. Do not shrink the NPC or Income headings. The textarea has the same 15px left margin, `margin-bottom: 15px`, width `calc(100% - 15px)`, and min and max `calc(9 * 17.38px)`. The overlay height is `calc(9 * 17.38px + 54px)`, the top margin plus the 24px heading plus the writing area plus the bottom margin. Abilities zebra, first band white, `#fff` / `#f3f3f3`, `background-attachment: local`, text 15px, line-height 1.2, `overflow: hidden`, no scroll, no grow. Cap 1350, key `textareaCaps.safehouseResources`. Washes stay the Contacts washes already on this page.
- The block hangs 36.62px past the chart. `.safehouse-damage-bottom` uses that as `margin-top`, so NPCs and Income start below the block. Do not leave the 4px gap.
- Bottom, side by side, the page’s existing half split (`calc(50% - 7.5px)`, 15px gap): **NPCs** and **Income Sources**. The two headings share one row and stay 24px. NPCs textarea min and max `calc(17 * 17.38px)`, same zebra, cap, and washes. Key `textareaCaps.safehouseNpcs`. Do not use 57.
- **Income Sources** is a row list on the Functions pattern, not an Abilities pane. Cap 16 (`SAFEHOUSE_INCOME_CAP`). Column heads **Source**, **Amount**, **Last Accounting**. Three strings, each max 500, the function-name limit, not 1350. Amount is text (`1d4! cc`), not a number. No rank, no ruin flag, no roll, no product. Insert row while `length < 16`, then leftover pads, same as `Functions.tsx`. Insert, cell blur, and delete-when-empty follow `insertFunction` / `blurFunctionCell` / the empty-row delete. Play-time when Edit is off. While editing, local until Save. Blank is read-only and does not POST. The server does not count income rows. Do not add that check.
- Store: `healingSource` stays on `safehousePage2` and is not the input. Do not read it, write it, or copy it into a cell. Child `safehousePage2Healing` (`id` serial, `pageID`, `value varchar(500) not null default ''`, `index`, `chartColumn`). `index` is the body row, 0 through 34. `chartColumn` is 0 through 4. The payload name of that column is `column`. Child `safehousePage2Income` is unchanged. Applied from `ensureSchema` `createSafehouseTables` and `backend/server/safehouse/safehouse.sql` (`schema-on-boot.md`). Add `chartColumn` when the table already exists. Do not insert type-2 pages for safehouses that lack one. Do not insert healing rows. Do not insert income rows. Do not renumber an old slot index of 0 through 28 into a body row. A row with no `chartColumn` is not a cell. A type-2 page that already exists reads an empty cell where none is stored, and an empty income list.
- Create still inserts type 1 at index 0 and type 2 at index 1, and one `safehousePage2` row. No healing insert. No income insert. A failed insert still runs the partial delete, which deletes `safehousePage2Healing` and `safehousePage2Income` before `safehousePage2`.
- View: `pageTypeID` 2 assembles `{ type: 2, pageID, npcs, resources, healing, income }`. `healing` is `{ id, index, column, value }[]` for stored legal cells only, ordered by `index`, then `column`. A missing cell is an empty input, not a missing page. A stored row whose pair is not a legal cell is omitted. A null `chartColumn` is omitted. Do not pass it through `Number`. `Number(null)` is 0, and that would show the old column-1 slot as Healing Source. `income` is unchanged. A missing `safehousePage2` row is empty strings, `healing: []`, and `income: []`, not `type: 404`. There is no `healingSource` on the payload.
- Save: a posted type 2 writes `npcs`, `resources`, `healing`, and the income rows. It does not write `healingSource`. `healing` must be 136 items, one for each legal cell, each pair once. Any other length or pair is `{ message: 'Could not save all sheets' }` and does not write that page. A value over 500 is `{ message: 'Text is too long' }` and does not write that page. An empty value deletes that cell’s row if one exists. A non-empty value updates the row at that pair, or inserts one. Rows for that page whose pair is not in the posted set are deleted, including a row with no `chartColumn`. Income is unchanged. `pageID <= 0` inserts the page and the `safehousePage2` row, then the healing and income rows. `pageID > 0` updates that page only when it is `pageTypeID` 2 for this safehouse. Omitted persisted type-2 ids delete healing, then income, then `safehousePage2`, then that `safehousePages` row. A list with no type 1 is still refused. A list with no type 2 is allowed.
- Field POST: `safehouseHealingRow` takes `{ index, column, value }` and only a type-2 page of this safehouse. The pair must be a legal cell. Over 500 returns `{ success: false, message: 'Text is too long' }` and does not write. An empty value deletes that cell. A non-empty value upserts that cell and returns `{ success: true, id }`. `where chartColumn = 0` does not match a null `chartColumn`, so the upsert does not replace an old slot row. After that write succeeds, delete every row for that page whose `chartColumn` is null. Do not renumber the old `index` into a body row. `safehouseHealingSource` is not an attribute. Income attributes are unchanged. Function and footer attributes still require `pageTypeID` 1. `safehouseNpcs` and `safehouseResources` still require type 2.
- Gutter unchanged: **+ Functions**, then **+ Damage Healing**, far-right `fa-rotate-left`. Cap 15 unchanged. Do not add either label to the character gutter.
- Download: every `.safehouse-shell .page` is one letter page. The chart and the income inputs are text, so the existing field copy paints them. The two notes keep `.safehouse-damage-notes > .character-value` so `downloadSafehouse.ts` still paints their bands. Do not paint the chart. Do not edit `downloadCharacter.ts`.

Rejected:
- One textarea down column 1, and one stored `healingSource` string.
- An input on a day heading, or an input in a cell Resources covers.
- Storing a heading cell, or a cell under Resources.
- Copying an old `healingSource` value into a slot, or dropping that column in this change.
- Stacking the chart, then full-width notes, then income. The template’s overlap stands.
- Stress Healing or Item Treasury on this page (those live on type 3: `safehouse-stress-healing.md`).
- A second notes box. **Additional Notes** is the heading of the existing resources box, not a new field.
- The 57-band notes boxes.
- Putting **NPCs**, **Resources**, or **Income Sources** on the Functions page.
- Backfilling type 2 onto safehouses that do not have it.
- Importing `NotesPanes` or `Functions.tsx`.
- A wordmark, Functions header, or Functions footer on this card.
- A character gutter label, or a character `pageTypeID`.
- Letting this sheet grow past 816×1056, or clipping the new rows.
- Moving Resources down by two chart rows so the two new writing rows do not push NPCs and Income.
- Shrinking the NPC heading or the Income heading.

Touches: `app/src/pages/safehouse/`; `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; `00-START-HERE.yaml`
TODOs: T-179–T-182; T-183–T-185; healing rows: T-186–T-188; healing cells: T-189–T-191; null chart column: T-192; Resources inset and extra rows: T-193–T-194

Revised 2026-12-13 (Resources inset and extra rows):
- Resources textarea `calc(8 * 17.38px)` — **revised**: `calc(9 * 17.38px)`. The heading stays the 24px bar, the same as NPCs. A 17.38px bar clips the word and is rejected. The 15px is `margin-top` and `margin-left` on the heading and the writing area, and `margin-bottom` on the writing area. The box stays on the column edge and on body row 26. Shifting the box so healing rows show in that gap is rejected.
- NPCs textarea `calc(15 * 17.38px)` — **revised**: `calc(17 * 17.38px)`.
- Income cap 14 — **revised**: 16.
- “The 30 cells under Resources have no input.” — **retained**. The 15px margin covers them. It does not uncover them and it does not add fields.
- “Additional Notes stays off this page.” — **revised**: that is the heading of the resources box. The stored field stays `resources`. Stress Healing and Item Treasury stay off this page (type 3 owns them: `safehouse-stress-healing.md`).
- “Do not grow the box.” — **retained**. The bottom padding shrinks to about 2px. A border box that is not 816×1056 still stops the work.

Revised 2026-12-12 (null chart column):
- “A row with no `chartColumn` is not a cell.” — **retained**. The reader was still coercing null to column 0.
- “Full Save deletes a row whose pair is not posted.” — **retained**. That already removes a null `chartColumn`. Play-time blur did not.

Revised 2026-12-12 (chart cells):
- “29 inputs, all in column 1. Columns 2–5 have no input.” — **revised**: 136 inputs. Columns 2–5 are inputs except a day heading and the 30 cells under Resources.
- “Stored index is a slot 0 through 28 that skips headings.” — **revised**: `index` is the body row, 0 through 34, and `column` is 0 through 4.
- “The input is height 100% of the row.” — **retained**, and it must not paint past that row. Text stays 15px.

Revised 2026-12-12 (chart rows):
- “The only healing input is one play-time string” — **revised**: one input per legal cell. The day labels are headings.
- “Cap 1350, `textareaCaps.safehouseHealingSource`, attribute `safehouseHealingSource`” — **revised**: each cell is an input, cap 500, attribute `safehouseHealingRow`. Not a textarea.
- “Rejected: a field on every hour, or one input per chart row” — **revised**: one input per legal cell. Heading cells and the cells under Resources stay printed.

Revised 2026-11-02 (healing times and Income Sources):
- “The body is NPCs and Resources” — **revised**: the template’s page-2 regions. Those two notes stay, and they use the bands that remain.
- Both notes `calc(57 * 17.38px)` — **revised** on 2026-12-13: Resources `calc(9 * 17.38px)`, NPCs `calc(17 * 17.38px)`. The 2026-11-02 counts were 8 and 15.
- “No row list for these two strings” — **retained** for NPCs and Resources. Income is its own list.
- “Rejected: a page type whose layout is the uploaded PDF’s second page” — **revised**: this card is that page’s regions. It is still not a character page type, and page 3 stays out.
