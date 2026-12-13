# Safehouse Stress Healing page
status: accepted   date: 2026-12-13

Decision: Safehouse page type 3 is the Stress Healing sheet, body from page 3 of the Safehouse template (`Safehouse Sheet - Template`, upload `72a1`). `pageTypeID` 3 in `safehousePages`. Not a character `pageTypeID`. The healing chart looks and works exactly like Damage Healing (`safehouse-damage-healing.md`): same printed grid, same 136 legal cells, same `isSafehouseHealingCell` rule. Item Treasury and Resources follow that PDF page 3, not the Damage page’s NPCs / Income Sources layout. A new safehouse gets type 3 at index 2. `/s/blank` shows type 1, then 2, then 3. Gutter label **+ Stress Healing** after **+ Damage Healing**. No backfill onto existing safehouses.

Why: The designer ordered PDF page 3 after Damage Healing shipped, answered create/blank/gutter (yes, no backfill), title icon (Gear meditating SVG, resized and recolored to match Damage’s staff-snake title), chart parity only, provisional field names, a type-3-specific healing field attribute with shared chart UI, and chart extraction in the same change.

Constraints it imposes:
- Canonical for this page. Functions: `safehouse.md`. Damage Healing: `safehouse-damage-healing.md`. No wordmark, Functions header, or Functions footer on this card. Do not put Item Treasury or Resources on type 1 or type 2.
- Root `.page.card.page-type-safehouse-stress` inside `safehouse-shell` (class `v2`). Border box 816×1056 (`v2-page-type.md`). Do not set `page-type-safehouse` or `page-type-safehouse-damage` on this card. If the border box is not 816×1056, stop and report.
- Title, centered, chrome: meditating person image then **Stress Healing**. Source SVG is Gear’s `person-meditating-solid-full.svg` (copy under `app/src/pages/safehouse/assets/` so the safehouse slice does not import character Gear). Resize and recolor to match the Damage title’s `fa-staff-snake` treatment (`fill: currentColor`, same visual weight as that icon beside the title). Not the wordmark.
- Chart: shared component extracted from Damage Healing. Same headers, `CHART_ROWS`, row pitch 17.38px, column tracks `1.2fr 1fr 1fr 1fr 1fr`, legal cells, play-time blur, Edit-local until Save, blank read-only, cap 500. Overlay still covers columns 2–4 of body indexes 25–34 (no inputs). Reuse `isSafehouseHealingCell` / `SAFEHOUSE_HEALING_CELLS`. Do not fork a second chart table.
- **Item Treasury** sits on the chart lower-right (PDF page 3). Heading **Item Treasury**. Writing area `calc(8 * 17.38px)` (was 7; earlier 9). Overlay height `calc(8 * 17.38px + 54px)`. Same 15px top/left margins on heading and writing area; **keep 15px bottom** on the writing area. Cap 1350, key `textareaCaps.safehouseItemTreasury`. Stored field `itemTreasury`.
- Stress overlay cell exclusion is **shorter than Damage’s**: columns 2–4, body indexes **25–32** only (was 25–34). Indexes **33–34**, columns 2–4, are legal Stress healing inputs. Damage keeps `isSafehouseHealingCell` / `SAFEHOUSE_HEALING_CELLS = 136` unchanged. Stress uses `isSafehouseStressHealingCell` / `SAFEHOUSE_STRESS_HEALING_CELLS = 142`. Shared chart accepts the page’s legal-cell predicate. **Do not** grow this exclusion when Treasury writing is 8 bands (designer kept 25–32 / 142).
- Bottom: **Resources** — one heading spanning the block, then **four equal columns** of single-line rows. Hairline `#bdbdbd` between columns (Income Sources style). No NPCs. No Income Sources. Row pitch 17.38px; **18** bands per column (72 slots). Do **not** grow Resources when Treasury height changes; leave freed vertical space as a gap. Letter box stays 816×1056.
- Resources chrome: heading and column grid are **full-bleed flush** (Income/NPCs pattern — no extra 15px left margin on the Resources `h1`; that inset belongs only to the Treasury overlay notes). Per-column zebra striping Adv Skills style: `:nth-child(odd)` background `#f3f3f3` within each column, including leftover pads and the insert row’s slot.
- Resources store matches Adv Skills: **one indexed list**, rendered column-major into four columns (fill down column 0, then 1, then 2, then 3). Each row `{ id, key?, value: string }`, value cap **500** (`SAFEHOUSE_FUNCTION_TEXT_MAX`). Cap **72** (`SAFEHOUSE_STRESS_RESOURCES_CAP`). Leftover pads; insert while under cap (Income / Functions pattern). Not four separate text columns in the DB. Not a single textarea.
- Store: `safehousePage3` (`pageID`, `itemTreasury text`, `resources text` kept like `healingSource` — not the live Resources input). Child `safehousePage3Healing` as before with Stress cell rules. Child `safehousePage3Resources` (`id`, `pageID`, `value varchar(500)`, `index`). Applied from `ensureSchema` and `safehouse.sql`. One-time migrate: for each `safehousePage3` whose `resources` text is non-empty and that has no resource child rows, insert one child at `index` 0 with that text. Do not insert empty resource rows. Do not backfill type-3 pages. Do not alter type-2 tables.
- Create: after type 2 at index 1, insert type 3 at index 2 and one `safehousePage3` row. Partial delete also clears `safehousePage3Healing` and `safehousePage3` for that safehouse. Existing safehouses are not given a type 3.
- View: `pageTypeID` 3 → `{ type: 3, pageID, itemTreasury, healing, resources }` where `resources` is `{ id, index?, value }[]` (payload list; not the leftover `resources` text column). `healing` is stored **Stress-legal** cells only. Missing `safehousePage3` → empty `itemTreasury`, `healing: []`, `resources: []`, not `type: 404`. Do not put the old text column on the payload.
- Save: posted type 3 writes `itemTreasury`, **142** Stress healing items (Stress legal pairs once each), and the resources list (at most 72; each value ≤ 500). `pageID <= 0` inserts; `pageID > 0` updates only when `pageTypeID` 3. Omitted type-3 ids delete healing, then resource children, then `safehousePage3`, then `safehousePages`. A list with no type 3 is allowed.
- Field POST: `safehouseStressHealingRow` uses Stress legal cells and `safehousePage3Healing`. `safehouseItemTreasury` writes the overlay string (1350). Resources: `safehouseStressResourceInsert` / cell blur / delete-when-empty (Income pattern), type 3 only, value ≤ 500. Remove `safehousePage3Resources` as a whole-string attribute.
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
- Growing Resources to fill the gap left by a shorter Treasury.
- Growing Stress healing exclusion / 142 when Treasury gains a writing band (kept 25–32).
- Insetting the Resources heading bar with Treasury’s 15px left margin (causes non-flush header vs columns).
- Changing Damage’s healing cell rule or 136 Save length when Stress uncovers cells.
- Four separate Resources DB columns / four long textareas.
- One Resources textarea with CSS `column-count` only.
- Importing `Functions.tsx` or `NotesPanes`.
- Leaving the shared chart duplicated in two page files.
- Contenteditable for Resources columns.

