# Safehouse General Notes page
status: accepted   date: 2026-12-13

Decision: Safehouse page type 4 is General Notes. It is the same Excalidraw board as character page type 4 (`page4-view.md`). `pageTypeID` 4 in `safehousePages`. Many instances. A new safehouse gets one at index 3. Existing safehouses are not backfilled. The owner’s finished strokes field-POST the scene, including during Edit. Full Save still writes it. Gutter label **+ Notes**, to the right of **+ Stress Healing**. This is a sheet, not Additional Notes on Damage Healing and not Item Treasury / Resources on Stress Healing.

Why: The designer named a Safehouse General Notes page that works exactly like character General Notes (2026-12-13), then answered: insert on create; import `PageType4` from the v2 slice; pass `ownsThisSafehouse` into the existing `ownsThisCharacter` prop (no rename). Design assumed the next free id was 3 at create index 2; at Order, main already used id 3 / index 2 for Stress Healing (`safehouse-stress-healing.md`), so General Notes is id 4 at create index 3.

Constraints it imposes:
- Canonical for this page. Functions: `safehouse.md`. Damage Healing: `safehouse-damage-healing.md`. Stress Healing: `safehouse-stress-healing.md`. Character notes: `page4-view.md`. Do not put this under `V2View`. Do not reuse `safehousePage3`. Do not backfill. Do not host this board in Damage Additional Notes or Stress overlays.
- Package and board rules: `@excalidraw/excalidraw@0.18.1`, scene JSON, 100 MB UTF-8 cap, zoom lock, pan lock, UIOptions, hover toolbar, stroke finished-state, mint on `pageID <= 0`, queue, Revert does not undo a successful stroke — all as `page4-view.md`. Cap constant stays `NOTES_SCENE_MAX_BYTES` in `backend/common/interfaces/v2/page4/notesScene.ts`.
- Store: child `safehousePage4` (`id` serial, unique `pageID`, `scene text` default `''`, `name varchar(500)` default `''`). Applied from `ensureSchema` `createSafehouseTables` and `backend/server/safehouse/safehouse.sql` (`schema-on-boot.md`). `''` is an empty board. Existing rows get `name` `''`; no other backfill.
- Payload: `{ type: 4, pageID, key?, scene, name }`. Missing child row is `scene: ''` and `name: ''`, not `type: 404`. Unknown other `pageTypeID` stays `{ type: 404, pageID }`. Name rules: `page4-view.md` (notes name).
- Create: type 1 at 0, type 2 at 1, type 3 at 2, type 4 at 3 with empty scene. Partial-create cleanup deletes `safehousePage4` before `safehousePages`. No insert of type 4 onto existing safehouses.
- Blank `/s/blank`: empty type 1, then 2, then 3 only. No type 4 on blank. Board read-only when a notes sheet is present elsewhere. No field POST. No Save.
- View mounts imported `PageType4` (`app/src/pages/v2/pageTypes/pageType4/PageType4.tsx`) for `type === 4`. Pass `ownsThisSafehouse` as `ownsThisCharacter`. Keep `.page-type-four` and `PageType4.css`. Do not copy the component into the safehouse slice. Do not rename the prop.
- `notesEpoch` on the safehouse hook: bump on load, successful full Save, and Revert, same as the character hook. Card remount key stays client key across a mint.
- Field attribute `safehouseNotesScene`. Value is the scene string. Owner strokes POST on `/api/s/:id/field` on the view and during Edit. This revises Safehouse’s “While editing, field POSTs do not run” for this attribute only. Other Safehouse field POSTs still do not run while editing. Non-owner and blank do not POST.
- Field attribute `safehouseNotesName`. Value is the name string. Owner view blur POSTs it, including mint on `pageID <= 0` when the name differs from `''`. While editing, the name stays local until full Save. Cap 500; refuse longer with `Notes sheet name is too long`. Full Save writes `name`.
- Stroke refusal toasts stay until dismissed. Shared sentences from `notesScene.ts` except the missing-page line: `NOTES_STROKE_MISSING_SAFEHOUSE` = `This notes sheet is not on the safehouse, so the stroke was not saved.` Full Save over-cap / unreadable: `{ message: 'Notes sheet is limited to 100 MB' }` and no page writes for that failure, before page write loops. Cap and JSON checks match character `notesScenesWithinCap` / `savePage4Scene`.
- Mint (`pageID <= 0`): insert `safehousePages` (`pageTypeID` 4, `index` = array index) and `safehousePage4` with the scene and the live `name`; shift later indexes; refuse at 15 stored sheets (`SAFEHOUSE_SHEET_MAX` / `SAFEHOUSE_SHEET_CAP_MESSAGE`). **+ Notes** itself does not POST. A view name blur may mint the same way (`safehouseNotesName`). Update (`pageID > 0`) only when that id is type 4 for this safehouse.
- Parser 413 on `/api/s/:safehouseID/field`: JSON `{ success: false, message: NOTES_STROKE_OVER_REQUEST }`, same as the character field path in `vault.ts`. The `10mb` body limit is retained (character T-139 still blocked).
- Full Save accepts `type: 4`. `pageID <= 0` inserts the page and `safehousePage4`. `pageID > 0` updates index, scene, and name when the row is type 4 for this safehouse. Omitted persisted type-4 ids delete `safehousePage4` then that `safehousePages` row. A short stored type-4 count is `{ message: 'Could not save all sheets' }`. A list with no type 4 is allowed. A list with no type 1 is still refused.
- Gutter: disclosed **+ Functions**, **+ Damage Healing**, **+ Stress Healing**, **+ Notes**, then `fa-rotate-left`. **+ Notes** inserts `emptyPage4` after that card (`name: ''`). Cap and toast unchanged. Every type-4 sheet uses armed delete (`delete-sheet-page.md`). Type 4 has no catalog name.
- Delete safehouse: delete `safehousePage4` before `safehousePages` (with the existing type-2 and type-3 child deletes).
- Download: every `.safehouse-shell .page` stays one letter page. Extend `downloadSafehouse.ts` with the notes-scene and frame-name paint from `download-character.md` / `downloadCharacter.ts`. Do not edit `downloadCharacter.ts` or `PageType4`.
- Sidebar spinner (`isViewSaving`) covers the notes queue so Edit, Save, and Revert wait, same as character notes.

