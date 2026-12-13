# Safehouse Stress Healing page
status: accepted   date: 2026-12-13

Decision: Safehouse page type 3 is the Stress Healing sheet, body from page 3 of the Safehouse template (`Safehouse Sheet - Template`, upload `72a1`). `pageTypeID` 3 in `safehousePages`. Not a character `pageTypeID`. The healing chart looks and works exactly like Damage Healing (`safehouse-damage-healing.md`): same printed grid, same 136 legal cells, same `isSafehouseHealingCell` rule. Item Treasury and Resources follow that PDF page 3, not the Damage page’s NPCs / Income Sources layout. A new safehouse gets type 3 at index 2. `/s/blank` shows type 1, then 2, then 3. Gutter label **+ Stress Healing** after **+ Damage Healing**. No backfill onto existing safehouses.

Why: The designer ordered PDF page 3 after Damage Healing shipped, answered create/blank/gutter (yes, no backfill), title icon (Gear meditating SVG, resized and recolored to match Damage’s staff-snake title), chart parity only, provisional field names, a type-3-specific healing field attribute with shared chart UI, and chart extraction in the same change.

Constraints it imposes:
- Canonical for this page. Functions: `safehouse.md`. Damage Healing: `safehouse-damage-healing.md`. No wordmark, Functions header, or Functions footer on this card. Do not put Item Treasury or Resources on type 1 or type 2.
- Root `.page.card.page-type-safehouse-stress` inside `safehouse-shell` (class `v2`). Border box 816×1056 (`v2-page-type.md`). Do not set `page-type-safehouse` or `page-type-safehouse-damage` on this card. If the border box is not 816×1056, stop and report.
- Title, centered, chrome: meditating person image then **Stress Healing**. Source SVG is Gear’s `person-meditating-solid-full.svg` (copy under `app/src/pages/safehouse/assets/` so the safehouse slice does not import character Gear). Resize and recolor to match the Damage title’s `fa-staff-snake` treatment (`fill: currentColor`, same visual weight as that icon beside the title). Not the wordmark.
- Chart: shared component extracted from Damage Healing. Same headers, `CHART_ROWS`, row pitch 17.38px, column tracks `1.2fr 1fr 1fr 1fr 1fr`, legal cells, play-time blur, Edit-local until Save, blank read-only, cap 500. Overlay still covers columns 2–4 of body indexes 25–34 (no inputs). Reuse `isSafehouseHealingCell` / `SAFEHOUSE_HEALING_CELLS`. Do not fork a second chart table.
- **Item Treasury** sits on that overlay footprint (PDF page 3). Same cell exclusion as Damage’s Additional Notes overlay. Geometry follows the current Damage overlay box (chart corner on the template). Heading **Item Treasury**. Writing area is a notes textarea, cap 1350, key `textareaCaps.safehouseItemTreasury`. Stored field `itemTreasury`.
- Bottom: full-width **Resources** only. No NPCs column. No Income Sources. Notes styling (zebra, washes, 24px heading bar unless the PDF forces otherwise). Cap 1350, key `textareaCaps.safehousePage3Resources`. Stored field `resources` on `SafehousePage3` (not type 2’s `resources`). Band count is whatever keeps the letter box at 816×1056 under the chart and Item Treasury; take height from PDF page 3, not from Damage’s NPCs/Income. Record the chosen `calc(N * 17.38px)` in the Execute result. Do not invent Income on this page.
- Store: `safehousePage3` (`pageID`, `itemTreasury text`, `resources text`). Child `safehousePage3Healing` (`id`, `pageID`, `value varchar(500)`, `index`, `chartColumn`), same cell rules as type 2. No income child. Applied from `ensureSchema` `createSafehouseTables` and `safehouse.sql`. Do not insert healing rows. Do not backfill type 3. Do not drop or alter type-2 tables for this page.
- Create: after type 2 at index 1, insert type 3 at index 2 and one `safehousePage3` row. Partial delete also clears `safehousePage3Healing` and `safehousePage3` for that safehouse. Existing safehouses are not given a type 3.
- View: `pageTypeID` 3 → `{ type: 3, pageID, itemTreasury, resources, healing }`. `healing` is stored legal cells only, `{ id, index, column, value }[]`. Missing `safehousePage3` → empty strings and `healing: []`, not `type: 404`.
- Save: posted type 3 writes the two strings and 136 healing items (same length/pair/cap rules as type 2). `pageID <= 0` inserts; `pageID > 0` updates only when `pageTypeID` 3 for this safehouse. Omitted persisted type-3 ids delete healing, then `safehousePage3`, then `safehousePages`. A list with no type 1 is still refused. A list with no type 2 or no type 3 is allowed.
- Field POST: `safehouseStressHealingRow` takes `{ index, column, value }` on a type-3 page only (same legal-cell and 500 rules as `safehouseHealingRow`). `safehouseItemTreasury` and `safehousePage3Resources` write the two strings on type 3 only (1350). Do not accept type-2 attributes on type 3 or the reverse for these fields.
- Gutter: **+ Functions**, **+ Damage Healing**, **+ Stress Healing**, then far-right `fa-rotate-left`. Cap 15 unchanged. Every type-3 sheet is deletable while editing (same armed delete as type 2). Do not add these labels to the character gutter.
- Blank: `emptyPage1`, `emptyPage2`, `emptyPage3` in that order. Read-only. No Save / field POST.
- Download: every `.safehouse-shell .page` is one letter page. Notes use a class the existing painter already covers (or extend the selector in `downloadSafehouse.ts` only). Do not edit `downloadCharacter.ts`. Do not paint the chart as a second notes selector.
- Frontend stays in `app/src/pages/safehouse/`. No `features/`, `entities/`, or `shared/`.

Rejected:
- Putting Stress Healing on type 2, or sharing `safehousePage2` / `safehouseHealingRow` for stress cells.
- Matching Item Treasury or Resources to NPCs / Income Sources sizing.
- Backfilling type 3 onto existing safehouses.
- A character `pageTypeID` or character gutter label.
- Growing past 816×1056.
- Importing `Functions.tsx` or `NotesPanes`.
- Leaving the shared chart duplicated in two page files.

Provisional names (designer expects later correction): `itemTreasury`, `resources` on type 3; caps keys above; attribute `safehouseStressHealingRow`.

Touches: `app/src/pages/safehouse/`; `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; `rewrite-ledger/safehouse.md`; `00-START-HERE.yaml`
TODOs: T-195–T-204

Revises `safehouse.md` (PDF page 3 was rejected) and the Damage-page constraint that Stress Healing stays off the product (it stays off type 2 only).