Touches: `app/src/pages/safehouse/`; `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; `rewrite-ledger/safehouse.md`; `00-START-HERE.yaml`
TODOs: T-195–T-204 (done); Treasury/Resources revision: T-205–T-211 (done); Treasury 8 + Resources chrome: T-212–T-213 (done)

Revises `safehouse.md` (PDF page 3 was rejected) and the Damage-page constraint that Stress Healing stays off the product (it stays off type 2 only).

Revised 2026-12-13 (Treasury −2 rows; Resources ×4; designer Q1–Q7):
- Item Treasury writing `calc(9 * 17.38px)` — **revised**: `calc(7 * 17.38px)`. Overlay height follows. Freed height is a **gap**, not more Resources bands. Resources stays 18 bands per column.
- Stress overlay exclusion indexes 25–34 — **revised**: 25–32. Indexes 33–34 columns 2–4 are Stress inputs. `SAFEHOUSE_STRESS_HEALING_CELLS = 142`. Damage rule **retained**.
- Resources one full-width textarea / `resources` string payload — **revised**: one indexed list, four equal columns, column-major, hairline rules, value cap 500, list cap 72. Old text column migrates to one child row at index 0 when non-empty. Attribute `safehousePage3Resources` (whole string) — **rejected** going forward.
- Cap 1350 on Resources — **revised**: 500 per row.

Revised 2026-12-13 (Treasury +1; Resources flush/stripe; designer Q1–Q4):
- Item Treasury writing `calc(7 * 17.38px)` — **revised**: `calc(8 * 17.38px)`. Overlay height follows. Keep 15px bottom margin. Bottom `margin-top` recomputed for the new hang (~19.24px). Resources band count **retained** (gap stays).
- Stress exclusion / 142 when Treasury is 8 bands — **retained** (25–32 / 142); do not grow to 25–33 / 139.
- Resources heading inset 15px (Treasury notes pattern) — **rejected**; full-bleed flush with the column grid (Income/NPCs).
- Resources striping — **added**: per-column Adv Skills `#f3f3f3` on odd children (pads included). Horizontal band striping — **rejected**.