Rejected:
- Assigning General Notes to `pageTypeID` 3 (taken by Stress Healing).
- A copy of `PageType4` under `app/src/pages/safehouse/`.
- Renaming `ownsThisCharacter` on `PageType4`.
- Skipping type 4 on create.
- Backfill onto existing safehouses.
- Hosting this board in Damage Healing Additional Notes or Stress Item Treasury / Resources.
- A shared page-type framework.
- Collab, an excalidraw.com iframe, or a new scene route.
- Field-POST ban during Edit for this scene (character notes already carved that exception).

Touches: `app/src/pages/safehouse/`; `app/src/pages/v2/pageTypes/pageType4/` (import only); `backend/common/interfaces/safehouse/`; `backend/common/interfaces/v2/page4/notesScene.ts`; `backend/server/safehouse/`; unindexed `backend/server/db/ensureSchema.ts`; unindexed `backend/server/vault.ts`; `00-START-HERE.yaml`; `rewrite-ledger/safehouse.md`; `rewrite-ledger/feature-inventory.md`; `rewrite-ledger/schema-on-boot.md`
Revised 2026-12-18 (notes sheet name; `page4-view.md`):
- Payload `scene` only — **revised**: also `name`.
- Store `scene` only — **revised**: also `name varchar(500)` default `''`.
- Type 4 has no catalog name — **retained**.
- Import `PageType4` — **retained**. The shared card draws the name band, including the `#f3f3f3` fill and `5px` padding (`page4-view.md`).

TODOs: T-214–T-220 (done); notes name: T-281, T-284, T-286, T-287
