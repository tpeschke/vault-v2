# Clan Sigil Excalidraw modal
status: accepted   date: 2026-12-16

Decision: On Clan page type 1, full Edit makes the Sigil box teal and clickable. Click opens a host modal with Excalidraw under the same lockdown as General Notes (`page4-view.md`). The modal seeds a forever-locked dashed frame sized to the live Sigil box; that frame is a centering guide only (no user interaction). Modal Save updates the local sheet Sigil from a frame crop of the scene; persist is the full clan Save. Store the scene like Notes: `{ elements, files }` JSON (or `''` when empty). Cap reuses `NOTES_SCENE_MAX_BYTES`.

Why: Designer Design 2026-12-16 (Clan Sigil) and answers 1–11: Notes store shape; local until sheet Save; reuse Notes byte cap; Edit-only open; locked dashed frame; draw outside allowed; teal wash over filled; clear by deleting drawable objects; blank non-interactive; Cancel/Save modal; topic file preferred over growing only `clan.md`.

Constraints it imposes:
- Canonical for Sigil media. Layout chrome (square box, **SIGIL** bar, column width): `clan.md`. Notes lockdown package and board rules: `page4-view.md`. Do not field-POST the sigil. Do not open the modal on the view, under Quick Edit alone, for a non-owner, or on `/c/blank`.
- Store: column `sigil text not null default ''` on `clanPage1`. Same JSON rules as Notes `scene`: non-empty is `{ "elements": [...], "files": { ... } }` with `isDeleted` omitted and `files` limited to referenced ids; no zoom/scroll/`appState`. Cap `NOTES_SCENE_MAX_BYTES` from `backend/common/interfaces/v2/page4/notesScene.ts`. Missing column value / missing key → `''`. Payload field on `ClanPage1`: `sigil: string`. `emptyPage1` sets `sigil: ''`.
- Full Save: write `sigil` with the header upsert. Before page writes, refuse an over-cap or unreadable type-1 `sigil` with `{ message: 'Sigil is limited to 100 MB' }` and no `pages` key (parallel to Notes). Shrinks and `''` are allowed. Revert / leave-warn / dirty already follow the clan snapshot; modal Save that changes `sigil` dirties the sheet.
- Schema: `ensureSchema` / `ensureClanTables` add the column with `alter table clanPage1 add column if not exists sigil text not null default ''`; update `backend/server/clan/clan.sql` in the same change (`schema-on-boot.md`). No backfill beyond the default. No new migration package.
- Edit chrome: under `.view-edit` only, `.clan-sigil-box` is a control (button or equivalent) with solid edit teal wash `rgba(173, 216, 230)` (and hover parity with other edit controls). When a preview image is present, keep a teal wash over it (not teal-only-when-empty). `cursor: pointer`. Blank and non-edit: white/empty box, not a control. Non-owner: no open.
- Preview: sheet box shows a raster of the **frame crop** of the stored scene (client-derived from `sigil` via Excalidraw export utils; do not store a second PNG column). `''` or a scene with no drawable content beyond the guide frame → empty white box (do not paint the dashed frame on the sheet). Object-fit fill the square.
- Modal: host dialog with **Cancel** and **Save**. Sensible size (large board; e.g. ~min(90vw, 900px) by ~min(80vh, 700px)). Cancel discards modal edits. Save: if the next scene string would exceed the cap, toast and leave the modal open; otherwise write local `sigil`, refresh the preview, close. No field POST.
- Excalidraw: `@excalidraw/excalidraw@0.18.1`. Same lockdown as Notes: zoom 1; pan locked; wheel rules from `page4-view.md`; `UIOptions.canvasActions` load/export/save/image false; `aiEnabled` false; no WelcomeScreen/MainMenu; hover shows toolbar / undo-redo / help; `.zoom-actions` stay hidden; do not use unpublished `ui` / `setViewport`. Owner-only editor inside the modal (Edit already gates open).
- Dash frame: on modal open, ensure one `type: "frame"` with a stable id, `strokeStyle: "dashed"`, `locked: true`, width/height equal to the live `.clan-sigil-box` CSS pixel size (square). Scene origin of the frame stays where `withGuideFrame` places it (do not relocate the element to “center” scene coords). **Measure** the modal board first; mount Excalidraw only after board `width`/`height` > 0. Put the center pan in `initialData.appState` using board size and Excalidraw `centerScrollOn` at zoom 1 (`scrollX = boardWidth/2 − (frame.x + frame.width/2)`, same for Y). Start pan-lock at those values. After API ready, wait until the guide frame exists in the scene (API is issued in the constructor **before** async `initialData`), then re-assert the same computed scroll via `updateScene` using the **board** rect (not `window.innerWidth`/`Height` that Excalidraw seeds into `appState`). Do not mark centered when the frame is missing. Do not call `scrollToContent` then read `getAppState()` for the lock. No `fitToContent` / `fitToViewport`. Ignore / defer `onScrollChange` while centering. Re-apply lock and size if the scene drifts. User must not select, move, resize, or delete it. Drawing outside the frame is allowed. In the modal, set `frameRendering.clip: false` so **all** drawn objects stay fully visible (membership/`frameId` must not hide strokes); keep `frameRendering.name` / outline enabled (Frame label OK). Sheet preview and export still crop to the frame only. Clear = user deletes drawable objects; if only the guide frame remains, persist `sigil: ''`.
- Export: on modal Save and when building the sheet preview, crop to that frame. Prefer the package’s frame export (`exportingFrame` / equivalent) when 0.18.1 exposes it; otherwise filter to frame contents and export at the frame’s pixel size with no padding. Verify the API at Execute; do not upgrade the package for this.
- Download: `downloadClan.ts` must show the Sigil art on the letter page (paint the preview `img` or equivalent). Do not edit character/safehouse download helpers.
- Code stays under `app/src/pages/clan/`. Do not copy `PageType4` into a second Notes board. Do not add `features/` or `shared/`. Hook: local `setSigil(pageID, value)` only.

