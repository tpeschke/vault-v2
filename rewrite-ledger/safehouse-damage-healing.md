# Safehouse Damage Healing page
status: accepted   date: 2026-11-02

Decision: Safehouse page type 2 is the Damage Healing sheet, and its body is page 2 of the Safehouse template. `pageTypeID` 2 in `safehousePages`. It is not a character `pageTypeID` and it is not page 3 of that PDF. The card stays the safehouse page (letter box, `v2` type, gutter, save, download). Top to bottom the regions are the printed healing chart, then **NPCs** beside **Income Sources**, with **Resources** in the chart’s lower right. The chart is rows. Six column-1 day lines are headings and have no input. Each of the other 29 body rows has one play-time input in column 1, capped at 500, stored as its own child row. The hour text is printed. Income is 14 rows and inserts like a Function. A new safehouse gets one type 2 at index 1. `/s/blank` shows it after Functions. Existing safehouses are not given a type 2.

Why: The designer refused a second page type copied from the PDF, then named this page, then on 2026-11-02 asked where the healing times and Income Sources were. The answers that day: the input is the left; do the PDF; 14 income rows and yes they insert; Stress Healing, Item Treasury, and Additional Notes stay off this page; NPCs and Resources use the bands that remain. On 2026-12-12 the designer corrected the left input: the lines are rows in styling and in function. Day rows are headings. The inputs are child rows, one per non-heading row. The cap is 500.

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

- Each of the 35 body lines is a row: height 17.38px, five columns `1.2fr 1fr 1fr 1fr 1fr`, a `#bdbdbd` rule between columns, the same rule Functions and Income use. First body row white, even body rows `#f3f3f3`. Heading rows take that same stripe. The second chrome header row is filled `#f3f3f3` across all five columns. The first chrome header row is not filled. Printed hour and day text stays 11px so the label fits the row. Do not paint these bands with the notes gradient, and do not add them to the PDF stripe selector. A solid row background is enough.
- Column 1 day labels are headings, not fields. Body indexes 4, 9, 14, 19, 24, and 29 (0-based): `5 Days +`, `4 Days +`, `3 Days +`, `2 Days +`, `1 Day +`, `0 Days +`. No input on those six rows. A day label in column 2 does not make the row a heading. Those rows are body indexes 8, 17, and 26, and column 1 of each is still an hour.
- The other 29 body rows each have one single-line `input.character-value` in column 1, left of that row’s printed hours. The hours stay readable. The input is height 100% of the row and does not grow it. Text 15px, the same as the other row inputs. It is not a textarea and it is not inside `.safehouse-damage-notes`. Columns 2–5 have no input. Blank is read-only and does not POST. Otherwise blur writes that one slot when `pageID > 0`, the viewer owns the safehouse, and Edit is off. While editing, the change stays local until Save. Cap 500 (`SAFEHOUSE_FUNCTION_TEXT_MAX`). Not 1350. Not `textareaCaps`. The 29 slot indexes, in chart order, are body indexes 0–3, 5–8, 10–13, 15–18, 20–23, 25–28, 30–34. The stored index is that slot, 0 through 28, not the body index.
- **Resources** occupies columns 3–5 from body row 26 through row 35 (the ten rows after the five-column block; row 25’s right side stays empty). Heading **Resources**, then one textarea `calc(8 * 17.38px)` min and max. Abilities zebra, first band white, `#fff` / `#f3f3f3`, `background-attachment: local`, text 15px, line-height 1.2, `overflow: hidden`, no scroll, no grow. Cap 1350, key `textareaCaps.safehouseResources`. Washes stay the Contacts washes already on this page.
- Bottom, side by side, the page’s existing half split (`calc(50% - 7.5px)`, 15px gap): **NPCs** and **Income Sources**. The two headings share one row. NPCs textarea min and max `calc(15 * 17.38px)`, same zebra, cap, and washes. Key `textareaCaps.safehouseNpcs`. Do not use 57.
- **Income Sources** is a row list on the Functions pattern, not an Abilities pane. Cap 14 (`SAFEHOUSE_INCOME_CAP`). Column heads **Source**, **Amount**, **Last Accounting**. Three strings, each max 500, the function-name limit, not 1350. Amount is text (`1d4! cc`), not a number. No rank, no ruin flag, no roll, no product. Insert row while `length < 14`, then leftover pads, same as `Functions.tsx`. Insert, cell blur, and delete-when-empty follow `insertFunction` / `blurFunctionCell` / the empty-row delete. Play-time when Edit is off. While editing, local until Save. Blank is read-only and does not POST.
- Store: `healingSource` stays on `safehousePage2` and is not the input. Do not read it, write it, or copy it into a slot. Child `safehousePage2Healing` (`id` serial, `pageID`, `value varchar(500) not null default ''`, `index`). `index` is the slot, 0 through 28. Child `safehousePage2Income` is unchanged. Applied from `ensureSchema` `createSafehouseTables` and `backend/server/safehouse/safehouse.sql` (`schema-on-boot.md`). Do not insert type-2 pages for safehouses that lack one. Do not insert healing rows. Do not insert income rows. A type-2 page that already exists reads 29 empty slots and an empty income list.
- Create still inserts type 1 at index 0 and type 2 at index 1, and one `safehousePage2` row. No healing insert. No income insert. A failed insert still runs the partial delete, which deletes `safehousePage2Healing` and `safehousePage2Income` before `safehousePage2`.
- View: `pageTypeID` 2 assembles `{ type: 2, pageID, npcs, resources, healing, income }`. `healing` is `{ id, index, value }[]` for stored rows only, ordered by `index`. A missing slot is an empty input, not a missing page. `income` is unchanged. A missing `safehousePage2` row is empty strings, `healing: []`, and `income: []`, not `type: 404`. There is no `healingSource` on the payload.
- Save: a posted type 2 writes `npcs`, `resources`, `healing`, and the income rows. It does not write `healingSource`. `healing` must be 29 items, indexes 0 through 28, each once. Any other length or index is `{ message: 'Could not save all sheets' }` and does not write that page. A value over 500 is `{ message: 'Text is too long' }` and does not write that page. An empty value deletes that slot’s row if one exists. A non-empty value updates the row at that index, or inserts one. Income is unchanged. `pageID <= 0` inserts the page and the `safehousePage2` row, then the healing and income rows. `pageID > 0` updates that page only when it is `pageTypeID` 2 for this safehouse. Omitted persisted type-2 ids delete healing, then income, then `safehousePage2`, then that `safehousePages` row. A list with no type 1 is still refused. A list with no type 2 is allowed.
- Field POST: `safehouseHealingRow` takes `{ index, value }` and only a type-2 page of this safehouse. `index` must be an integer 0 through 28. Over 500 returns `{ success: false, message: 'Text is too long' }` and does not write. An empty value deletes that slot. A non-empty value upserts that slot and returns `{ success: true, id }`. `safehouseHealingSource` is not an attribute. Income attributes are unchanged. Function and footer attributes still require `pageTypeID` 1. `safehouseNpcs` and `safehouseResources` still require type 2.
- Gutter unchanged: **+ Functions**, then **+ Damage Healing**, far-right `fa-rotate-left`. Cap 15 unchanged. Do not add either label to the character gutter.
- Download: every `.safehouse-shell .page` is one letter page. The chart and the income inputs are text, so the existing field copy paints them. The two notes keep `.safehouse-damage-notes > .character-value` so `downloadSafehouse.ts` still paints their bands. Do not paint the chart. Do not edit `downloadCharacter.ts`.