Rejected:
- Field-POST / stroke-POST for the sigil.
- Opening the editor outside full Edit.
- A separate PNG/thumbnail column, or PNG-with-embedScene as the only store.
- Upgrading Excalidraw for `ui` / `setViewport` / `interaction`.
- User-editable or deletable guide frame.
- Heraldry builders or image upload as the editor.
- Implementing Sigil on blank.
- Relocating the guide frame’s scene `x`/`y` to center it (breaks absolute coords of saved drawings).

Revised from `clan.md` (2026-12-16 chrome-only Sigil):
- “Sigil is chrome only… No store, no input, no upload, no board. A later topic implements Sigil.” — **revised** by this file. Square box + **SIGIL** bar layout — **retained** in `clan.md`.

Revised 2026-12-16 (Design: center frame in viewport; designer answer: viewport):
- Pan locked to load scroll `(0, 0)` with the frame at the top-left of the modal — **revised**: pan lock is the scroll that centers the guide frame in the viewport. Frame scene `x`/`y` — **retained** (not moved).

Revised 2026-12-16 (Design: frame still top-left in screenshot; zero-size race):
- Eager `scrollToContent` in `excalidrawAPI` as soon as the API exists (T-266) — **revised**: wait until editor `width`/`height` > 0, then center, then pan-lock. Eager call — **rejected** (Excalidraw leaves content top-left when size is still 0; #7365).

Revised 2026-12-16 (Design: still top-left after T-267; `setState` race):
- `scrollToContent` then lock from immediate `getAppState()` (T-266/T-267) — **revised**: compute `centerScrollOn` scroll, `updateScene` it, lock the computed values. Immediate post-`scrollToContent` `getAppState` lock — **rejected** (async React state; pan-lock snaps back to `(0, 0)`).

Revised 2026-12-16 (Design: still top-left after T-268; constructor API before initialData):
- Centering in `excalidrawAPI` when `getSceneElements()` is empty / treating missing frame as done (T-266–T-268) — **revised**: measure board → mount with centered `initialData` scroll; wait for guide frame before re-assert; never mark centered without a frame. Empty-scene early lock `(0, 0)` — **rejected**. Trusting constructor `appState.width`/`height` (`window.inner*`) as board size — **rejected**.

Revised 2026-12-16 (Design: child clip vs free overlap; answers: always visible; Frame label OK):
- Default Excalidraw clip of frame children in the Sigil modal — **revised**: `frameRendering.clip: false` so objects stay visible anywhere. Sheet crop — **retained**. Frame name/label — **retained**. Forcing `frameId` membership — **rejected**.

Touches: `app/src/pages/clan/`; `backend/common/interfaces/clan/clan.ts`; `backend/server/clan/`; unindexed `ensureSchema.ts`; `backend/server/clan/clan.sql`; `rewrite-ledger/clan.md`; `schema-on-boot.md`; `feature-inventory.md`
TODOs: T-261–T-269 (done); no modal frame clip: T-270