Rejected:
- One textarea down column 1, and one stored `healingSource` string.
- An input on a column-1 day heading, or an input in columns 2–5.
- Storing 35 slots, including the six headings.
- Copying an old `healingSource` value into a slot, or dropping that column in this change.
- Stacking the chart, then full-width notes, then income. The template’s overlap stands.
- Stress Healing, Item Treasury, or Additional Notes on this page.
- The 57-band notes boxes.
- Putting **NPCs**, **Resources**, or **Income Sources** on the Functions page.
- Backfilling type 2 onto safehouses that do not have it.
- Importing `NotesPanes` or `Functions.tsx`.
- A wordmark, Functions header, or Functions footer on this card.
- A character gutter label, or a character `pageTypeID`.

Touches: `app/src/pages/safehouse/`; `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; `00-START-HERE.yaml`
TODOs: T-179–T-182; T-183–T-185; healing rows: T-186–T-188

Revised 2026-12-12 (chart rows):
- “The only healing input is one play-time string” — **revised**: 29 row inputs. The six column-1 day lines are headings.
- “Cap 1350, `textareaCaps.safehouseHealingSource`, attribute `safehouseHealingSource`” — **revised**: each slot is an input, cap 500, attribute `safehouseHealingRow`. Not a textarea.
- “Rejected: a field on every hour, or one input per chart row” — **revised**: one input per non-heading body row. Heading rows and columns 2–5 stay printed.

Revised 2026-11-02 (healing times and Income Sources):
- “The body is NPCs and Resources” — **revised**: the template’s page-2 regions. Those two notes stay, and they use the bands that remain.
- Both notes `calc(57 * 17.38px)` — **revised**: Resources `calc(8 * 17.38px)`, NPCs `calc(15 * 17.38px)`.
- “No row list for these two strings” — **retained** for NPCs and Resources. Income is its own list.
- “Rejected: a page type whose layout is the uploaded PDF’s second page” — **revised**: this card is that page’s regions. It is still not a character page type, and page 3 stays out.
