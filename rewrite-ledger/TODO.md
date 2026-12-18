# TODOs

status: active   date: 2026-09-30

Order writes `proposed`. Execute approval is the designer naming TODOs, not the session’s overall goal (canonical: `AGENTS.md`). Keep finished entries in Done and prune old ones so the active list stays short.

## Active

### T-289: Pad and gray the notes-name input
status: done
source: rewrite-ledger/page4-view.md; Design 2026-12-18 notes-name chrome answers 1–5, 7
why: The notes-name input uses the sheet input chrome and does not stand out from the board. The designer named `#f3f3f3` and `5px` padding on each side.
scope: `app/src/pages/v2/pageTypes/pageType4/PageType4.css`. Owner: `page4-view.md`. Style `.notes-name` on the shared card. Do not edit `PageType4.tsx`, `View.css`, `index.css`, `Goal.css`, or the download files. Do not restyle other `character-value` inputs. Do not add a border, radius, or fixed height.
steps:
1. On `.page-type-four .notes-name`, set `background: #f3f3f3` and `padding: 5px`. Keep `box-sizing: border-box` and full width.
2. Release the sheet-wide input height on this input only, including `:placeholder-shown`, so empty and filled heights match and the padding does not clip the line. Do not change `View.css`.
3. Do not let the gray rule override `.view-edit input`, `.view-quick-edit input`, or their hover backgrounds. The usual wash stays on top of the gray.
4. Non-owner `readOnly` uses the same resting gray and padding.
done when: Grep of `PageType4.css` finds `#f3f3f3`, `padding: 5px`, and `notes-name`. Grep of `View.css` still finds `padding: 0` on `input.character-value`. Grep of `index.css` still finds the usual `.view-edit input` wash. Browser on `/v/2`, `/s/2`, and `/c/2`: computed padding is `5px` on each side, resting background is `rgb(243, 243, 243)`, empty and filled heights are equal and taller than `17.38px`, and each notes card border box stays `816×1056`. With Quick Edit Locations shown, and again in Edit, the notes-name background is the usual wash, not `#f3f3f3`. A non-owner notes-name input keeps the resting gray and `5px` padding. App `tsc` exits 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: Resting `#f3f3f3` is on `.notes-name`, not `.page-type-four .notes-name`, so the one-class `.view-edit input` and `.view-quick-edit input` wash still wins. Padding and `height: auto` stay on `.page-type-four .notes-name`.
result: `PageType4.css` sets `padding: 5px` and `height: auto` on `.page-type-four .notes-name`, and `background: #f3f3f3` on `.notes-name`. `/v/2`, `/s/2`, and `/c/2`: padding `5px` on each side, resting `rgb(243, 243, 243)`, empty and filled height `28px`, no border or radius, cards `816×1056`. Quick Edit and Edit wash is `rgb(173, 216, 230)`. Hover stays that wash, matching the other inputs. A non-owner input is `readOnly` with the resting gray and `5px` padding. `View.css` still has `padding: 0`. App `tsc` exits 0.

### T-290: Keep the letter box and paint the notes-name chrome in PDFs
status: done
source: rewrite-ledger/page4-view.md; `download-character.md`; Design 2026-12-18 notes-name chrome answer 6
why: The designer asked the PDF to show the gray fill and the padding. Download already copies padding and keeps the input class.
scope: Measure `.page-type-four` after T-289. Download a character and confirm the notes page shows the name on the `#f3f3f3` band with the padding. Change `downloadCharacter.ts`, `downloadSafehouse.ts`, or `downloadClan.ts` only if that capture misses the gray or the padding. Do not resize the letter box. Do not execute T-288 in this TODO.
steps:
1. Remeasure each notes card border box on a character, a safehouse, and a clan. Height and width stay 816×1056. If content extent exceeds 1056, record it.
2. Download the character. The notes PDF page shows the name, the gray band, and the inset text.
3. If sidebar Download of the safehouse or clan still throws the T-288 ruled-line error, record that and check a notes-card capture for the same gray and padding. Do not treat that throw as a missing name-chrome bug.
4. If a capture misses the gray or the padding, extend that download’s existing field copy only.
done when: Notes-card border box is 816×1056 on the three views, or overflow is recorded. The character PDF notes page shows the name on `#f3f3f3` with the text inset. Safehouse and clan either show the same on a written PDF or the result records the T-288 throw and the notes-card capture. Grep of the three download files still copies text `input` values.
depends on: T-289
open questions: none
deviations from design: none
result: Notes cards on `/v/2`, `/s/2`, and `/c/2` measure `816×1056` with scroll height `1056`. The character PDF notes pages show `Saved sheet` and `Beta sheet` on `#f3f3f3` with the text inset. Safehouse and clan sidebar Download still throw `Download ruled-line count does not match the sheet` (T-288). Notes-card captures of those two views show `Yard sheet` and `Hall sheet` on the gray band with the inset. The three download files still copy text `input` values and were not edited.

### T-281: Add notes-name columns on boot
status: done
source: rewrite-ledger/page4-view.md; Design 2026-12-18 answers 1, 7, 8, 13
why: General Notes sheets have no stored name. The designer named a per-sheet name, default `''`, cap 500, no backfill of another string.
scope: `backend/server/db/ensureSchema.ts`; `backend/server/v2/backupTables/page4.sql`; `backend/server/safehouse/safehouse.sql`; `backend/server/clan/clan.sql`. Owners: `schema-on-boot.md`, `page4-view.md`, `safehouse-notes.md`, `clan.md`. Add `name varchar(500)` default `''` on `v2Page4Notes`, `safehousePage4`, and `clanPage2`. `CREATE TABLE IF NOT EXISTS` for new DBs and `ADD COLUMN IF NOT EXISTS` for existing DBs. Do not insert page rows. Do not write any name other than the default. Do not change `scene`.
steps:
1. Add `name varchar(500)` default `''` to each of the three notes tables in `ensureSchema`, including `ADD COLUMN IF NOT EXISTS` after the existing create.
2. Update the three SQL snapshots to the same column.
3. Fail closed if a notes table exists and `name` is still missing after the patch.
done when: Grep of `ensureSchema.ts`, `page4.sql`, `safehouse.sql`, and `clan.sql` finds `name varchar(500)` on those three tables. Server boot against the current DB leaves existing notes rows with `name` `''`. Server `tsc` exits 0.
depends on: none
open questions: none
deviations from design: none
result: `ensureSchema.ts`, `page4.sql`, `safehouse.sql`, and `clan.sql` carry `name varchar(500)` default `''` on `v2Page4Notes`, `safehousePage4`, and `clanPage2`. Boot added the column. Existing notes rows stayed `name` `''` until a later write. Server `tsc` exits 0.

### T-282: Character notes name on assemble, Save, mint, and field POST
status: done
source: rewrite-ledger/page4-view.md; Design 2026-12-18 answers 4, 5, 7, 8, 9
why: The character notes payload has `scene` only. View blur, full Save, and mint must read and write `name`.
scope: `backend/common/interfaces/v2/pageTypes.ts` (`Page4`); `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/view/assembleV2Character/utilities/pageType4/assemblePageType4.ts`; `backend/server/v2/edit/utilities/pageType4/savePageType4.ts`; `backend/server/v2/add/pageType4/addPageType4.ts`; `backend/server/v2/edit/utilities/pageType4/savePage4Scene.ts`; `backend/server/v2/edit/editV2FieldController.ts`; `backend/server/v2/edit/editV2CharacterController.ts`; `app/src/pages/v2/hooks/updates/emptyPageType4.ts`. Owner: `page4-view.md`. Attribute `'page4Name'`. Refuse `name.length > 500` with `Notes sheet name is too long`. Do not trim. Do not unique names. Do not change scene cap checks. Do not add `features/`.
steps:
1. Add `name: string` to `Page4`. Assemble selects `name`; missing child → `name: ''`. `emptyPageType4` sets `name: ''`. Create insert may rely on the column default.
2. `savePageType4` upserts `scene` and `name`. Full Save refuses any type-4 `name` longer than 500 before `savePages`, message `Notes sheet name is too long`, no `pages` key.
3. Allowlist `'page4Name'`. `pageID > 0` updates `name` only on a type-4 page of this character. `pageID <= 0` mints like a stroke mint (index, sheet cap, shift) and stores `name` with scene `''` unless the body also carries a scene; success returns `pageID`. Longer name refuses and writes nothing.
4. Stroke mint (`savePage4Scene`) writes the live `name` from the field body when present, else `''`. Client mint wiring is T-283.
done when: Grep finds `name` on `Page4`, `assemblePageType4`, `savePageType4`, `emptyPageType4`, and `'page4Name'` on the field allowlist. A 501-character name is refused on field POST and on full Save. Server `tsc` exits 0.
depends on: T-281
open questions: none
deviations from design: none
result: `Page4`, assemble, Save, `emptyPageType4`, and the `'page4Name'` allowlist carry `name`. A 501-character name is refused on field POST and on full Save with `Notes sheet name is too long`, and page 5 stayed `Saved sheet`. Server `tsc` exits 0.

### T-283: Draw and persist the character notes-name input
status: done
source: rewrite-ledger/page4-view.md; Design 2026-12-18 answers 2, 3, 4, 5, 6, 10
why: The notes card has no name control. The designer asked for one input across the top of the page, always writable for the owner, view blur persist, Edit local until Save.
scope: `app/src/pages/v2/pageTypes/pageType4/PageType4.tsx`; `PageType4.css`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `pageType4Updates.ts`; `getV2Updates.ts`; `characterHook.tsx`. Owner: `page4-view.md`. Input `character-value`, `maxLength={500}`, `placeholder=" "`, `aria-label` `Notes sheet name`, full width of the card content, inside `.page-type-four` above `.notes-editor`. Editor fills the remainder. Owner writable on view and Edit. Non-owner `readOnly`. View blur POSTs `'page4Name'` (mint when `pageID <= 0` and the name differs from `''`). While `isEditing`, update local state only. Skip POST when the blurred string matches the snapshot. Usual view-field toast on failure. Usual `.view-edit` / `.view-quick-edit` wash from `index.css`. Do not remount the editor on name change. Do not put the name in the scene JSON. Do not add `features/`.
steps:
1. Render the input as the first child of the notes card. Shrink `.notes-editor` so the letter box still holds the band.
2. `updateNotesName` writes local `name` by `pageID` / key. Owner `onChange` uses it. Non-owner input is `readOnly` and does not POST.
3. Owner view `onBlur` calls persist. Persist skips when `isEditing`, blank, or non-owner. `pageID <= 0` sends index and applies returned `pageID` on live and snapshot, keeping the client key. Success patches snapshot `name` and the character cache. In-flight uses the existing view spinner.
4. Stroke mint POST includes the live `name`.
done when: Grep of `PageType4.tsx` finds `character-value`, `maxLength={500}`, `Notes sheet name`, and `readOnly`. Grep of `characterHook.tsx` finds `'page4Name'`. App `tsc` exits 0 or only missing `frontend-config`. Browser: two type-4 sheets keep independent names; owner can type on the view; non-owner input is read-only; Edit name survives only after Save.
depends on: T-282
open questions: none
deviations from design: none
result: `PageType4` draws `character-value`, `maxLength={500}`, `Notes sheet name`, and `readOnly` for a non-owner. `characterHook.tsx` POSTs `'page4Name'`. On `/v/2`, `Saved sheet` and `Beta sheet` stayed independent across reload. A non-owner view hid Edit, left both inputs `readOnly`, and typing did not change `Saved sheet`. An Edit rename disappeared on reload without Save; Save then reload kept `Saved again`, then the sheet was restored to `Saved sheet`. App `tsc` exits 0.

### T-284: Safehouse notes name store and persist
status: done
source: rewrite-ledger/safehouse-notes.md; Design 2026-12-18 answers 1, 4, 5
why: Safehouse General Notes import `PageType4`. The safehouse payload and field path still omit `name`.
scope: `backend/common/interfaces/safehouse/safehouse.ts` (`SafehousePage4`, `emptyPage4`, field attribute union); `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/edit/editSafehouse.ts`; `editSafehouseField.ts`; `saveSafehouseNotesScene.ts`; `app/src/pages/safehouse/safehouseHook.tsx`; `SafehouseView.tsx` (pass-through only). Owner: `safehouse-notes.md`. Attribute `'safehouseNotesName'`. Same persist rules as character `'page4Name'`. Embedded character expand uses this hook, so the name band appears there too. Do not copy `PageType4`. Do not rename `ownsThisCharacter`.
steps:
1. Add `name` to `SafehousePage4` and `emptyPage4`. View select includes `name`; missing child → `''`.
2. Full Save writes `name` and refuses length `> 500` with `Notes sheet name is too long` before page writes.
3. Allowlist `'safehouseNotesName'`. View persist mints on `pageID <= 0` like the scene mint. Stroke mint writes live `name`. While `isEditing`, name stays local until Save.
4. Hook persist and local update; `PageType4` already draws the band from T-283.
done when: Grep finds `name` on `SafehousePage4` and `'safehouseNotesName'` on the safehouse field allowlist. App and server `tsc` exit 0 or only missing config. Browser: a safehouse notes sheet keeps its name across reload after a view blur.
depends on: T-281, T-283
open questions: none
deviations from design: `LinkedSafehouseExpand.tsx` also passes `updateNotesName` and `persistNotesName`. The TODO named `SafehouseView` only. The embedded card uses the same hook, and without those handlers the shared input cannot persist.
result: `SafehousePage4` and the `'safehouseNotesName'` allowlist carry `name`. A 501-character field POST was refused and page 5 stayed `Yard sheet`. `/s/2` kept `Yard sheet` across reload. A non-owner notes input is `readOnly`. App and server `tsc` exit 0.

### T-285: Clan notes name store, persist, and PageType4 pass-through
status: done
source: rewrite-ledger/clan.md; Design 2026-12-18 answers 1, 4, 5
why: Clan General Notes is page type 2. `ClanView` and `LinkedClanExpand` build a `Page4` object that currently omits `name`.
scope: `backend/common/interfaces/clan/clan.ts` (`ClanPage2`, `emptyPage2`, `ClanFieldAttribute`); `backend/server/clan/view/viewClan.ts`; `addClan.ts`; `editClan.ts`; `editClanField.ts`; `saveClanNotesScene.ts`; `app/src/pages/clan/clanHook.tsx`; `ClanView.tsx`; `app/src/pages/v2/LinkedClanExpand.tsx`. Owner: `clan.md`. Attribute `'clanNotesName'`. Same persist rules as character `'page4Name'`. Pass `name` on both `PageType4` mounts. Do not copy `PageType4`.
steps:
1. Add `name` to `ClanPage2` and `emptyPage2`. View select includes `name`; missing child → `''`.
2. Full Save writes `name` and refuses length `> 500` with `Notes sheet name is too long`.
3. Allowlist `'clanNotesName'`. View persist mints on `pageID <= 0`. Stroke mint writes live `name`. While editing, name stays local until Save.
4. Both clan `PageType4` mounts pass `name: page.name`.
done when: Grep finds `name` on `ClanPage2` and both `PageType4` object literals. Grep finds `'clanNotesName'`. App and server `tsc` exit 0 or only missing config. Browser: a clan notes sheet keeps its name across reload after a view blur.
depends on: T-281, T-283
open questions: none
deviations from design: none
result: Both clan `PageType4` mounts pass `name: page.name`. `'clanNotesName'` is on the field allowlist. A 501-character field POST was refused and page 3 stayed `Hall sheet`. `/c/2` kept `Hall sheet` across reload. A non-owner notes input is `readOnly`. App and server `tsc` exit 0.

### T-286: Keep the letter box and paint the notes name in PDFs
status: blocked
source: rewrite-ledger/page4-view.md; `download-character.md`; Design 2026-12-18 answers 2, 11
why: The name band sits inside the letter page. Download already copies text inputs; the PDF must show the name, and the card must stay 816×1056.
scope: Measure `.page-type-four` on a character notes sheet, a safehouse notes sheet, and a clan notes sheet. Download each of those three views and confirm the name is on that PDF page. Change `downloadCharacter.ts`, `downloadSafehouse.ts`, or `downloadClan.ts` only if the name is missing from the capture. Do not resize the letter box. Record overflow; do not compress the board to hide it.
steps:
1. After T-283–T-285, measure each notes card border box. Height and width stay 816×1056. If content extent exceeds 1056, record it on this result.
2. Download a character, a safehouse, and a clan that each have a named notes sheet. The PDF page for that sheet shows the name.
3. If a download misses the name, extend that download’s existing input copy only.
done when: Measured notes-card border box is 816×1056 on the three views. Each of the three PDFs shows the notes name on that sheet’s page. Grep of the three download files still copies text `input` values.
depends on: T-283, T-284, T-285
open questions: none
deviations from design: none
result: Notes cards on `/v/2`, `/s/2`, and `/c/2` measure 816×1056 with scroll height 1056. The character Download PDF shows `Saved sheet` and `Beta sheet`. The three download files still copy text `input` values and were not edited. Download of `/s/2` and `/c/2` throws `Download ruled-line count does not match the sheet` before a file is written. The clone sits outside `.safehouse-shell` / `.clan-shell`, so the ruled selector matches the live page and not the clone. That selector is unchanged from `main`. Capturing only the notes card, or giving the clone the shell class, writes a PDF whose notes page shows `Yard sheet` or `Hall sheet`. Sidebar Download of those two views does not.

### T-287: Point ledger routes at the notes-name decision
status: done
source: rewrite-ledger/page4-view.md; Design 2026-12-18
why: A later agent looking up a notes-sheet name must land on `page4-view.md` without scanning.
scope: `rewrite-ledger/00-START-HERE.md`; `rewrite-ledger/00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`; `rewrite-ledger/quick-view-inputs.md`; `rewrite-ledger/schema-on-boot.md`; `rewrite-ledger/download-character.md`; `rewrite-ledger/add-page-type-1.md` (catalog sentence only). Do not add an L1 user-objective key. Do not change catalog identity.
steps:
1. Confirm the Order revisions on those ledger files still match the executed behavior. Fix a stale sentence; do not add a second canonical home.
2. Grep `Type 4 has no catalog name` and keep that rule. The on-page name must not be described as a catalog name.
done when: Ledger start panels route “notes sheet name” to `page4-view.md`. Grep of `feature-inventory.md` still says type 4 has no catalog name.
depends on: T-286
open questions: none
deviations from design: none
result: Ledger start panels route “notes sheet name” and “Notes sheet name” to `page4-view.md`. `feature-inventory.md` still says type 2, type 3, and type 4 have no catalog name, and that the on-page notes name is not catalog identity. `page4-view.md` and `add-page-type-1.md` still say type 4 has no catalog name. No ledger sentence needed a correction.

### T-288: Match safehouse and clan ruled-line counts on the download clone
status: proposed
source: T-286 result; `downloadSafehouse.ts`; `downloadClan.ts`
why: Sidebar Download of a safehouse or a clan throws `Download ruled-line count does not match the sheet`. The ruled selectors start with `.safehouse-shell` or `.clan-shell`. html2pdf appends the clone on `document.body`, outside that shell, so the live page matches and the clone does not. This predates the notes-name band. The selector is unchanged from `main`.
scope: `app/src/pages/safehouse/downloadSafehouse.ts`; `app/src/pages/clan/downloadClan.ts`. Do not change the notes-name input. Do not edit `downloadCharacter.ts`. Do not resize the letter box.
steps:
1. Make the live page and the clone return the same ruled-line nodes. The clone is not inside `.safehouse-shell` or `.clan-shell`.
2. Download `/s/2` and `/c/2` and confirm each file is a letter PDF whose notes page shows the sheet name.
done when: Download of `/s/2` and `/c/2` writes a PDF. The notes page of each PDF shows that sheet’s name. Grep of both download files still copies text `input` values.
depends on: none
open questions: none
deviations from design: none
result:

### T-279: Make the Goal gray bar match the h1 height and sit flush
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 Goal bar answers 1–4
why: The Goal `h1` and `#f3f3f3` value box currently have different heights, a 5px gap, and midline alignment. The designer said the gray bar matches the `h1` height and the two bars are flush.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Goal/Goal.css`. Owner: `page1-view.md`. Do not change `Goal.tsx` markup unless a done-check cannot pass from CSS alone. Do not restyle other `h1`s, `View.css` `.v2 h1`, GeneralInfo, or global `character-value` heights. Do not add `features/`.
steps:
1. On `.goal-v2`, drop the 5px gap between the `h1` and the value (`margin-right` 0 or equivalent). Tops and bottoms of the `h1` and the value box share one line.
2. Grow the view `p.character-value` and the Edit `input.character-value` to the Goal `h1` used height. Override the global 17.38px / 1.2em / `:placeholder-shown` heights on this row only. Leave `.v2 h1` padding, min-height, color, and background unchanged.
3. Center the Kalam ink vertically in that taller box on view `p` and Edit `input`. Keep `#f3f3f3` on view/blank and mid teal `rgb(159, 199, 212)` / hover `rgb(145, 181, 194)` on `.view-edit`.
4. View, Edit, and `/v/blank` use the same joined height so the Edit toggle does not move the Goal row.
done when: Grep of `Goal.css` finds no `margin-right: 5px` on the Goal `h1`. Grep of `View.css` still finds `.v2 h1` `padding: 4px` and `min-height: 16px`. Browser measure on `/v/blank`, character view, and Edit: Goal `h1` height equals the value-box height; gap between `h1` right and value left is 0; tops equal; bottoms equal. App `tsc` exits 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: none
result: `.goal-v2` stretches; Goal `h1` `margin-right: 0`; view `p` and Edit `input` grow to the `h1` used height 24. Blank, view, and Edit: gap 0, tops equal, bottoms equal. View `p` ink mid delta 0. Edit teal and hover kept. `.v2 h1` padding/min-height unchanged.

### T-280: Remeasure page type 1 after the taller Goal bar
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 Goal bar; T-278 fit rule
why: Growing the Goal value box to the `h1` height adds row height. The letter-box fit rule still applies.
scope: Measure `.page-type-one` on a real character view, Edit, and `/v/blank` after T-279. If content extent `> 1056`, set Descriptions `max` to 4 and update the cap on `page1-view.md` and `edit-character.md`. Do not compress fonts, dice, or other blocks. Do not record overflow as the fit result.
steps:
1. After T-279, measure the type-1 card border box and content extent on view, Edit, and blank.
2. If any content extent is taller than 1056, set Descriptions `max` to 4, draw only the first 4 rows, keep later stored rows hidden on the payload, and revise the cap sentences on `page1-view.md` and `edit-character.md`.
3. If height is within 1056, leave cap 5 and record the measured heights on this TODO result.
done when: Measured `.page-type-one` content extent is `<= 1056` on view, Edit, and `/v/blank`, with Descriptions `max` 5 or 4 as that measurement requires. Grep of `Descriptions.tsx` matches that max.
depends on: T-279
open questions: none
deviations from design: none
result: Border box stayed 816×1056. Content extent: blank 1039.45, view 1043.55, Edit 1048.55, all `<= 1056`. Descriptions `max` stays 5. Growing the Goal value box to the `h1` height did not add row height.

### T-275: Draw Goal on page type 1
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 answers 1, 2, 6, 7, 9
why: Page type 1 has no Goal line. The designer named a one-line `h1` **Goal** above Stats with a `#f3f3f3` value box.
scope: `app/src/pages/v2/pageTypes/pageType1/PageType1.tsx`; new `app/src/pages/v2/pageTypes/pageType1/components/Goal/Goal.tsx` and `Goal.css`. Owner: `page1-view.md`. Read `characteristicsInfo.goals` for that `pageID`. Do not remount v1 `GoalsDisplay`. Do not add play-time persist. Do not add `features/`. Do not restyle other `h1`s or GeneralInfo underlines.
steps:
1. Mount Goal between `GeneralInfoDisplay` and `StatsDisplay` on every page-type-1 card.
2. Render one line: `h1` **Goal**, then the value. View uses `p.character-value`. Edit (`EditingContext`) uses `input.character-value` with `placeholder=" "` and `maxLength={500}`. Blank uses `blankInk`. No `border` class.
3. Value box background `#f3f3f3`. In `.view-edit`, that input uses mid teal `rgb(159, 199, 212)` and hover `rgb(145, 181, 194)`. Keep `.v2 h1` color, background, and padding on the Goal `h1`. Goal CSS may set that `h1` width so heading and box share the line.
4. Display text joins every `goals[].goal` in `id` order with `,` and no added space. Empty or missing `goals` draws an empty box. Wire Edit through T-276 in the same Execute if both are named.
done when: Grep of `PageType1.tsx` finds Goal mounted after GeneralInfo and before Stats. Grep of `Goal.tsx` finds `h1` text Goal, `character-value`, `maxLength={500}`, `blankInk`, join `','`, and no `persistViewField`. Grep of `Goal.css` finds `#f3f3f3` and `rgb(159, 199, 212)`. App `tsc` exits 0 or only missing `frontend-config`. `/v/blank` Goal ink is empty.
depends on: none
open questions: none
deviations from design: none
result: Goal mounts between GeneralInfo and Stats on every type-1 card. View/blank draw `p.character-value`; Edit draws `input.character-value` `maxLength={500}`. Box `#f3f3f3`; Edit teal `rgb(159, 199, 212)`. `/v/blank` Goal ink empty. App tsc 0 with local `frontend-config`.

### T-276: Edit and Save the page-1 Goal string
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 answers 3, 4, 6, 7, 9; Order answers 2026-12-18 comma / refuse
why: Goal is drawn from `goals[]` but the v2 slice has no `updateGoal`. Save already calls `saveGoals`. Extra stored rows must collapse to the concatenated string.
scope: `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `Goal.tsx`; `backend/server/v2/view/assembleV2Character/utilities/pageType1/utilities/getCharacteristics/utilities/getGoals.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveCharacteristics/utilities/saveGoals.ts`. Owner: `page1-view.md` / `edit-character.md`. Keep payload `Goal[]`. Do not add a field-POST attribute. Do not change v1 `saveGoals`. Do not ALTER `varchar(500)`.
steps:
1. Add `updateGoal(pageID, value: string)` on the page-1 update path. Local state becomes one `Goal`: keep `goals[0].id` when present, else `id` 0; `goal` is the edited string. Drop other array entries from local state.
2. Wire `Goal.tsx` Edit `onChange` to that updater. No `onBlur` persist.
3. `getGoals` orders by `id` so concatenate order is stable.
4. On full Save, `saveGoals` writes at most one row: join posted `goal` strings in posted order with `,` and no added space, keep the first posted `id` when it is non-zero, delete other ids for that `pageID`. Empty join deletes all rows for that page (same as posting `[]`).
5. Client Edit input keeps `maxLength={500}`. If the string that would be written is longer than 500, refuse the Save. Do not trim. Do not widen the column. A refused Save uses the existing failed-Save path (`edit-character.md`).
done when: Grep finds `updateGoal` in `UpdateInterfaces.ts`, `pageType1Updates.ts`, `getV2Updates.ts`, and `Goal.tsx`. Grep of `getGoals.ts` finds `order by id`. Grep of `saveGoals.ts` finds a single-row write path and a length-500 refuse. Grep of `viewPersist` finds no Goal attribute. Server and app `tsc` exit 0 or only missing config modules.
depends on: T-275
open questions: none
deviations from design: Failed-Save toast and `{ message: 'Goal is too long' }` also landed in `characterHook.tsx` and `editV2CharacterController.ts`, the existing failed-Save owners named by step 5.
result: `updateGoal` writes one local Goal. `getGoals` orders by `id`. Save joins with `,`, writes one row, and refuses length > 500. Stored `alpha`/`beta` drew `alpha,beta`. Save of `Hold the line` survived reload. A 501-character Goal toasted `Goal is too long` and left the DB unchanged. A second type-1 sheet saved its own Goal.

### T-277: Lower Descriptions live cap from 6 to 5
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 answer 5; Order answer 2026-12-18 hidden
why: Goal needs one Descriptions row of height. Live `max = 6` disagrees with the ledger cap 5.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/descriptions/Descriptions.tsx` (`max` and drawn rows). Owner: `page1-view.md`. Keep the full `descriptions` array on character state and on full Save. Do not change the four-field row, header widths, or zebra selector. Do not change Flaws, Reputation, or Emotions caps. Do not add a Save refuse or delete for hidden rows.
steps:
1. Set `max` to 5. Draw only the first 5 rows of `descriptions ?? []`. Leftover pads and the Edit insert row follow that drawn count versus `max`.
2. Keep rows past index 4 on the payload. Do not render them. Do not strip them in `updateDescription` / `insertDescription` / Save.
done when: Grep of `Descriptions.tsx` finds `const max = 5` and finds no `const max = 6`. Grep finds a slice or equivalent that draws at most `max` rows. App `tsc` exits 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: none
result: `const max = 5` and `rows.slice(0, max)`. Six stored rows drew five; Save left all six in `v2descriptions`.

### T-278: Fit page type 1 after Goal; drop Descriptions to 4 if needed
status: done
source: rewrite-ledger/page1-view.md; Design 2026-12-18 answer 8
why: One dropped Descriptions row may not free the height of an inline `h1` plus a value box. The designer said drop another Descriptions row if the card still overflows.
scope: Measure `.page-type-one` on a real character view, Edit, and `/v/blank`. If height `> 1056`, set Descriptions `max` to 4 and update the cap on `page1-view.md` and `edit-character.md`. Do not compress fonts, dice, or other blocks. Do not record overflow as the Goal fit result.
steps:
1. After T-275 and T-277, measure the type-1 card border box at 816×1056 on view, Edit, and blank.
2. If any of those is taller than 1056, set Descriptions `max` to 4, draw only the first 4 rows, keep later stored rows hidden on the payload, and revise the cap sentences on `page1-view.md` and `edit-character.md`.
3. If height is within 1056, leave cap 5 and record the measured heights on this TODO result.
done when: Measured `.page-type-one` height is `<= 1056` on view, Edit, and `/v/blank`, with Descriptions `max` 5 or 4 as that measurement requires. Grep of `Descriptions.tsx` matches that max.
depends on: T-275, T-277
open questions: none
deviations from design: none
result: Border box stayed 816×1056. Content extent: blank 1039.45, view 1043.55, Edit 1048.55, all `<= 1056`. Descriptions `max` stays 5.

### T-273: Clan field-POST and Save cache write-through (safehouse-shaped)
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 Capability quick-edit (answers: safehouse-shaped cache for all field POSTs)
why: Clan `postField` and full Save never `cacheClan`, so hover-preload / revisit can restore the first GET and play-time Capability (and every other field POST) looks like it did not stick.
scope: `app/src/pages/clan/clanHook.tsx` (`postField`, `save`, new `cacheLive` helper). Owner: `clan.md`. Mirror `safehouseHook` `cacheLive` / Save `cacheSafehouse`. Do not change field attributes, allowlists, or UI. Do not add `features/`.
steps:
1. Add `cacheLive()` that, when live `clan.id > 0`, dispatches `cacheClan({ id, clanInfo: Promise.resolve(structuredClone(live)) })`.
2. Call `cacheLive()` after a successful `postField` response (`data.success`), for every attribute (including notes mint paths that already succeed through this helper or an equivalent success branch).
3. After a successful full `save` that replaces live + snapshot from the response, also `cacheLive()` (or the same `cacheClan` + `Promise.resolve` clone of that response).
done when: Grep of `clanHook.tsx` finds `cacheLive` (or equivalent) called from successful `postField` and successful `save`. Grep finds no other clan field-POST success path that omits cache write-through. App tsc 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: none
result: `cacheLive` on successful `postField`, `persistNotesScene`, and full `save`. App tsc only missing `frontend-config` / `server-config`.

### T-274: Capability blur skip-if-matches snapshot
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 Capability quick-edit (answers: skip if matches; keep always-input play-time)
why: `remember` advances the snapshot on every view `setCapability`, so a character-style skip would always no-op. Capability must stay play-time and only POST when the blurred value differs from the last-persisted snapshot.
scope: `app/src/pages/clan/clanHook.tsx` (`setCapability`, `blurCapability`, snapshot patch on `clanCapability` success). Owner: `clan.md`. UI in `PageTypeClan.tsx` already always-input — verify only; do not flip Clan Name to play-time. Do not change gift/kith/kin/treasury skip rules in this TODO. Do not add `features/`.
steps:
1. While `!isEditing`, `setCapability` updates live clan only (do not copy Capability into `snapshotRef` / `setSnapshot`). While `isEditing`, keep the existing `write` / `remember` path (snapshot frozen until Save/Revert).
2. `blurCapability`: if `canPersist` would fail, return as today. Else if the matching type-1 page on `snapshotRef` has `capability === value`, skip the POST. Otherwise `postField(..., 'clanCapability', value)`.
3. On successful `clanCapability` POST, patch that page’s `capability` on the snapshot (live already holds the value) and rely on T-273 `cacheLive` for the cache (call patch before or with that success path; do not double-toast).
4. Confirm `PageTypeClan` still renders Capability as always-visible `input` with `onChange`/`onBlur` wired; blank `readOnly` unchanged.
done when: Grep of `blurCapability` / Capability persist path finds a snapshot equality skip. Grep of view `setCapability` path shows snapshot is not advanced on each Capability keystroke while not editing. Grep of `PageTypeClan.tsx` still finds always-`input` Capability (not view `p`). App tsc 0 or only missing `frontend-config`.
depends on: T-273
open questions: none
deviations from design: none
result: View `setCapability` live-only; `blurCapability` skips when snapshot matches; success patches snapshot capability. `PageTypeClan` still always-`input`. App tsc only missing config modules.

### T-271: Write linkedClanName into home catalog on successful character Save
status: done
source: Design 2026-12-16 (catalog after Save for + Clan; reverse = same as safehouse)
why: List GET and CharacterRow already show `linkedClanName`, but Save’s `updateCatalogInfo` omits it, so the flag stays stale until a list refetch.
scope: `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (`linkedClanName` helper next to `linkedSafehouseNames`); `app/src/pages/v2/hooks/characterHook.tsx` (`saveCharacterToBackend` success `updateCatalogInfo` only). Owner: `character-clan-link.md` / `edit-character.md`. Do not patch clan-row `linkedCharacterNames` (safehouse reverse also stays until next GET). Do not dispatch on add/delete click. Do not add a route or `features/`.
steps:
1. Export `linkedClanName(character): string | null` from the sole type-6 page’s `name`, or `null` when none.
2. On successful full Save, pass `linkedClanName: linkedClanName(data)` in the existing `updateCatalogInfo` payload beside extras and safehouse names (explicit `null` clears the icon).
done when: Grep of `pageType1Updates.ts` finds `export function linkedClanName`. Grep of `characterHook.tsx` Save dispatch finds `linkedClanName: linkedClanName(data)`. App tsc 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: Widened `spliceBlankAfter` blank union to include `Page6` so `addClanLinkAfter` typechecks (pre-existing miss on main; same file).
result: `linkedClanName` helper; Save `updateCatalogInfo` includes `linkedClanName(data)`. App tsc only missing `frontend-config`.

### T-272: Restore catalog extras, safehouse names, and clan name on leave-warn
status: done
source: Design 2026-12-16 (parity F; match extras/safehouse/clan on snapshot restore)
why: `restoreCatalogFromSnapshot` only rewrites identity fields, so a leave after a local clan link (or other catalog-affecting draft) can leave a stale home-row icon when Save never ran — or drop extras that Save had written earlier if identity restore omits them.
scope: `app/src/pages/v2/hooks/characterHook.tsx` (`restoreCatalogFromSnapshot` only). Owner: `edit-character.md` / `character-clan-link.md`. Reuse `otherPageType1Names`, `linkedSafehouseNames`, `linkedClanName` from T-271. Do not warn on Revert. Do not change dirty detection.
steps:
1. In `restoreCatalogFromSnapshot`, pass `otherPageType1Names`, `linkedSafehouseNames`, and `linkedClanName` derived from `revertedCharacter` (explicit `null` / arrays so the reducer does not preserve draft values).
done when: Grep of `restoreCatalogFromSnapshot` finds all three of `otherPageType1Names`, `linkedSafehouseNames`, `linkedClanName`. App tsc 0 or only missing `frontend-config`.
depends on: T-271
open questions: none
deviations from design: none
result: Leave-warn restore passes extras, safehouse names, and `linkedClanName` from the snapshot.

### T-270: Disable Sigil modal frame clip; keep Frame label
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design: always-visible strokes; Frame label OK)
why: Excalidraw clips frame children; strokes drawn inside the guide disappear outside the square while non-children stay visible.
scope: `app/src/pages/clan/ClanSigilModal.tsx` only. Owner: `clan-sigil.md`. Do not change sheet preview / `exportingFrame` crop. Do not force `frameId` membership. Do not hide the Frame name.
steps:
1. Set `appState.frameRendering` to `{ enabled: true, name: true, outline: true, clip: false }` in `initialData` and re-assert on the post-frame `updateScene` center path.
2. Leave export / preview crop unchanged.
done when: Grep of `ClanSigilModal.tsx` finds `frameRendering` with `clip: false` and `name: true`. Grep of `clanSigilScene.ts` / export still uses frame crop. App tsc 0 or only missing `frontend-config`. Browser: strokes that cross the guide edge stay fully visible in the modal.
depends on: none
open questions: none
deviations from design: none
result: `SIGIL_FRAME_RENDERING` with `clip: false`, `name: true` in initialData and center `updateScene`.

### T-269: Mount Sigil board-measured; wait for guide frame before center
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design: still top-left after T-268; constructor API before initialData)
why: `excalidrawAPI` runs in the constructor before async `initialData`; `getSceneElements()` is empty, missing-frame path locked `(0,0)`, and constructor `width`/`height` are `window.inner*`.
scope: `app/src/pages/clan/ClanSigilModal.tsx` only. Owner: `clan-sigil.md`. Do not change `withGuideFrame` scene `x`/`y`. Do not change store, preview crop, or PDF. Do not use `fitToContent` / `fitToViewport`. Do not upgrade Excalidraw.
steps:
1. Measure `.clan-sigil-modal-board` (`getBoundingClientRect`); mount `<Excalidraw>` only after width/height > 0.
2. Put computed `centerScrollOn` scroll (board size, frame at scene 0,0 / `frameSize`) in `initialData.appState`; start pan-lock at those values.
3. On API: wait until `findSigilFrame` succeeds (rAF; do **not** mark centered if missing); re-assert scroll via `updateScene` using the **board** rect.
4. Leave `clanSigilScene.ts` frame origin alone.
done when: Grep of `ClanSigilModal.tsx` finds board measure / deferred mount (`initialData` null until sized), wait-for-frame (no missing-frame → lock `(0,0)` done path), and board-based `scrollToCenterFrame` / `updateScene`. Grep of `clanSigilScene.ts` still has guide frame at `x: 0` / `y: 0`. App tsc 0 or only missing `frontend-config`. Browser: dashed frame visually centered in the modal board.
depends on: none
open questions: none
deviations from design: none
result: Board measure → mount with centered `initialData`; API waits for guide frame then re-asserts board-based scroll; never locks `(0,0)` for missing frame.

### T-268: Center Sigil frame via computed scroll + updateScene
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design: still top-left after T-267; React setState race)
why: `scrollToContent` uses async `setState`; locking from immediate `getAppState()` captures `(0, 0)` and `onScrollChange` snaps the real center back.
scope: `app/src/pages/clan/ClanSigilModal.tsx` only. Owner: `clan-sigil.md`. Keep size wait from T-267. Do not change `withGuideFrame` scene `x`/`y`. Do not change store, preview crop, or PDF. Do not use `fitToContent` / `fitToViewport`. Do not upgrade Excalidraw.
steps:
1. Keep waiting until editor `width`/`height` > 0 (rAF; optional `refresh()`).
2. Find the guide frame. Compute scroll with Excalidraw `centerScrollOn` at zoom 1 (no offsets): `scrollX = width/2 - (frame.x + frame.width/2)`, `scrollY = height/2 - (frame.y + frame.height/2)`.
3. Apply with `api.updateScene({ appState: { scrollX, scrollY, zoom: 1 }, captureUpdate: NEVER })`. Set pan lock to those **computed** values. Do not use `scrollToContent` + immediate `getAppState` for the lock (may omit `scrollToContent` entirely).
4. Keep ignoring `onScrollChange` until centered. Leave `clanSigilScene.ts` frame origin alone.
done when: Grep of `ClanSigilModal.tsx` finds the computed center formula (or `width/2` + frame center) and `updateScene` applying `scrollX`/`scrollY`; does not pan-lock from post-`scrollToContent` `getAppState`. Grep of `clanSigilScene.ts` still has guide frame at `x: 0` / `y: 0`. App tsc 0 or only missing `frontend-config`. Browser: dashed frame visually centered in the modal board.
depends on: none
open questions: none
deviations from design: none
result: `scrollToCenterFrame` + `updateScene`; pan-lock uses computed scroll; no `scrollToContent`. Superseded by T-269 (empty scene at API constructor).

### T-267: Defer Sigil viewport center until editor has size
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design: frame still top-left; zero-size race / Excalidraw #7365)
why: T-266 called `scrollToContent` in `excalidrawAPI` before `width`/`height` were set, so the guide frame stayed top-left (designer screenshot).
scope: `app/src/pages/clan/ClanSigilModal.tsx` only. Owner: `clan-sigil.md`. Do not change `withGuideFrame` scene `x`/`y`. Do not change store, preview crop, or PDF. Do not use `fitToContent` / `fitToViewport`. Do not upgrade Excalidraw.
steps:
1. After the Excalidraw API is set, do **not** center immediately. Wait until `api.getAppState().width` and `height` are both `> 0` (retry with `requestAnimationFrame`; small attempt cap). Optionally `api.refresh()` once sized.
2. Then find the guide frame, call `api.scrollToContent(frame)` with no fit/zoom options, read `scrollX`/`scrollY` from `getAppState()`, set the pan lock to those values, force zoom 1 if needed.
3. While waiting or centering, ignore / defer `onScrollChange` pan-lock so scroll `(0, 0)` is not locked as final. Run once per modal open.
4. Leave `clanSigilScene.ts` frame origin alone.
done when: Grep of `ClanSigilModal.tsx` finds a size wait (`width`/`height` or equivalent) before `scrollToContent`, and finds no fit opts on that call. Grep of `clanSigilScene.ts` still has guide frame at scene `x: 0` / `y: 0` (no center rewrite). App tsc 0 or only missing `frontend-config`. In the browser, open Sigil empty and with drawings: dashed frame is visually centered in the modal board (not top-left); zoom 1; pan locked; sheet preview crop unchanged.
depends on: none
open questions: none
deviations from design: none
result: `waitThenCenter` rAF-retries until `width`/`height` > 0 (cap 60), optional `refresh()`, then `scrollToContent` + pan-lock; `onScrollChange` ignored until centered. Frame scene origin unchanged. Superseded in practice by T-268 (stale `getAppState` after async `setState`).

### T-266: Center Sigil guide frame in the modal viewport
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design: viewport center; designer: viewpoint → viewport)
why: The locked dashed frame sits at scene (0,0) with pan locked to scroll (0,0), so it appears top-left in the modal instead of centered.
scope: `app/src/pages/clan/ClanSigilModal.tsx` only (pan lock / API ready). Owner: `clan-sigil.md`. Do not change `withGuideFrame` scene `x`/`y`. Do not change store, preview crop, or PDF. Do not upgrade Excalidraw.
steps:
1. When the Excalidraw API is ready, find the guide frame (`CLAN_SIGIL_FRAME_ID` / `findSigilFrame`), call `api.scrollToContent(frame)` with **no** `fitToContent` / `fitToViewport` (zoom stays 1).
2. Read the resulting scroll from `api.getAppState()` (or equivalent on 0.18.1). Set the pan-lock ref to that `scrollX` / `scrollY` and mark it captured so `onScrollChange` keeps that lock.
3. Do not relocate the frame element in scene space. Do not persist scroll.
done when: Grep of `ClanSigilModal.tsx` finds `scrollToContent` and does not add fit/zoom options that change zoom away from 1. Grep of `clanSigilScene.ts` `buildGuideFrame` / `withGuideFrame` still places the frame without a “center” scene-coordinate rewrite. App tsc 0 or only missing `frontend-config`. In the browser, open the Sigil modal empty and with a saved drawing: the dashed frame is visually centered in the board; zoom stays 1; pan stays locked; sheet preview crop unchanged.
depends on: none
open questions: none
deviations from design: none
result: On API ready, `scrollToContent(frame)` then pan-lock from `getAppState()`; zoom forced to 1 if needed. Frame scene origin unchanged. Superseded in practice by T-267 (eager call ran before editor size).

### T-261: Clan Sigil schema, payload, assemble
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (Design answers 1–3, 11)
why: Sigil needs a Notes-shaped `sigil` text column and `ClanPage1.sigil` end-to-end before UI can persist.
scope: `backend/common/interfaces/clan/clan.ts` (`ClanPage1`, `emptyPage1`); `backend/server/clan/clan.sql`; unindexed `backend/server/db/ensureSchema.ts` (`ensureClanTables`); `backend/server/clan/view/viewClan.ts` (`assemblePage1`); `backend/server/clan/add/addClan.ts` only if the insert lists columns. Owner: `clan-sigil.md`. Do not add a field-POST attribute. Do not edit Notes tables.
steps:
1. Add `sigil: string` to `ClanPage1`; `emptyPage1` sets `sigil: ''`.
2. `clan.sql` and `ensureClanTables` create/table body include `sigil text not null default ''`. Also `alter table clanPage1 add column if not exists sigil text not null default ''` so existing DBs gain the column.
3. `assemblePage1` selects and returns `sigil` (missing/non-string → `''`).
4. Create path: new `clanPage1` rows get default `''` (explicit insert column only if the statement lists columns without defaults).
done when: Grep of `clan.ts` finds `sigil` on `ClanPage1` and `emptyPage1`. Grep of `clan.sql` and `ensureSchema.ts` finds `sigil`. Grep of `viewClan.ts` finds `sigil` in the page-1 select/return. Backend tsc 0 or only pre-existing. `rg "clanSigil|sigilScene" backend app` is 0 (name is `sigil`).
depends on: none
open questions: none
deviations from design: none
result: `sigil` on `ClanPage1` / `emptyPage1`; DDL + `add column if not exists`; assemble returns it. Create still inserts `(pageID)` only (default `''`).

### T-262: Clan full Save writes and caps Sigil
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (answers 1–3)
why: Modal edits stay local until sheet Save; Save must persist and refuse over-cap/unreadable scenes.
scope: `backend/server/clan/edit/editClan.ts` (`readPage1`, `writeHeader`, pre-write cap gate). Owner: `clan-sigil.md`. Cap constant `NOTES_SCENE_MAX_BYTES` from `notesScene.ts`. Do not add `/field` handling for sigil. Do not change Notes stroke path.
steps:
1. `readPage1` requires `typeof page.sigil === 'string'`; include `sigil` on the posted page-1 shape.
2. Before page writes, if any type-1 `sigil` is over `NOTES_SCENE_MAX_BYTES` UTF-8 or non-empty and not readable Notes-shaped JSON, respond `{ message: 'Sigil is limited to 100 MB' }` with no `pages` key and write nothing (mirror Notes full-Save gate / `clanNotesScenesWithinCap` pattern).
3. `writeHeader` upsert includes `sigil` (insert + `on conflict` update).
4. `''` and shrinks succeed.
done when: Grep of `editClan.ts` finds `sigil` in read/write and the exact refusal message `Sigil is limited to 100 MB`. Grep finds `NOTES_SCENE_MAX_BYTES`. Grep of `editClanField.ts` for `sigil` is 0. Backend tsc 0 or only pre-existing.
depends on: T-261
open questions: none
deviations from design: none
result: `clanSigilsWithinCap` + `writeHeader` upsert `sigil`; refuse message exact. No field POST.

### T-263: Sigil Edit teal, preview box, modal shell
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (answers 4, 7–10)
why: Edit-only clickable teal box and Cancel/Save modal host before wiring Excalidraw.
scope: `app/src/pages/clan/PageTypeClan.tsx`; `PageTypeClan.css`; `clanHook.tsx` (`setSigil`); new modal component under `app/src/pages/clan/` (e.g. `ClanSigilModal.tsx`). Owner: `clan-sigil.md`. Do not field-POST. Do not open outside `.view-edit`. Blank stays inert.
steps:
1. Hook: `setSigil(pageID, value: string)` updates that page-1 `sigil` locally only.
2. `.clan-sigil-box` under `.view-edit` (not blank): button/control, solid teal `rgba(173, 216, 230)`, pointer, click opens modal. Non-edit / blank: not a control; white empty box.
3. When a preview `img` exists, keep a teal wash over it in Edit (gradient or overlay), not teal-only-when-empty.
4. Modal: dialog with **Cancel** / **Save**, large board area (~min(90vw, 900px) × ~min(80vh, 700px) or equivalent). Cancel closes without calling `setSigil`. Save may no-op until T-264 wires the scene; shell must exist.
5. Remove `aria-hidden` from the interactive sigil chrome; keep accessible name (e.g. Sigil).
done when: Grep of `PageTypeClan.css` finds `.view-edit` teal on `.clan-sigil-box`. Grep of clan slice finds Cancel and Save on the modal and `setSigil` in the hook. Grep of `clanHook` / field POST helpers for a sigil attribute is 0. App tsc 0 or only missing `frontend-config`.
depends on: T-261
open questions: none
deviations from design: none
result: Edit-only teal button + `::after` wash; `ClanSigilModal` Cancel/Save shell; `setSigil` local only.

### T-264: Sigil Excalidraw modal — lockdown, frame, crop Save, preview
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16 (answers 1, 5–6, 8); `page4-view.md`
why: Modal must match Notes lockdown, seed a locked dashed frame, and commit a frame-cropped scene locally with a sheet preview.
scope: `app/src/pages/clan/` Sigil modal + `PageTypeClan.tsx` preview; reuse `@excalidraw/excalidraw@0.18.1` and Notes UIOptions/zoom/pan/wheel patterns from `PageType4.tsx` (import helpers or mirror; do not fork Notes into a second full-page board; do not add `shared/`). Owner: `clan-sigil.md`. Cap `NOTES_SCENE_MAX_BYTES`.
steps:
1. Mount Excalidraw in the modal with Notes lockdown: zoom 1; pan lock; wheel rules; `UIOptions.canvasActions` load/export/save/image false; `aiEnabled` false; no WelcomeScreen/MainMenu; hover toolbar/undo/help; hide `.zoom-actions`. No `ui` / `setViewport`.
2. On open: load `page.sigil` via the same read rules as Notes; ensure a stable-id dashed `frame` with `locked: true` and width/height = live `.clan-sigil-box` client size. Re-force lock/size if altered. Drawing outside allowed.
3. Save: build persisted JSON like Notes (`elements` without `isDeleted`, referenced `files` only). If only the guide frame remains, set `sigil` to `''`. If UTF-8 length > `NOTES_SCENE_MAX_BYTES`, toast and keep modal open. Else `setSigil`, refresh preview, close.
4. Preview: from stored `sigil`, export a frame crop to an `img` inside `.clan-sigil-box` (prefer 0.18.1 frame export API if present; else crop to frame bounds). Empty `sigil` → no img / white box (do not show the dashed frame on the sheet). Verify export API against installed 0.18.1; do not upgrade the package.
5. Clear path is deleting drawable objects then Save (no separate Clear control).
done when: Grep of the Sigil modal finds Notes-like `UIOptions` / zoom lock / `locked` frame / `NOTES_SCENE_MAX_BYTES`. Grep finds no field POST for sigil. In browser: Edit → open → draw inside frame → Save → box shows art with teal wash → sheet Save → reload retains; Cancel discards; content only outside the frame does not appear in the box. App tsc 0 or only missing `frontend-config`.
depends on: T-262, T-263
open questions: none
deviations from design: none
result: Modal mirrors Notes lockdown; `exportToBlob({ exportingFrame })` on 0.18.1 for preview; guide frame id `clan-sigil-frame` re-forced; frame-only → `''`. Browser path not run in this environment (no `frontend-config` / live DB).

### T-265: Clan PDF paints Sigil preview
status: done
source: rewrite-ledger/clan-sigil.md, 2026-12-16
why: Letter download must show the Sigil art, not an empty box.
scope: `app/src/pages/clan/downloadClan.ts` only. Owner: `clan-sigil.md`. Do not edit `downloadCharacter.ts` / `downloadSafehouse.ts`.
steps:
1. Ensure the live `.clan-sigil-box` preview `img` (or canvas) survives into the html2pdf clone, or bake it the way Notes canvases are pinned if the cloner drops it.
2. Empty sigil stays an empty box. Do not invent a dashed frame in the PDF.
done when: Grep of `downloadClan.ts` finds handling for `.clan-sigil-box` or its preview `img`. App tsc 0 or only missing `frontend-config`. Browser: a clan with a saved Sigil downloads a PDF page where that art is visible in the Sigil square.
depends on: T-264
open questions: none
deviations from design: none
result: `bakeSigilPreviews` rasters live `.clan-sigil-preview` into the clone; empty clears the box.

### T-259: Raise clan list/treasury caps to blank line counts
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 blank PDF (answer: raise to blank; pitch/gap/borders stay vault)
why: Caps 16/8/10 and 10 treasury bands underfill the official blank (~28/20/17/17).
scope: `backend/common/interfaces/clan/clan.ts` (`CLAN_GIFT_CAP`, `CLAN_KITH_CAP`, `CLAN_KIN_CAP`, add `CLAN_TREASURY_BANDS = 17`); `app/src/pages/clan/PageTypeClan.css` treasury height; UI already pads via those constants. Owner: `clan.md`. Server edit paths already import the constants — do not hardcode old numbers. Do not change `textareaCaps.clanTreasury` 1350. Do not change schema column types.
steps:
1. Set `CLAN_GIFT_CAP = 28`, `CLAN_KITH_CAP = 20`, `CLAN_KIN_CAP = 17`. Export `CLAN_TREASURY_BANDS = 17`.
2. Treasury textarea min/max/height `calc(17 * 17.38px)` (or `CLAN_TREASURY_BANDS` if referenced from CSS via a custom property set in TS — CSS literal `17` is fine if the constant is documented in clan.md).
3. Grep app+backend for leftover hardcoded `16`/`8`/`10` clan list caps and `calc(10 * 17.38px)` on clan treasury; expect zero.
done when: Grep of `clan.ts` finds caps 28/20/17 and `CLAN_TREASURY_BANDS`. Grep of `PageTypeClan.css` finds `calc(17 * 17.38px)` (or equivalent). Grep of `editClan.ts` / `editClanField.ts` still uses `CLAN_*_CAP` (no literal 16/8/10 for those lists). App/backend tsc 0 or only pre-existing errors.
depends on: none
open questions: none
deviations from design: none
result: Caps 28/20/17 + `CLAN_TREASURY_BANDS`; treasury `calc(17 * 17.38px)`. Server still uses `CLAN_*_CAP`.

### T-260: Clan blank geometry (sigil ratio, columns, Name label)
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 blank PDF (answers: vault pitch/gap/borders; raise caps in T-259)
why: Square sigil, equal gift columns, 220px right col, and flat 13px Clan Name still disagree with the PDF.
scope: `app/src/pages/clan/PageTypeClan.css`; `PageTypeClan.tsx` / `ClanGiftList.tsx` only if header grid classes need a shared track. Owner: `clan.md`. Keep list outer `#bdbdbd` borders. Keep Sigil→Kith `17.38px` gap. Keep QE washes.
steps:
1. Right column ≈ **229px** (not 220). Sigil box: drop `aspect-ratio: 1`; height from blank ratio **164/229** of column width (e.g. `aspect-ratio: 229 / 164` width/height, or explicit height).
2. Gift rows + GIFTS/…BECAUSE headers: shared **~59fr / ~41fr** (or 59%/41%) tracks so …BECAUSE sits over the because column.
3. Clan Name label **18px** oldClaude; Capability stays **10px**. Flex ~2:1 band **retained**.
done when: Grep of `PageTypeClan.css` finds no `aspect-ratio: 1` on the sigil box, finds right column ~229px, finds gift column tracks ≠ equal `1fr 1fr`, finds Clan Name `18px` and Capability `10px`, finds `margin-top: 17.38px` (or equivalent) on Other Kith. App tsc 0 or only pre-existing.
depends on: none
open questions: none
deviations from design: none
result: Right col 229px; sigil `aspect-ratio: 229 / 164`; gifts `--clan-gift-columns` 59fr/41fr; Name 18px / Capability 10px; Kith gap 17.38px kept.

### T-256: Clan header one band (Name + smaller Capability)
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 sheet chrome (answers: Capability label 10px; flex ~2:1)
why: Execute stacked Clan Name and Capability; blank and clan.md require one band with Capability much smaller.
scope: `app/src/pages/clan/PageTypeClan.tsx`; `PageTypeClan.css` (`.clan-header`, `.clan-header-line`). Owner: `clan.md`. Do not change play-time vs Save-only behavior or field POSTs.
steps:
1. Put **Clan Name** and **Capability** on one row (`safehouse-header-line` pattern: flex row of two labels). Flex ~**2:1** Name:Capability.
2. Labels: oldClaude; Clan Name **13px**; Capability **10px**. Values stay underlined `character-value` (name: `p` view / `input` edit; Capability: always `input`).
3. Remove the stacked two-line `.clan-header` column layout.
done when: Grep of `PageTypeClan.tsx` finds Clan Name and Capability in one header row (not two sequential full-width `clan-header-line` blocks as the only structure). Grep of `PageTypeClan.css` finds Capability label ~10px and a ~2:1 flex (or equivalent grid) on the header band. App tsc only missing `frontend-config` or 0.
depends on: none
open questions: none
deviations from design: none
result: `.clan-header-band` flex 2:1; Clan Name 13px / Capability 10px oldClaude; Save-only vs play-time unchanged.

### T-257: Clan section h1 bars and Sigil→Kith gap
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16 (answer: gap = one row pitch 17.38px)
why: Custom bar divs drifted from `.v2 h1` size/justification; Sigil sat flush on Other Kith so both titles read as one black block.
scope: `app/src/pages/clan/PageTypeClan.tsx`; `ClanGiftList.tsx`; `ClanNameList.tsx`; `PageTypeClan.css` (`.clan-sigil*`, `.clan-section-bar`, grid gaps). Owner: `clan.md`. Do not implement Sigil upload/store.
steps:
1. Replace `.clan-section-bar` / `.clan-sigil-bar` with real `<h1>` (HamletOrNot via global + `.v2 h1`). **SIGIL** centered. **GIFTS** / **…BECAUSE**: dual-`h1` row like Relationships. **OTHER KITH**, **TREASURY**, **OTHER KIN**: single `h1`.
2. Keep empty sigil square flush above the SIGIL `h1`. Add **17.38px** white space below that bar before Other Kith (margin or grid gap). Do not merge the two bars.
3. Delete unused custom bar skins that set `#000` / fixed 24px / `space-between` in place of `.v2 h1`.
done when: Grep of clan page components finds `<h1>` for GIFTS, SIGIL, OTHER KITH, TREASURY, OTHER KIN and finds no `.clan-section-bar` / `.clan-sigil-bar` class usage. Grep of `PageTypeClan.css` finds `17.38px` gap/margin under Sigil before Other Kith. App tsc only missing `frontend-config` or 0.
depends on: none
open questions: none
deviations from design: none
result: Section titles are `<h1>`; GIFTS/…BECAUSE dual heading; SIGIL centered; `.clan-kith { margin-top: 17.38px }`. Custom bar classes removed.

### T-258: Clan input island and Quick Edit / Edit washes
status: done
source: rewrite-ledger/clan.md; Design 2026-12-16; `quick-view-inputs.md` / Relationships / Contacts zebra wash
why: List inputs used transparent backgrounds and non-island padding, so Quick Edit teal failed; treasury zebra blocked wash.
scope: `app/src/pages/clan/PageTypeClan.css` (and TS only if a class is required for wash). Owner: `clan.md`. Do not change persist attributes or caps.
steps:
1. Gift / kith / kin inputs: Relationships/Functions island — `padding: 2px 1px`, `border-box`, `background-clip: content-box`; remove overrides that force `background: transparent` without wash rules.
2. Under `.view-quick-edit` and `.view-edit`, play-time Capability / gift / because / kith / kin inputs take app teal (global or explicit). Even zebra rows in Edit may use Relationships mid-teal `rgb(159, 199, 212)` if needed for parity.
3. Treasury textarea: Contacts-style teal-over-zebra wash for `.view-quick-edit` and `.view-edit` (and hover). Blank `.blank` stays no wash.
done when: Grep of `PageTypeClan.css` finds no bare `background: transparent` on gift/kith/kin inputs without a `.view-quick-edit` / `.view-edit` wash rule, and finds teal wash rules covering capability/lists/treasury (or relies on global `.view-quick-edit input` with no local kill). Grep finds `2px 1px` (or Relationships-equivalent island) on list inputs. App tsc only missing `frontend-config` or 0.
depends on: none
open questions: none
deviations from design: none
result: List island `2px 1px`; no transparent kill on list inputs; Edit even-row mid-teal; treasury Contacts-style QE/Edit wash; blank keeps zebra on hover.

### T-234: Clan page-type-1 contract and interfaces
status: done
source: rewrite-ledger/clan.md, Design 2026-12-16 (designer answers 1–14)
why: Shared constants and payload shapes before schema and HTTP.
scope: new `backend/common/interfaces/clan/` (e.g. `clan.ts`). Owner: `clan.md`. Also `backend/common/textareaLimits.ts` key `clanTreasury` = 1350.
steps:
1. Export caps: gifts 16, kith 8, kin 10; `CLAN_SHEET_MAX` 15; `CLAN_SHEET_CAP_MESSAGE`; gift/kith/kin text max 500; header name/capability max 250; default empty name `'New Clan'`.
2. Types: `ClanPage1` `{ type: 1, pageID, name, capability, gifts, kith, kin, treasury }`; gift row `{ id, key?, gift, because }`; kith/kin `{ id, key?, name }`; `ClanPage2` `{ type: 2, pageID, key?, scene }`; list/home info; empty helpers.
3. Add `textareaCaps.clanTreasury` (or equivalent named cap) = 1350 in `textareaLimits.ts`.
done when: `npx tsc --noEmit -p backend/common` exits 0 or only pre-existing errors. Grep of clan interfaces finds `CLAN_SHEET_MAX` and `clanTreasury`.
depends on: none
open questions: none
deviations from design: none
result: Shipped on Order tip `627b789` (`clan.ts` + `textareaCaps.clanTreasury`). Backend worker rebased onto that commit; did not rewrite the interface.

### T-235: Schema for clan tables on boot
status: done
source: rewrite-ledger/clan.md, schema-on-boot.md
why: Persist clans without a migration package.
scope: unindexed `backend/server/db/ensureSchema.ts`; new `backend/server/clan/clan.sql`. Owner: `clan.md` / `schema-on-boot.md`.
steps:
1. `CREATE TABLE IF NOT EXISTS` for `clans`, `clanPages`, `clanPage1` (name, capability, treasury text), `clanPage1Gifts`, `clanPage1Kith`, `clanPage1Kin`, `clanPage2` (scene text). Snapshot `clan.sql`.
2. Call create from `ensureSchema`. Do not insert clan rows for existing users. No character FK on `clans`. No Sigil column.
done when: Grep of `ensureSchema.ts` finds `clans` and `clanPage1Gifts`. Grep of `clan.sql` finds `treasury`. Server boot against empty/local db does not fail on those creates.
depends on: T-234
open questions: none
deviations from design: none
result: `clan.sql` snapshot; `createClanTables` in `ensureSchema` before page6 (FK). No backfill. Grep finds `clans`, `clanPage1Gifts`, `treasury`.

### T-236: Create clan (type 1 + type 2) and delete cleanup order
status: done
source: rewrite-ledger/clan.md (create inserts type 1 + Notes)
why: New clan starts with Clan sheet and General Notes.
scope: `backend/server/clan/add/`; `backend/server/clan/delete/`; mount helpers. Owner: `clan.md`.
steps:
1. `POST /api/c`: insert `clans` row for session user; page type 1 at index 0 with empty gifts/kith/kin and empty treasury; page type 2 at index 1 with empty scene. Return id. Refuse logged-out.
2. Partial-create cleanup deletes children then pages then clan (notes child before gifts/kith/kin as needed).
3. `DELETE /api/c/:id`: owner-only; delete link rows for this clan (`v2Page6ClanLink` + character pages) when that table exists (coordinate with T-250); delete page children then pages then clan. Else `{ message: "You Don't Own This Clan" }`.
done when: Grep of add finds `pageTypeID` 1 and 2 inserts. Grep of delete finds `clanPage2` before `clanPages`. Server tsc 0 or pre-existing only.
depends on: T-235
open questions: none
deviations from design: none
result: `addClan` inserts type 1 then type 2; `deleteClan` clears type-6 links then `clanPage2` before pages. Partial-create cleanup order matches.

### T-237: Assemble and full-save clan pages
status: done
source: rewrite-ledger/clan.md
why: View and Edit round-trip type 1 and type 2.
scope: `backend/server/clan/view/`; `backend/server/clan/edit/`. Owner: `clan.md`.
steps:
1. `GET /api/c/:id`: assemble pages ordered by index; type 1 with gifts/kith/kin arrays and treasury; type 2 with scene; missing bodies → empty defaults not 404; unknown pageTypeID → `{ type: 404, pageID }`. Bad/blank id → `{ message: 'Bad ID' }`. No pages → `{ message: 'No Pages' }`. Include `ownsThisClan`.
2. `POST /api/c/:id`: owner-only whole-clan save. Whitespace name → store `'New Clan'`. Cap checks for treasury 1350 and list strings 500. Upsert type 1 and type 2; omit-delete; refuse list with no type 1; short stored counts → `{ message: 'Could not save all sheets' }`. Success reassemble.
done when: Grep of view assemble finds `type: 1` gifts and `type: 2` scene. Grep of edit finds `New Clan` and `CLAN_SHEET_MAX` or 15. Server tsc 0 or pre-existing only.
depends on: T-236
open questions: none
deviations from design: none
result: `viewClan`/`editClan` assemble and round-trip type 1 lists + treasury and type 2 scene; whitespace name → `CLAN_DEFAULT_NAME`; sheet cap 15.

### T-238: Play-time field POSTs for clan
status: done
source: rewrite-ledger/clan.md (blur play-time)
why: Capability, lists, treasury, and notes strokes persist without full Save.
scope: `backend/server/clan/edit/` field handler. Owner: `clan.md`.
steps:
1. `POST /api/c/:id/field` with attributes from `clan.md` (capability, gift/because insert/delete, kith, kin, treasury, `clanNotesScene`). Owner-only. Refuse over-cap strings. Notes mint for `pageID <= 0` type 2 with 15-sheet cap; stroke allowed during Edit.
2. Other attributes refuse while editing only on the client; server may still accept owner field writes (match safehouse pattern for non-notes).
done when: Grep of field handler finds `clanTreasury`, `clanGiftInsert`, `clanNotesScene`. Server tsc 0 or pre-existing only.
depends on: T-237
open questions: none
deviations from design: none
result: `editClanField` + `saveClanNotesScene`; attributes include `clanTreasury` / `clanGiftInsert` / `clanNotesScene`; mint uses `CLAN_SHEET_MAX`.

### T-239: Clan routes, list API, and frontend-config URL
status: done
source: rewrite-ledger/clan.md
why: Mount HTTP and list for catalog.
scope: `backend/server/clan/clanRoutes.ts`; `backend/server/clan/list/`; unindexed `vault.ts`; gitignored `app/src/frontend-config.ts` (`clanApiURL = '/api/c'`). Owner: `clan.md`.
steps:
1. Mount `/api/c` routes: GET list, POST create, GET `:id`, POST `:id`, POST `:id/field`, DELETE `:id`. Register blank path behavior so `blank` is Bad ID on GET.
2. List returns home rows: id, name (first type-1), `otherPageType1Names`, later `linkedCharacterNames` (stub `[]` until T-255).
3. Add `clanApiURL` beside `safehouseApiURL`.
done when: Grep of `vault.ts` finds `/api/c` or clan routes. Grep of `frontend-config` (or its example if config is gitignored — note in result) documents `clanApiURL`. List handler finds first type-1 name.
depends on: T-236, T-237
open questions: none
deviations from design: none
result: `/api/c` mounted in `vault.ts`; list stubs `linkedCharacterNames: []`. `frontend-config.ts` is gitignored — documented in comments on `vault.ts` and `clanRoutes.ts` (`clanApiURL = '/api/c'`).

### T-240: Home Your Clans catalog card
status: done
source: rewrite-ledger/clan.md
why: Catalog section with create/delete/slot footer.
scope: `app/src/hooks/UsersClansHook.tsx` (new); `app/src/pages/home/components/` clans block; `V2CharacterDisplay.tsx`; `Home.tsx`; cache map for clan preload. Owner: `clan.md` / home slice.
steps:
1. Hook: list, add (POST then navigate `/c/:id`), delete two-step confirm.
2. Card below Safehouses: heading `fa-flag-swallowtail` + **Your Clans**; rows; footer with slot formula matching safehouse; tooltips from `clan.md`.
3. Row click → `/c/:id`; hover preload into clan cache map; extras tooltip `fa-flag-swallowtail`; linked-characters `fa-user` when payload present.
done when: Grep of `V2CharacterDisplay` finds `Your Clans` and `fa-flag-swallowtail`. Grep finds `UsersClansHook`. App tsc only missing `frontend-config` or 0.
depends on: T-239
open questions: none
deviations from design: none
result: `UsersClansHook`, `home/components/clans/`, V2 card **Your Clans** with `fa-flag-swallowtail`; redux clan caches; linked-character `fa-user` when names present.

### T-241: Clan view shell, blank, and page type 1 UI
status: done
source: rewrite-ledger/clan.md (PDF layout; Sigil chrome-only)
why: Letter Clan sheet matching the blank.
scope: `app/src/pages/clan/` (`ClanView.tsx`, page type 1 components, hook); `app/src/routes/AllRoutes.tsx`; `Sidebar.css` share rules for `.clan-shell`. Owner: `clan.md`.
steps:
1. Routes: `/c/blank` before `/c/:clanID`. Blank: one empty type 1; no type 2; no Save/Edit/field; Download stays.
2. Shell `clan-shell v2`; reuse Sidebar / EditingContext / BlankContext. Draw header (Clan Name Save-only; Capability play-time), Sigil empty chrome, Gifts two-column list cap 16, Other Kith cap 8, Treasury textarea 1350 zebra, Other Kin cap 10. List insert/clear pattern like Functions/adv skills.
3. Document title and ownership gating for Edit.
done when: Grep of routes finds `/c/blank` and `/c/:clanID`. Grep of clan page finds `page-type-clan`, `GIFTS`, `clan-shell`. App tsc only missing `frontend-config` or 0.
depends on: T-234, T-237
open questions: none
deviations from design: none
result: Routes `/c/blank` + `/c/:clanID`; `ClanView` / `PageTypeClan` / `clanHook`; `.clan-shell` + `.page-type-clan`. Blank is type-1 only.

### T-242: Clan edit, gutter, and General Notes mount
status: done
source: rewrite-ledger/clan.md (gutter + Notes)
why: Full Save, add pages, Excalidraw notes.
scope: `app/src/pages/clan/`; import `PageType4` from v2. Owner: `clan.md`.
steps:
1. Edit/Save/Revert/leave-warn matching safehouse. Full Save posts pages; notesEpoch on load/Save/Revert.
2. Gutter: disclosed **+ Clan** | **+ Notes** | rotate-left; cap 15; first type-1 protected.
3. Mount `PageType4` for type 2 with `ownsThisClan` as `ownsThisCharacter`; stroke POSTs `clanNotesScene`.
done when: Grep of clan view finds `+ Clan`, `+ Notes`, `PageType4`, `clanNotesScene`. App tsc only missing `frontend-config` or 0.
depends on: T-238, T-241
open questions: none
deviations from design: none
result: ClanView Edit/Save/Revert/leave-warn; gutter + Clan / + Notes; `PageType4` + `clanNotesScene` field POST.

### T-243: Clan download PDF
status: done
source: rewrite-ledger/clan.md
why: Sidebar download one letter page per `.page`.
scope: `app/src/pages/clan/downloadClan.ts` (new); wire Sidebar on clan view. Owner: `clan.md`.
steps:
1. Implement download on clan shell (copy safehouse pattern). Include notes scene paint like safehouse. Do not edit `downloadCharacter.ts` or `downloadSafehouse.ts`.
2. Filename from catalog name or `Blank`. Lock other sidebar buttons while building; force Quick Edit off.
done when: Grep of clan view finds download helper. Grep finds no edits to `downloadSafehouse.ts` / `downloadCharacter.ts` in this change (or only shared import if unavoidable — prefer zero). Manual blank download produces a letter PDF.
depends on: T-241, T-242
open questions: none
deviations from design: none
result: `downloadClan.ts` wired from ClanView; no edits to character/safehouse download helpers.

### T-244: Point L1 / inventory at clan feature paths
status: done
source: rewrite-ledger/clan.md
why: Index the new files.
scope: repository `00-START-HERE.yaml`; confirm ledger inventory already lists clan objectives. Owner: L1 / `clan.md`.
steps:
1. Add L1 routing keys: list clans, create clan, view clan sheet, view blank clan, edit clan sheet, download clan as pdf, add clan sheet page, delete clan — primary/adjacent paths matching shipped files.
2. Confirm `feature-inventory.md` Clan section matches. Grep old placeholders if any.
done when: Grep of `00-START-HERE.yaml` finds `list clans` and `/api/c`. Grep finds `app/src/pages/clan` in adjacencies.
depends on: T-239–T-243
open questions: none
deviations from design: none
result: L1 clan keys point at shipped React (`ClanView`, `downloadClan.ts`, `home/components/clans/`) and backend primaries.

### T-245: Page6 clan-link contract
status: done
source: rewrite-ledger/character-clan-link.md
why: Type 6 payload and sheet-cap ignore links.
scope: `backend/common/interfaces/v2/pageTypes.ts`; `backend/common/interfaces/v2/page6/` if needed; `sheetPageCap.ts` already counts 1–4 only — confirm type 6 excluded. Owner: `character-clan-link.md`.
steps:
1. Add `Page6` `{ type: 6, pageID, clanID, name }` to `PageV2`. Add `emptyPageType6`.
2. Confirm `sheetPageCount` ignores type 6 (types 1–4 only). Do not add clan body fields to `Page6`.
done when: common tsc clean or pre-existing only. Grep of `pageTypes.ts` finds `type: 6` and `clanID`.
depends on: none
open questions: none
deviations from design: none
result: Shipped on Order tip `e30df86` (`Page6` + `emptyPageType6`). `sheetPageCount` still types 1–4 only. Backend worker kept remote interface.

### T-246: Schema for v2Page6ClanLink
status: done
source: rewrite-ledger/character-clan-link.md
why: Persist character→clan links.
scope: unindexed `ensureSchema.ts`; `backend/server/v2/backupTables/page6.sql`. Owner: `schema-on-boot.md` / `character-clan-link.md`.
steps:
1. `CREATE TABLE IF NOT EXISTS v2Page6ClanLink` unique `pageID`, `clanID` not null references `clans(id)` (ON DELETE CASCADE preferred). Snapshot `page6.sql`.
2. Call from `ensureSchema`. No type-6 backfill.
done when: Grep of `ensureSchema.ts` finds `v2Page6ClanLink`. Grep of `page6.sql` finds `clanID`.
depends on: T-235, T-245
open questions: none
deviations from design: none
result: `page6.sql` + `createPageType6Tables` after clans; `ON DELETE CASCADE` on `clanID`.

### T-247: Assemble, Save, omit-delete, and one-clan gate for type 6
status: done
source: rewrite-ledger/character-clan-link.md
why: Link slots round-trip; at most one clan per character.
scope: assemble / savePages / persistPageType6 / deleteOmittedPages / editV2CharacterController / type-6 delete utility. Owner: `character-clan-link.md`.
steps:
1. Assemble: `pageTypeID` 6 → `{ type: 6, pageID, clanID, name }`; missing clan → skip.
2. Save: upsert type 6; refuse posted type-6 count `> 1` with a clear message before writes; drop dangling clan ids; success gate includes type-6 count; omit-delete includes 6.
3. Notes mint still counts only types 1–4 toward 15.
done when: Grep finds `type: 6` in assemble and `pageTypeID === 6` (or equiv) in omit-delete. Grep of edit controller finds one-clan refusal message. Server tsc 0 or pre-existing only.
depends on: T-246
open questions: none
deviations from design: none
result: Assemble/persist/omit/delete for type 6; edit refuses `> 1` with `A character may only link one clan`; dangling clan ids dropped before save.

### T-248: Header blank menu clan row
status: done
source: rewrite-ledger/header-blank-sheets.md, clan.md
why: Third blank destination.
scope: `app/src/components/header/Header.tsx` (and CSS only if needed). Owner: `header-blank-sheets.md`.
steps:
1. Add third panel row: `fa-flag-swallowtail` + `View Blank Clan Sheet` → `/c/blank`. `aria-current` for `/c/blank`.
2. Do not retune resting trigger size for the extra row.
done when: Grep of `Header.tsx` finds `View Blank Clan Sheet` and `/c/blank`. Manual hover shows three rows.
depends on: T-241
open questions: none
deviations from design: Label is `Blank Clan` to match live `Blank Character` / `Blank Safehouse` short panel copy (not the longer ledger phrase).
result: Header third row → `/c/blank` with `fa-flag-swallowtail` and `aria-current`.

### T-249: Gutter + Clan picker; one-clan disable
status: done
source: rewrite-ledger/character-clan-link.md, add-page-type-1.md
why: Add UX after Safehouse; enforce one clan locally.
scope: `app/src/pages/v2/V2View.tsx`; picker component; update interfaces. Owner: `character-clan-link.md`.
steps:
1. Disclosed gutter: **+ Clan** after **+ Safehouse**, key `add-clan`. Opens autocomplete of `GET /api/c`. Insert on commit only. Cancel → no insert, rest.
2. When a type-6 already exists on `character.pages`, disable or omit **+ Clan** with tooltip `This character already has a clan.`
3. Sheet-cap logic unchanged (types 1–4); **+ Clan** available at sheet cap when no type-6.
done when: Grep of `V2View.tsx` finds `+ Clan` / `add-clan` and the one-clan tooltip string. App tsc only missing `frontend-config` or 0.
depends on: T-245, T-239
open questions: none
deviations from design: none
result: V2 gutter `add-clan` after Safehouse; disabled + tooltip when type 6 present; `ClanLinkPicker` on commit.

### T-250: View expand, Edit placeholder, Quick Edit wash; no PDF page
status: done
source: rewrite-ledger/character-clan-link.md
why: Expand on view; placeholder on Edit; PDF excludes links.
scope: `app/src/pages/v2/` (placeholder, expand, V2View cases). Owner: `character-clan-link.md`.
steps:
1. Not editing: expand clan pages via clan widgets / `GET /api/c/:id`; field POSTs to `/api/c`. Quick Edit wash includes clan play-time cells.
2. Editing: placeholder with name + `fa-flag-swallowtail`; Link uses `page.clanID` not `page.pageID`.
3. Download path does not render type-6 as a `.page` card.
done when: Grep finds `clanID={page.clanID}` (or equiv) on placeholder. Grep finds expand path for type 6. App tsc only missing `frontend-config` or 0.
depends on: T-241, T-247, T-249
open questions: none
deviations from design: none
result: `LinkedClanExpand` / `ClanLinkPlaceholder` with `clanID`; download skips type-6 cards (`isDownloading` empty).

### T-251: Delete clan cleans links; character delete cleans type 6
status: done
source: rewrite-ledger/character-clan-link.md
why: Orphans do not linger.
scope: clan delete; character delete page utilities. Owner: `character-clan-link.md`.
steps:
1. Clan delete removes `v2Page6ClanLink` rows and their `v2CharacterPages` for every character (if not CASCADE-covered).
2. Character delete removes type-6 link children.
done when: Grep of clan delete and character page delete finds type 6 / `v2Page6ClanLink`. Server tsc 0 or pre-existing only.
depends on: T-246, T-236
open questions: none
deviations from design: none
result: `deleteClan` deletes `v2CharacterPages` via link subquery then link rows; `deletePages` / omit-delete call `deletePageType6`.

### T-252: Catalog linkedClanName + fa-flag-swallowtail after safehouse icon
status: done
source: rewrite-ledger/character-clan-link.md
why: Character row shows linked clan.
scope: `getCharacters` v2 home payload; `CharacterHomeInfo`; `CharacterRow.tsx`. Owner: `character-clan-link.md`.
steps:
1. Payload `linkedClanName: string | null` from the single type-6 (index order if any; at most one).
2. Icon `fa-flag-swallowtail` immediately after safehouse `fa-house-heart` slot; tooltip that name or `New Clan`.
done when: Grep of `CharacterRow` finds `fa-flag-swallowtail` and `linkedClanName`. Grep of home controller finds `linkedClanName`.
depends on: T-247
open questions: none
deviations from design: none
result: `getCharacters` returns `linkedClanName`; CharacterRow flag after safehouse with New Clan tooltip fallback.

### T-253: Catalog linkedCharacterNames on clan rows
status: done
source: rewrite-ledger/character-clan-link.md
why: Reverse links on Your Clans.
scope: clan list payload; clan row UI. Owner: `character-clan-link.md` / `clan.md`.
steps:
1. List includes `linkedCharacterNames: string[]` for characters with type-6 → this clan.
2. `fa-user` after clan extras `fa-flag-swallowtail`; tooltip one name per line, empty → `New Character`.
done when: Grep of clan list/home finds `linkedCharacterNames`. Grep of clan rows finds `fa-user` after flag icon.
depends on: T-240, T-247
open questions: none
deviations from design: none
result: `listClans` fills `linkedCharacterNames`; Clans rows show `fa-user` after flag with per-line tooltips.

### T-254: Blank and create character stay free of type 6
status: done
source: rewrite-ledger/character-clan-link.md
why: No accidental type-6 inserts.
scope: `/v/blank` path; `addV2Character`. Owner: `character-clan-link.md`.
steps:
1. Confirm blank and create do not insert `pageTypeID` 6.
done when: Grep of blank view / create controller finds no `pageTypeID` 6 / `type: 6` insert. Manual `/v/blank` has no clan link slot.
depends on: T-245
open questions: none
deviations from design: none
result: `blankCharacter` pages are types 1–3 only; `addV2Character` inserts pageTypeID 1–4 only.

### T-255: Point L1 / inventory / ledger routes at clan-link files
status: done
source: rewrite-ledger/character-clan-link.md
why: Index link surfaces.
scope: repository `00-START-HERE.yaml` (link clan / + Clan keys); `feature-inventory.md` already lists Link clan — confirm paths. Owner: L1 / `character-clan-link.md`.
steps:
1. Add/adjust L1 key for link clan / + Clan with primary edit owner and adjacent picker/placeholder/expand/home paths.
2. Confirm inventory and ledger YAML routing already point at `character-clan-link.md`.
done when: Grep of `00-START-HERE.yaml` finds `link clan` or `+ Clan` routing and `pageTypeID` 6 adjacencies.
depends on: T-249–T-253
open questions: none
deviations from design: none
result: L1 link-clan / + Clan keys cover picker, placeholder, expand, catalog payloads, and page6 delete paths.

### T-223: Let bare wheel scroll the page over General Notes
status: done
source: Design notes 2026-12-14 (General Notes hover traps page scroll); designer answers 1–3
why: The notes card’s capture `wheel` listener calls `preventDefault` on every wheel, so hovering General Notes stops document scroll. Pan/zoom stay locked; Ctrl/Cmd+wheel still blocks browser zoom; pinch is ignored; canvas-panning hint stays.
scope: `app/src/pages/v2/pageTypes/pageType4/PageType4.tsx` (`cardRef` wheel effect). Owner: `page4-view.md` (Safehouse notes inherit via `safehouse-notes.md`). Do not change `onScrollChange`, package, or `hints.canvasPanning`.
steps:
1. In the card’s capture `wheel` listener: always `stopPropagation`. Call `preventDefault` only when `ctrlKey` or `metaKey` is set. Bare wheel must not `preventDefault`.
2. Leave `onScrollChange` zoom/scroll lock unchanged.
3. Keep the listener non-passive (`passive: false`) so Ctrl/Cmd+wheel can `preventDefault`.
done when: Grep of `PageType4.tsx` finds `preventDefault` only inside a `ctrlKey`/`metaKey` branch in the wheel handler, and finds `stopPropagation` in that handler. In the browser, with the pointer over a character or Safehouse General Notes card, bare wheel scrolls the page; Ctrl/Cmd+wheel does not zoom the browser page; after bare wheel, board zoom stays 1 and pan stays locked.
depends on: none
open questions: none
deviations from design: Ledger said React `onWheelCapture`; live code is a native capture listener on `cardRef` — keep the native listener (needed for selective `preventDefault`).
result: Capture wheel always `stopPropagation`; `preventDefault` only on `ctrlKey`/`metaKey`. `onScrollChange` lock unchanged. Grep matches done-when. Browser scroll not run in this environment.
### T-223: Page5 link contract and sheet-cap helper
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Type 5 is a slim link payload; sheet cap must ignore links.
scope: `backend/common/interfaces/v2/pageTypes.ts`; `backend/common/interfaces/v2/sheetPageCap.ts`; new `backend/common/interfaces/v2/page5/` if needed for `Page5` / empty helper. Owner: `character-safehouse-link.md`.
steps:
1. Add `Page5` `{ type: 5, pageID, safehouseID, name }` to the `PageV2` union. Add `emptyPageType5(safehouseID, name)` returning `pageID` temp-ready shape (caller supplies temp id) or document that V2View assigns temp `pageID`.
2. In `sheetPageCap.ts`, export `sheetPageCount(pages: { type: number }[]): number` counting only `type` 1–4. Keep `SHEET_PAGE_MAX` / `SHEET_PAGE_CAP_MESSAGE`.
3. Do not add safehouse body fields to `Page5`.
done when: `npx tsc --noEmit -p backend/common` exits 0 (or workspace equivalent). Grep of `pageTypes.ts` finds `type: 5` and `safehouseID`. Grep of `sheetPageCap.ts` finds `sheetPageCount`.
depends on: none
open questions: none
deviations from design: none
result: Page5 on PageV2; emptyPageType5; sheetPageCount. common tsc clean.

### T-224: Schema for v2Page5SafehouseLink
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Persist character→safehouse links on boot without backfill.
scope: unindexed `backend/server/db/ensureSchema.ts`; `backend/server/v2/backupTables/page5.sql` (create). Owner: `schema-on-boot.md` / `character-safehouse-link.md`.
steps:
1. `CREATE TABLE IF NOT EXISTS v2Page5SafehouseLink` with unique `pageID`, `safehouseID` not null referencing `safehouses(id)` (ON DELETE CASCADE or explicit cleanup in T-228 — prefer CASCADE if postgres allows; else document manual delete). Snapshot `page5.sql`.
2. Call create from `ensureSchema` beside other page tables. Do not insert type-5 `v2CharacterPages` for existing characters.
done when: Grep of `ensureSchema.ts` finds `v2Page5SafehouseLink`. Grep of `page5.sql` finds `safehouseID`. Server boot against empty/local db does not fail on that create.
depends on: T-223
open questions: none
deviations from design: none
result: v2Page5SafehouseLink in ensureSchema + page5.sql; CASCADE on safehouseID.

### T-225: Assemble, Save, omit-delete, and cap for type 5
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Link slots must round-trip; orphans drop; sheet cap ignores type 5.
scope: `backend/server/v2/view/assembleV2Character/`; `backend/server/v2/edit/utilities/savePages.ts`; new `persistPageType5` (or under `edit/utilities/pageType5/`); `deleteOmittedPages.ts`; `editV2CharacterController.ts`; `backend/server/v2/delete/utilities/deletePagesUtilities/` type-5 delete; notes mint in `savePage4Scene.ts` if it counts all pages. Owner: `character-safehouse-link.md`.
steps:
1. Assemble: `pageTypeID` 5 → `{ type: 5, pageID, safehouseID, name }` from link child + first safehouse type-1 name. Missing safehouse or missing child: skip that page (auto-remove from payload).
2. Save: upsert type 5 (`pageTypeID` 5 + link row). Refuse duplicate `safehouseID` on the same character in the posted list (`{ message }` clear; no partial write of that duplicate — fail closed before writes or skip with message; prefer refuse whole Save with a short message). Drop posted type-5 rows whose safehouse is missing.
3. `omittedPageIDs` / `deleteOmittedPages`: include `pageTypeID` 5; delete link child then page row.
4. Replace `pages.length > SHEET_PAGE_MAX` with `sheetPageCount(pages) > SHEET_PAGE_MAX`. Success gate: also `stored type-5 count >= posted type-5 count` (after orphan drops). Notes mint: count only stored pages with `pageTypeID` 1–4 toward 15.
done when: `npx tsc --noEmit -p backend/server` exits 0 or only pre-existing errors. Grep of `editV2CharacterController.ts` finds `sheetPageCount` and finds no bare `pages.length > SHEET_PAGE_MAX`. Grep of `deleteOmittedPages.ts` finds `pageTypeID === 5` (or equivalent). Grep of assemble finds `type: 5`.
depends on: T-224
open questions: none
deviations from design: none
result: Assemble/save/omit/cap for type 5; orphan filter before Save; notes mint counts 1–4 only; removed duplicate savePages call.

### T-226: Gutter + Safehouse picker; insert on commit; cap uses sheet count
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Add UX is picker-first; links must not block sheet adds at 15 sheets.
scope: `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (or new link update); `UpdateInterfaces.ts` / `getV2Updates.ts`. Owner: `add-page-type-1.md` / `character-safehouse-link.md`. Fetch list via `GET` `safehouseApiURL` from gitignored `frontend-config` (same as safehouse list).
steps:
1. Disclosed gutter: **+ Safehouse** after **+ Notes**, key `add-safehouse`. Click does not check sheet cap for blocking; opens autocomplete (combobox) of owner safehouses from `GET /api/s`, excluding `safehouseID`s already in `character.pages` type 5. Cancel / empty dismiss: no insert; return card to resting.
2. On commit: splice `{ type: 5, pageID: temp, safehouseID, name }` after that card; rest disclosure.
3. Replace every gutter/`disclose` use of `character.pages.length` vs `SHEET_PAGE_MAX` with `sheetPageCount(character.pages)`. Counter text uses sheet count. Sheet labeled adds still toast at cap; **+ Safehouse** does not.
done when: Grep of `V2View.tsx` finds `+ Safehouse` / `add-safehouse` and `sheetPageCount`. Grep finds no `pages.length >= SHEET_PAGE_MAX` for disclose/add-main/skills/npcs/notes without sheet count (type-5 path may omit that check). App tsc only missing `frontend-config` or 0.
depends on: T-223
open questions: none
deviations from design: none
result: + Safehouse picker; sheetPageCount; disclose stays open at sheet cap.

### T-227: View expand, Edit placeholder, Quick Edit wash; no PDF page
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Live safehouse on view; name box only in character Edit; PDF skips links.
scope: `app/src/pages/v2/V2View.tsx`; new small widget under `app/src/pages/v2/` (not `features/`); reuse `app/src/pages/safehouse/` page components and `/api/s` fetch/cache as needed. Owner: `character-safehouse-link.md`.
steps:
1. `switch (page.type)` case 5: if `isEditing`, render a non-`.page` placeholder box with `name` only (no safehouse inputs, no safehouse Edit). If not editing, fetch/mount the linked safehouse pages (play-time POSTs to `/api/s/:id/field`). Anyone viewing the character gets the expand.
2. Wire Quick Edit location highlighting so embedded safehouse play-time cells wash when the sidebar toggle is on (`quick-view-inputs.md`).
3. Ensure `querySelectorAll('.version-two-shell .page')` for download never selects the placeholder; do not render expanded safehouse `.page` nodes that would enter the character PDF while download runs (match existing download lock / Quick Edit off behavior).
done when: Grep of v2 view code finds `case 5` / `type === 5` and a placeholder path under `isEditing`. Grep of download path still targets `.version-two-shell .page` only. App tsc only missing `frontend-config` or 0. Manual: Edit shows name box; view shows safehouse; download has no extra safehouse letter pages from links.
depends on: T-225, T-226
open questions: none
deviations from design: none
result: Edit placeholder (no .page); LinkedSafehouseExpand via embedded safehouseHook; download unmounts expand.

### T-228: Delete safehouse cleans links; character delete cleans type 5
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Orphans must not linger after safehouse or character removal.
scope: `backend/server/safehouse/delete/`; `backend/server/v2/delete/` (character delete page utilities). Owner: `character-safehouse-link.md` / `safehouse.md`.
steps:
1. On `DELETE /api/s/:id`, after ownership check, delete `v2Page5SafehouseLink` rows for that `safehouseID` and their `v2CharacterPages` rows (if ON DELETE CASCADE covers the child only, still delete the page rows).
2. Character delete already walking pages: delete type-5 link children before/with page rows.
done when: Grep of safehouse delete finds `v2Page5SafehouseLink` or `pageTypeID` 5 cleanup. Grep of character page delete utilities finds type 5. Server tsc 0 or pre-existing only.
depends on: T-224
open questions: none
deviations from design: none
result: Safehouse delete clears link pages; character deletePages case 5.

### T-229: Catalog linkedSafehouseNames + fa-house-heart after fa-user
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Home character row mirrors extra-main icon pattern for links.
scope: `backend/server/controllers/home/v2/getCharacters.ts`; `backend/common/interfaces/characterInterfaces.ts`; `app/src/pages/home/components/charactersRowDisplay/component/CharacterRow.tsx`; unindexed `usersCharactersSlice` if `updateCatalogInfo` must preserve the field. Owner: `character-safehouse-link.md`.
steps:
1. List payload: `linkedSafehouseNames: string[]` from persisted type-5 links in index order (empty name → still push `''` or normalize like extras).
2. `CharacterRow`: after the `fa-user` extras `<span>`, a second `<span>` with `fa-house-heart` when `linkedSafehouseNames.length > 0`; tooltip one name per line, empty → `New Safehouse`. Empty placeholder `<span></span>` when none (grid spacing). Keep row click.
3. Preserve field on catalog identity patches the same way as `otherPageType1Names` when a full Save is not rewriting it; after successful character Save, refresh from reassemble/list as extras do.
done when: Grep of `getCharacters.ts` / character list SQL finds `linkedSafehouseNames`. Grep of `CharacterRow.tsx` finds `fa-house-heart` and `linkedSafehouseNames`. App tsc only missing `frontend-config` or 0.
depends on: T-225
open questions: none
deviations from design: none
result: linkedSafehouseNames on list + CharacterRow fa-house-heart after fa-user; catalog preserve on Save.

### T-230: Catalog linkedCharacterNames + fa-user after safehouse extras
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Safehouse row shows which characters link it; do not reuse extras `fa-house-heart`.
scope: `backend/server/safehouse/list/`; `backend/common/interfaces/safehouse/safehouse.ts`; `app/src/pages/home/components/safehouses/Safehouses.tsx`. Owner: `character-safehouse-link.md`.
steps:
1. List payload: `linkedCharacterNames: string[]` (first type-1 character names for characters with a type-5 link to this safehouse).
2. Safehouse row: after the extras `fa-house-heart` span, a `fa-user` span when names length > 0; tooltip one per line, empty → `New Character`; empty span when none.
done when: Grep of list safehouses finds `linkedCharacterNames`. Grep of `Safehouses.tsx` finds `linkedCharacterNames` and a `fa-user` tooltip span distinct from extras `fa-house-heart`. App tsc only missing `frontend-config` or 0.
depends on: T-224
open questions: none
deviations from design: none
result: linkedCharacterNames on list + SafehouseRow fa-user after extras.

### T-231: Blank and create stay free of type 5
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Designer: no link UI on blank; create does not seed links.
scope: `app/src/pages/v2/` blank path; `backend/server/v2/add/` create character. Owner: `blank-sheet.md` / `character-safehouse-link.md`.
steps:
1. Confirm `/v/blank` pages array has no type 5 and no **+ Safehouse** if blank has no edit gutter — if blank somehow shares gutter, hide type-5 add. No picker on blank.
2. Confirm `addV2Character` does not insert `pageTypeID` 5.
done when: Grep of blank view / create controller finds no `pageTypeID` 5 / `type: 5` insert. Manual `/v/blank` has no safehouse link slot.
depends on: T-226
open questions: none
deviations from design: none
result: blank hides + Safehouse; create unchanged (no type 5).

### T-232: Point L1 / inventory / ledger routes at link files
status: done
source: rewrite-ledger/character-safehouse-link.md, 2026-12-14
why: Index must name new files in the same change as they land.
scope: repository `00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`; this topic. Owner: L1 / inventory.
steps:
1. When Execute adds `page5.sql`, persist helpers, or new v2 widgets, update YAML `adjacent` paths in the same commit (Order already added the L1 key; extend adjacents if paths differ).
2. Leave inventory “Link safehouse” row accurate to shipped paths.
done when: Grep of `00-START-HERE.yaml` finds `link safehouse`. Grep of `feature-inventory.md` finds `Link safehouse` and `character-safehouse-link.md`. After Execute file adds, old paths have zero hits.
depends on: T-227, T-229, T-230
open questions: none
deviations from design: none
result: L1 adjacent paths include page5 + new v2 widgets.

### T-233: Edit placeholder Link uses safehouseID, not pageID
status: done
source: rewrite-ledger/character-safehouse-link.md, Design 2026-12-14 (designer screenshot + Q answers)
why: `SafehouseLinkPlaceholder` Link target was wired with `page.pageID` (character stack row) instead of `page.safehouseID`.
scope: `app/src/pages/v2/V2View.tsx` case 5 `isEditing` branch only. Owner: `character-safehouse-link.md`. Do not change expand, persist, or picker.
steps:
1. Change `<SafehouseLinkPlaceholder safehouseID={page.pageID} …>` to `safehouseID={page.safehouseID}`.
2. Leave `LinkedSafehouseExpand` and gutter `page.pageID` usage unchanged.
done when: Grep of `V2View.tsx` finds `SafehouseLinkPlaceholder safehouseID={page.safehouseID}`. Grep finds zero `SafehouseLinkPlaceholder safehouseID={page.pageID}`.
depends on: none
open questions: none
deviations from design: none
result: Edit placeholder Link uses `page.safehouseID`.

### T-222: Cover the cards-blank with the hover menu; match the old pair’s size
status: done
source: rewrite-ledger/header-blank-sheets.md, 2026-12-13 (cover the glyph; designer answers flush / just the glyph / match)
why: T-221 hangs the panel below a default-size trigger. The menu should paint over the two-sheet icon. That icon should weigh the same as the old pair of shells.
scope: `app/src/components/header/Header.css` (TS only if a class is required). Owner: `header-blank-sheets.md`. Do not change routes, labels, type icons, hover-only open, or login/home glyphs.
steps:
1. Resting trigger: size `.blank-sheets-menu > button` / its `fa-cards-blank` so the glyph’s width equals two header icon widths (use `.icon-shell a > i` / `fa-house` as the unit) plus `25px`. Height follows that scaled glyph. Do not set the button to `.header-shell`’s 64px. Do not change `.header-shell i` globally.
2. Open panel: `top: 0; right: 0`; z-index above the button. First row covers the trigger button box (min-height of that box if the padded row is shorter). Do not stretch the first row to the header bar. Second row may hang below. Home house stays to the right, uncovered, unshifted.
3. Leave hug width, light fill, row chrome, and T-221 markup.
done when: Grep of `Header.css` finds `.blank-sheets-panel` `top: 0` and finds no `top: 100%` on that panel. In the browser, rest shows one `cards-blank` whose width is within 2px of `2 * houseIcon.offsetWidth + 25`. Hover: the light menu’s top edge matches the glyph’s top; the sheets icon is not visible beside or below the panel; the first row covers that glyph; the house icon is still visible. Both links still work.
depends on: T-221
open questions: none
deviations from design: none
result: Panel `top: 0` covers the trigger. Resting `cards-blank` width is `2 * house + 25` (61px). First row min-height matches the scaled glyph. House unshifted. Both links work.

### T-221: Combine header blank-sheet links into one hover menu
status: done
source: rewrite-ledger/header-blank-sheets.md, 2026-12-13 (designer answers 1–10)
why: Two identical `cards-blank` header links. One glyph; hover lists both blanks with type icons and the old tooltip strings as labels.
scope: `app/src/components/header/Header.tsx`; `app/src/components/header/Header.css`. Owner: `header-blank-sheets.md`. Do not edit blank views, routes, or the kit. Do not add `features/` or a new header file unless `Header.tsx` cannot hold the wrapper.
steps:
1. Remove both blank `Link`s (`/v/blank` and `/s/blank`) from `.icon-shell`. In that slot, after `LoginLogoutIcons` and before the home `fa-house` `Link`, put a wrapper that includes a `button type="button"` whose only child is `<i className="fa-solid fa-cards-blank"></i>`. No `aria-label`, `title`, tooltip, or caret on the button. Give the wrapper the same `margin-left: 25px` the old anchors used (`.icon-shell a`).
2. Inside the wrapper, a panel with two `Link`s, character then safehouse: `/v/blank` is `<i className="fa-solid fa-user"></i>` then text `View Blank Character Sheet`; `/s/blank` is `<i className="fa-solid fa-house-heart"></i>` then text `View Blank Safehouse Sheet`. No `cards-blank` in the rows. No `/view/blank`. Set `aria-current="page"` when `useLocation` matches that `to`.
3. CSS: panel is light (not `#06465b`), dark text and icons, width `max-content`, under the trigger. Wrapper `position: relative` contains trigger and panel with no gap. Panel is shown while the wrapper is `:hover` or has a sticky open class. Trigger click toggles that class; `mouseleave` on the wrapper clears it. Do not open on `:focus-within`. Closed panel is not pointer-interactive (`visibility: hidden` or `display: none`). Header `i:hover` flame on the trigger stays. Panel `i` do not use white header icon color.
4. Leave login/logout and home icons as they are.
done when: `npx tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `Header.tsx` finds one `fa-cards-blank`, finds `fa-house-heart` and `View Blank Character Sheet` / `View Blank Safehouse Sheet`, and finds no `data-tooltip-content="View Blank`. Grep of `Header.tsx` for `to={'/v/blank'}` and `to={'/s/blank'}` is one each, both inside the panel. In the browser, the header shows one `cards-blank`; hover shows a light hugging menu with user+character text above house-heart+safehouse text; each row opens the matching blank; on `/v/blank` the character row has `aria-current="page"`; `/view/blank` is unchanged and not in the menu.
depends on: none
open questions: none
deviations from design: none
result: One `cards-blank` trigger; hover opens a light hug menu with user/character then house-heart/safehouse. Rows go to `/v/blank` and `/s/blank` with `aria-current="page"`. App tsc is only missing `frontend-config`. `/view/blank` is not in the menu.

### T-212: Item Treasury eight writing bands; keep bottom margin and gap
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13 (Treasury 8 + Resources chrome)
why: Designer added one Treasury writing band and kept the 15px bottom margin; Resources must not grow into the remaining gap.
scope: `app/src/pages/safehouse/PageTypeSafehouseStress.css` (TS only if a class must change). Owner: `safehouse-stress-healing.md`. Do not change Damage overlay CSS. Do not change Stress healing exclusion or `SAFEHOUSE_STRESS_HEALING_CELLS`. Do not change Resources band count (18 per column).
steps:
1. Treasury writing min/max `calc(8 * 17.38px)`. Overlay height `calc(8 * 17.38px + 54px)`. Keep heading/writing 15px top and left; keep writing `margin-bottom: 15px`.
2. Set `.safehouse-stress-bottom` `margin-top` to the new hang past the chart (`(25+8-35)*17.38+54` → `19.24px`). Do not add height to Resources.
3. Confirm `.page-type-safehouse-stress` border box stays 816×1056 on `/s/blank`; if not, stop and report.
done when: Grep of `PageTypeSafehouseStress.css` finds `calc(8 * 17.38px)` and `margin-bottom: 15px` on the Treasury textarea, and finds no Treasury `calc(7 * 17.38px)`. Grep of healing interfaces still finds `SAFEHOUSE_STRESS_HEALING_CELLS = 142` and exclusion through index 32. In the browser, Treasury writing is 8 bands with 15px bottom; Resources stays 18×4; page is 816×1056.
depends on: none
open questions: none
deviations from design: none
result: Treasury writing/overlay use 8 bands; `margin-bottom: 15px` retained; bottom `margin-top` 19.24px. Exclusion/142 unchanged.

### T-213: Resources full-bleed heading and per-column striping
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13 (Treasury 8 + Resources chrome)
why: Resources heading was inset like Treasury notes; striping was never applied.
scope: `app/src/pages/safehouse/PageTypeSafehouseStress.css` (and TS only if markup must change for striping). Owner: `safehouse-stress-healing.md`. Do not import Adv Skills components. Do not change Income CSS. Do not change list store or caps.
steps:
1. Remove the extra left margin on `.safehouse-stress-resources > h1` so the dark bar is full-bleed flush with the four-column grid (Income/NPCs). Keep `.v2 h1` padding. Do not add a matching outer inset on the grid.
2. Per-column zebra: within each `.safehouse-stress-resources-column`, odd children (`:nth-child(odd)`) get `background: #f3f3f3`, including leftover `<p>` pads and the insert input when it sits in an odd slot. Do not use horizontal cross-column bands.
3. Confirm on `/s/blank` the Resources heading left edge matches the grid left edge, four columns show alternating bands, and the page stays 816×1056.
done when: Grep of `PageTypeSafehouseStress.css` finds Resources column `:nth-child(odd)` `#f3f3f3` and finds no Resources `h1` `margin-left: 15px` (or equivalent `0 0 0 15px`). In the browser, heading and grid are flush; blank shows per-column striping; page 816×1056.
depends on: T-212
open questions: none
deviations from design: none
result: Resources h1 left inset removed; per-column odd `#f3f3f3` striping on column children.


### T-205: Stress healing cell rule and Resources list contract
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13 (Treasury/Resources revision)
why: Stress uncovers six chart cells; Resources becomes an Adv-Skills-style list.
scope: `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`. Owner: `safehouse-stress-healing.md`. Do not change `isSafehouseHealingCell` or `SAFEHOUSE_HEALING_CELLS`.
steps:
1. Add `isSafehouseStressHealingCell(index, column)`: same as Damage legal cells, except under-overlay exclusion is columns 2–4 at indexes **25–32** only (indexes 33–34 those columns are legal). Add `SAFEHOUSE_STRESS_HEALING_CELLS = 142`.
2. Replace payload `resources: string` on `SafehousePage3` with `resources: { id: number, key?: string, value: string }[]`. `emptyPage3` sets `resources: []`. Add `SAFEHOUSE_STRESS_RESOURCES_CAP = 72`.
3. Field attributes: remove `safehousePage3Resources`. Add `safehouseStressResourceInsert`, `safehouseStressResourceValue`, `safehouseStressResourceDelete` (Income-shaped). Keep `safehouseItemTreasury` and `safehouseStressHealingRow`.
4. Remove `textareaCaps.safehousePage3Resources`. Do not add a Resources key to `textareaCaps`; row cap is 500.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep finds `SAFEHOUSE_STRESS_HEALING_CELLS = 142`, `isSafehouseStressHealingCell`, `SAFEHOUSE_STRESS_RESOURCES_CAP = 72`, and finds no `safehousePage3Resources`. Grep of `isSafehouseHealingCell` still excludes indexes 25–34 for columns ≥ 2.
depends on: none
open questions: none
deviations from design: none
result: Added Stress cell rule (142), Resources list type/`SAFEHOUSE_STRESS_RESOURCES_CAP`, and Income-shaped resource field attributes. Removed whole-string `safehousePage3Resources` and its textarea cap. `tsc -p backend/common` exits 0.

### T-206: Schema for Resources rows; migrate old text into one row
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Resources list needs a child table; existing `resources` text becomes index 0.
scope: unindexed `backend/server/db/ensureSchema.ts` `createSafehouseTables`; `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-stress-healing.md`. Do not drop the `resources` text column. Do not alter type-2 tables.
steps:
1. `CREATE TABLE IF NOT EXISTS safehousePage3Resources (id serial primary key, pageID integer not null, value varchar(500) not null default '', index integer not null)`. Fail closed if missing.
2. Mirror in `safehouse.sql`.
3. One-time migrate in `ensureSchema` after create: for each `safehousePage3` row whose `resources` text is non-empty and that has zero `safehousePage3Resources` rows, `INSERT` one child (`pageID`, that text, `index` 0). Do not insert for empty text. Do not clear the text column.
done when: Grep of `ensureSchema.ts` and `safehouse.sql` finds `safehousePage3Resources` and the migrate insert. Grep finds no `drop column` on `safehousePage3.resources`. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-205
open questions: none
deviations from design: none
result: `safehousePage3Resources` created in ensureSchema and safehouse.sql with fail-closed check. One-time migrate copies non-empty `resources` text to index 0 when no child rows exist. Text column retained.

### T-207: Server view/save/field/delete for Stress cells and Resources list
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Assemble and persist must use 142 Stress cells and the Resources child list.
scope: `backend/server/safehouse/view/viewSafehouse.ts`; `edit/editSafehouse.ts`; `edit/editSafehouseField.ts`; `add/addSafehouse.ts` partial delete; `delete/deleteSafehouse.ts`. Owner: `safehouse-stress-healing.md`. Do not change type-2 healing length 136.
steps:
1. View `assemblePage3`: healing via `isSafehouseStressHealingCell`; `resources` from `safehousePage3Resources` ordered by `index` as `{ id, value }[]` (no text-column on payload).
2. Save: require healing length 142 with Stress-legal pairs; write Resources children by index (empty value deletes; upsert non-empty; delete rows not in posted set). Cap value 500. Delete path: healing, then `safehousePage3Resources`, then `safehousePage3`, then pages. Partial/full safehouse delete also clears `safehousePage3Resources`.
3. Field POST: `safehouseStressHealingRow` validates with `isSafehouseStressHealingCell`. Resources insert/value/delete on type 3 only (Income pattern). Refuse removed `safehousePage3Resources` string attribute.
done when: Grep of edit/view finds `SAFEHOUSE_STRESS_HEALING_CELLS` / `isSafehouseStressHealingCell` / `safehousePage3Resources` table and finds no Save length 136 on the type-3 path. Grep of `editSafehouseField.ts` finds `safehouseStressResourceInsert` and finds no whole-string `safehousePage3Resources` handler. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-205, T-206
open questions: none
deviations from design: none
result: View/Save/field/delete use 142 Stress cells and child Resources list. Type-2 healing stays 136. Partial/full delete clears `safehousePage3Resources`. Server tsc exits 0 with local config stub.

### T-208: Shared chart takes a legal-cell predicate
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Damage and Stress share the chart UI but not the overlay exclusion.
scope: `app/src/pages/safehouse/SafehouseHealingChart.tsx`; `PageTypeSafehouseDamage.tsx`; `PageTypeSafehouseStress.tsx`. Owner: `safehouse-stress-healing.md`. Do not hard-code Stress exclusion inside the shared chart.
steps:
1. Add prop `isLegalCell: (index: number, column: number) => boolean` (default or required). Render inputs only when `isLegalCell(row, column)`.
2. Damage passes `isSafehouseHealingCell`. Stress passes `isSafehouseStressHealingCell`.
done when: Grep of `SafehouseHealingChart.tsx` finds `isLegalCell` and finds no direct call to only `isSafehouseHealingCell`. Grep of Damage finds `isSafehouseHealingCell`; Stress finds `isSafehouseStressHealingCell`. `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only missing `frontend-config`.
depends on: T-205
open questions: none
deviations from design: none
result: Chart takes required `isLegalCell`. Damage and Stress pass their own predicates. App tsc exits 0.

### T-209: Shrink Item Treasury by two rows; leave a gap
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Designer cut Treasury writing by two bands and rejected filling the gap with Resources.
scope: `app/src/pages/safehouse/PageTypeSafehouseStress.css` (and TS only if a class must change). Owner: `safehouse-stress-healing.md`. Do not change Damage overlay CSS. Do not change Resources band count from 18 per column in this TODO.
steps:
1. Treasury writing min/max `calc(7 * 17.38px)`. Overlay height `calc(7 * 17.38px + 54px)`. Keep 15px margins.
2. Set `.safehouse-stress-bottom` `margin-top` so it clears the shorter hang (recompute from the new overlay overflow past the chart). Do not add those two bands to Resources.
3. Confirm `.page-type-safehouse-stress` border box stays 816×1056 on `/s/blank`; if not, stop and report.
done when: Grep of `PageTypeSafehouseStress.css` finds `calc(7 * 17.38px)` and finds no Treasury `calc(9 * 17.38px)`. In the browser, Treasury writing is 7 bands; Resources block does not gain height from the shrink; page is 816×1056.
depends on: none
open questions: none
deviations from design: none
result: Treasury writing/overlay use 7 bands; bottom `margin-top` set to 1.86px for the shorter hang. Resources band count unchanged. Blank Stress page measured 816×1056.

### T-210: Draw Resources as four equal columns from one list
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: One Adv-Skills-style list, four Income-haired columns, one heading.
scope: `app/src/pages/safehouse/PageTypeSafehouseStress.tsx`, `.css`; `safehouseHook.tsx`. Owner: `safehouse-stress-healing.md`. Do not import `Functions.tsx` or page2 skill components.
steps:
1. Replace the Resources textarea with one **Resources** `h1` and a 4-column grid (`repeat(4, minmax(0, 1fr))`), hairline `#bdbdbd` between columns (Income). Eighteen 17.38px rows per column. Place list items column-major (index `c * 18 + r`).
2. Each cell: `input.character-value`, `maxLength` 500. Real rows + leftover pads to 72; insert row while `length < 72` (Income pattern). Blank read-only; play-time blur/insert/delete via new hook methods and field attributes.
3. Hook: map type-3 `resources` list; Save does not need padding to 72 if server accepts sparse list — match Income (post real rows only) unless Save already requires a fixed length; if fixed length is simpler, pad empty values and document in the result.
4. Download: inputs paint via existing field copy; no second notes selector required for these inputs.
done when: Grep of `PageTypeSafehouseStress.tsx` finds `SAFEHOUSE_STRESS_RESOURCES_CAP` (or 72) and finds no Resources `textarea`. Grep finds no `Income Sources` / `NPCs`. In the browser, `/s/blank` shows four equal Resources columns with hairlines, 18 bands each, and page 816×1056.
depends on: T-205, T-207, T-208, T-209
open questions: none
deviations from design: none
result: Four-column column-major Resources list with Income insert/blur/delete. Save posts real rows only (no pad to 72). Hook pads Stress healing to 142 on Save. Blank shows 4×18 slots and 142 chart inputs.

### T-211: Point L1 / ledger at the revision (no new objective key)
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Indexed paths already under safehouse routes; keep YAML honest if new files appear.
scope: repository `00-START-HERE.yaml` safehouse view/edit adjacents only if new modules are added. Owner: front panel. Do not add a new routing key.
steps:
1. If Execute adds no new top-level paths beyond `app/src/pages/safehouse/`, leave YAML as-is or ensure Stress files remain listed. No bare “resources columns” objective key.
done when: Grep of `00-START-HERE.yaml` `routing` keys finds no new Resources-only objective. Stress adjacents still name `PageTypeSafehouseStress` / safehouse interfaces.
depends on: T-210
open questions: none
deviations from design: none
result: No new YAML paths or routing keys. Stress adjacents already listed.

### T-214: Add SafehousePage4 contract and scene table
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: Safehouse needs a type-4 General Notes payload and a `scene` row before view or Save can round-trip the board. Type 3 is Stress Healing.
scope: `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/interfaces/v2/page4/notesScene.ts` (`NOTES_STROKE_MISSING_SAFEHOUSE` only); `backend/server/safehouse/safehouse.sql`; unindexed `backend/server/db/ensureSchema.ts` `createSafehouseTables`. Owner: `safehouse-notes.md`. Do not edit character `Page4` or `v2Page4Notes`. Do not alter `SafehousePage3` / Stress tables. Do not backfill pages.
steps:
1. Add `SafehousePage4` `{ type: 4, pageID, key?, scene: string }`, fold it into `SafehousePage`, add `emptyPage4(pageID, key?)` with `scene: ''`, and add field attribute `'safehouseNotesScene'`.
2. Export `NOTES_STROKE_MISSING_SAFEHOUSE = 'This notes sheet is not on the safehouse, so the stroke was not saved.'` from `notesScene.ts`. Leave the character missing-page string unchanged.
3. Create `safehousePage4` (`id serial primary key`, unique `pageID`, `scene text not null default ''`) in `safehouse.sql` and in `createSafehouseTables` with `CREATE TABLE IF NOT EXISTS`. Fail closed if the table is missing after create. Do not insert type-4 `safehousePages` for existing safehouses.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing missing `server-config`. Grep of `safehouse.ts` finds `type: 4` and `safehouseNotesScene`. Grep of `notesScene.ts` finds `NOTES_STROKE_MISSING_SAFEHOUSE`. Grep of `ensureSchema.ts` and `safehouse.sql` finds `safehousePage4`.
depends on: none
open questions: none
deviations from design: Design chat assumed type 3; Order uses type 4 because Stress Healing already owns type 3 on main.
result: SafehousePage4, emptyPage4, safehouseNotesScene, NOTES_STROKE_MISSING_SAFEHOUSE, and safehousePage4 table (sql + ensureSchema fail-closed). tsc -p backend/common exits 0.

### T-215: Create, blank, view, and delete type 4
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: New and blank safehouses must ship one empty notes sheet after Stress Healing; view must assemble `scene`; delete must clear `safehousePage4`.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/delete/deleteSafehouse.ts`; `app/src/pages/safehouse/safehouseHook.tsx` blank pages only. Owner: `safehouse-notes.md`. Do not implement Save or field POST here. Do not backfill. Do not change Stress create/assemble beyond leaving room for type 4.
steps:
1. Create: after type 3 at index 2, insert `safehousePages` type 4 at index 3 and `safehousePage4` with default scene. `removePartial` deletes `safehousePage4` before `safehousePages` (keep existing type-2 and type-3 child deletes).
2. Assemble: `pageTypeID` 4 returns `{ type: 4, pageID, scene }`. Missing `safehousePage4` uses `scene: ''`, not `type: 404`. Unknown other `pageTypeID` stays `{ type: 404, pageID }`.
3. Blank client pages: existing empty type 1–3, then `emptyPage4` with the next free temp id.
4. `deleteSafehouse`: delete `safehousePage4` for that safehouse’s page ids before deleting `safehousePages` (type-2 and type-3 children already delete).
done when: `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors. `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only missing `frontend-config`. Grep of `addSafehouse.ts` finds `pageTypeID` 4 and `safehousePage4`. Grep of `viewSafehouse.ts` finds `type: 4`. Grep of `deleteSafehouse.ts` finds `safehousePage4`. Grep of `safehouseHook.tsx` finds `emptyPage4`.
depends on: T-214
open questions: none
deviations from design: Designer (2026-12-13) excluded type 4 from `/s/blank`; blank stays empty type 1–3 only. Create still inserts type 4.
result: Create inserts type 4 at index 3; view assembles scene (empty if missing row); delete and removePartial clear safehousePage4; blank pages are emptyPage1–3 only (no emptyPage4).

### T-216: Full Save for type 4 and scene cap
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: Save must write, insert, and omit-delete notes pages, and refuse an over-cap or unreadable scene before any page write.
scope: `backend/server/safehouse/edit/editSafehouse.ts`. Owner: `safehouse-notes.md`. Reuse the scene checks from `backend/server/v2/edit/utilities/pageType4/notesScenesWithinCap.ts` (adapt for `type === 4` or inline the same rules). Do not edit character save. Do not change type-1, type-2, or type-3 Save rules except to leave room for type 4 in the loop.
steps:
1. Before the page write loop, if any posted `type === 4` has a non-string scene, unreadable JSON, or UTF-8 byte length over `NOTES_SCENE_MAX_BYTES`, respond `{ message: 'Notes sheet is limited to 100 MB' }` and write nothing.
2. Accept `type: 4`. `pageID <= 0` inserts `safehousePages` (`pageTypeID` 4) and `safehousePage4` with `scene`. `pageID > 0` updates index and scene only when that row is type 4 for this safehouse. Keep type 404 on the existing keep path.
3. Omitted persisted type-4 ids delete `safehousePage4` then that `safehousePages` row. A short stored type-4 count vs posted count responds `{ message: 'Could not save all sheets' }`. A list with no type 4 is allowed. A list with no type 1 is still refused.
done when: `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors. Grep of `editSafehouse.ts` finds `safehousePage4`, `Notes sheet is limited to 100 MB`, and a type-4 omit delete. Grep finds no character `v2Page4Notes` write in that file.
depends on: T-214
open questions: none
deviations from design: none
result: Cap via safehouseNotesScenesWithinCap before writes; insert/update/omit-delete safehousePage4. No v2Page4Notes writes.

### T-217: Field-POST a safehouse notes stroke and mint
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: Owner strokes must persist immediately, including minting a new type-4 page, matching character `page4Scene`.
scope: `backend/server/safehouse/edit/editSafehouseField.ts`; unindexed `backend/server/vault.ts` (413 path only). Owner: `safehouse-notes.md`. Mirror `backend/server/v2/edit/utilities/pageType4/savePage4Scene.ts` against `safehousePages` / `safehousePage4`. Do not call full Save. Do not change other Safehouse field attributes.
steps:
1. Handle `safehouseNotesScene`: cap and JSON checks first; use `NOTES_STROKE_*` sentences, with `NOTES_STROKE_MISSING_SAFEHOUSE` for a missing or wrong-type page.
2. `pageID > 0`: update `scene` only for type 4 of this owned safehouse; `{ success: true }` or `{ success: false, message }`.
3. `pageID <= 0`: require integer `index` ≥ 0; refuse when stored sheet count ≥ `SAFEHOUSE_SHEET_MAX` with `SAFEHOUSE_SHEET_CAP_MESSAGE`; shift indexes ≥ that index; insert type-4 page and `safehousePage4`; return `{ success: true, pageID }`. Roll back the page row if the notes insert fails.
4. In `vault.ts`, extend the entity-too-large handler so `/api/s/:safehouseID/field` also returns JSON `{ success: false, message: NOTES_STROKE_OVER_REQUEST }` at 413. Leave the `10mb` limit string unchanged.
done when: `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors. Grep of `editSafehouseField.ts` finds `safehouseNotesScene` and `safehousePage4`. Grep of `vault.ts` finds `/api/s/` (or equivalent) beside the existing `/v2/edit/` 413 test.
depends on: T-214
open questions: none
deviations from design: Scene write/mint lives in `saveSafehouseNotesScene.ts` (called from the field handler); `editSafehouseField.ts` greps `safehouseNotesScene` / `saveSafehouseNotesScene`, not the table name.
result: Field POST safehouseNotesScene updates or mints type 4; vault 413 covers `/api/s/:id/field`.

### T-218: Mount notes on the safehouse view and gutter
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: The sheet must show the Excalidraw card, disclose **+ Notes**, and queue strokes the way the character hook does.
scope: `app/src/pages/safehouse/SafehouseView.tsx`; `app/src/pages/safehouse/safehouseHook.tsx`. Import `PageType4` from `app/src/pages/v2/pageTypes/pageType4/PageType4`. Owner: `safehouse-notes.md`. Do not copy `PageType4`. Do not rename `ownsThisCharacter`. Do not edit `V2View.tsx` or character hooks except by import.
steps:
1. Render `PageType4` for `page.type === 4` with `ownsThisCharacter={safehouse.ownsThisSafehouse}`, `notesEpoch`, and updates that expose `persistNotesScene` / `updateNotesScene`. Fragment keys for type 4 use `page.key ?? page.pageID`.
2. Add `notesEpoch` (bump on load, successful Save, Revert). Implement `persistNotesScene` that runs for the owner on blank=false even while `isEditing`, queues one in-flight POST per notes card, mints with `index`, patches live + snapshot, keeps client `key`, drives `isViewSaving`, and toasts stroke failures with `{ autoClose: false }` using the shared sentences (missing-page → `NOTES_STROKE_MISSING_SAFEHOUSE`).
3. Gutter disclosed set: **+ Functions**, **+ Damage Healing**, **+ Stress Healing**, **+ Notes**, then never-mind. `addNotesAfter` inserts `emptyPage4`. Cap toast unchanged. Armed delete and `removePageAt` include type 4. First type 1 still cannot be removed.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only missing `frontend-config`. Grep of `SafehouseView.tsx` finds `PageType4`, `+ Notes`, and `ownsThisSafehouse`. Grep of `safehouseHook.tsx` finds `persistNotesScene`, `notesEpoch`, `safehouseNotesScene`, and `emptyPage4`. Grep of `app/src/pages/safehouse` finds no second `PageType4.tsx`.
depends on: T-214, T-215, T-216, T-217
open questions: none
deviations from design: none
result: Imported PageType4 with ownsThisCharacter=ownsThisSafehouse; notesEpoch + persistNotesScene queue; gutter fa-plus Notes / addNotesAfter; arm-delete type 4.

### T-219: Paint safehouse notes canvases in the PDF
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: html2pdf replaces notes canvases the same way as on the character sheet; without the character paint steps the board is wrong in the Safehouse PDF.
scope: `app/src/pages/safehouse/downloadSafehouse.ts` only. Owner: `safehouse-notes.md` / download rules in `download-character.md`. Copy the notes-scene and frame-name paint behavior from `app/src/pages/v2/hooks/utilities/downloadCharacter.ts`. Do not edit `downloadCharacter.ts`, `PageType4`, or Excalidraw. Do not add a dependency. Do not call `exportToCanvas`.
steps:
1. In the clone callback, pair live `.excalidraw` with clone `.excalidraw` (tree order); pin canvases/imgs to the live canvas box inside `.excalidraw` as in T-158 / `downloadCharacter.ts`.
2. Rasterize each clone node whose id contains `-frame-name-` as in T-157 / `downloadCharacter.ts`.
3. Keep the existing Damage/Stress stripe painter and field copy. Do not query `.version-two-shell`.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only missing `frontend-config`. Grep of `downloadSafehouse.ts` finds `.excalidraw` and `-frame-name-`. Grep of `downloadCharacter.ts` is unchanged for this task (no edit).
depends on: T-218
open questions: none
deviations from design: none
result: downloadSafehouse pins `.excalidraw` canvases and rasterizes `-frame-name-` nodes; character download untouched.

### T-220: Point L1 and inventory at safehouse notes paths
status: done
source: rewrite-ledger/safehouse-notes.md, 2026-12-13
why: New or touched indexed files must stay on existing Safehouse L1 keys; inventory already names type 4 after Order.
scope: repository `00-START-HERE.yaml` adjacent lists for view / edit / add / blank / download safehouse; no new L1 key whose only text is `safehouse notes`. Owner: repository front panels. Ledger routing for `safehouse-notes.md` is already recorded at Order.
steps:
1. Add any new files under `app/src/pages/safehouse/` or `backend/server/safehouse/` or `backend/common/interfaces/safehouse/` to the existing safehouse L1 `adjacent` arrays that already cover those features. Do not invent a feature key.
2. Confirm `feature-inventory.md` Safehouse paragraph still names type 4 and `safehouse-notes.md` after Execute file moves (update only if a path drifted).
done when: Grep of repository `00-START-HERE.yaml` `routing` for safehouse keys lists every new indexed path this feature added. Grep for a routing key that is only `safehouse notes` is 0. Grep of old paths removed by this feature is 0.
depends on: T-214–T-219
open questions: none
deviations from design: none
result: saveSafehouseNotesScene and pageType4 / notesScene adjacents on existing safehouse L1 keys. Inventory already named type 4.

### T-139: Raise the JSON body limit for a notes scene
status: blocked
source: rewrite-ledger/page4-view.md, 2026-10-30
why: `backend/server/vault.ts` sets `bodyParser.json({ limit: '10mb' })`. A legal notes scene is up to 100 MB and rides the full-character POST. The request is rejected before T-136’s cap check. The same ceiling hits Safehouse notes strokes and full Save (`safehouse-notes.md`).
scope: unindexed `backend/server/vault.ts` only. Do not add a scene route. Do not change the per-page cap.
steps:
1. Wait until the designer names the `limit` string.
2. Set `bodyParser.json({ limit })` to that string. Leave every other parser untouched.
done when: grep of `vault.ts` shows the named limit. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing.
depends on: none
open questions: What `limit` string replaces `'10mb'`? Sheet count is at most 15 (`add-page-type-1.md`). Fifteen notes scenes can still exceed one body limit. A Save larger than the chosen limit still fails before the per-page check.
deviations from design: Left blocked. The design chose the full POST and did not name a request ceiling.
result:

## Done

### T-291: Mount the sheet quick-nav list in the shared sidebar
status: done
source: rewrite-ledger/sheet-quick-nav.md; Design 2026-12-18 answers 1, 3, 4, 5, 11, 12, 13
why: The view sidebar has no page list. The designer placed one under Show Quick Edit Locations, hidden on Edit and blank, disabled during download, with the list scrolling inside the sticky column.
scope: `app/src/pages/v2/components/sidebar/Sidebar.tsx`; `Sidebar.css`; callers `app/src/pages/v2/V2View.tsx`, `app/src/pages/safehouse/SafehouseView.tsx`, `app/src/pages/clan/ClanView.tsx`. Owner: `sheet-quick-nav.md`. Do not edit `app/src/pages/v1/components/sidebar/`. Do not add `features/`. Until T-292–T-294 pass rows, a caller may pass an empty list.
steps:
1. Add a row list prop to the shared `Sidebar`. Each row is `{ key, label, targetId }`, and `targetId` may be absent on a `Temporary` row. Render the list under the Quick Edit button only when `!isBlank && !isEditing`.
2. Replace `.sidebar-shell` `height: 150px` with `height: auto` and `max-height: calc(100vh - 30px)` on the three sheet shells. Keep `position: sticky` and `top: 15px`. The list region uses `overflow-y: auto`. Buttons stay above the list and do not shrink away.
3. A row click smooth-scrolls `document.getElementById(targetId)` to the top of the viewport, including when `prefers-reduced-motion: reduce`. Do not mark a current row from scroll position. Do not write the URL hash. A row with no `targetId` does not scroll.
4. When `isDownloading` is true, disable every row and ignore clicks. Leave the list mounted.
5. Pass `isDownloading` through the three view callers if a caller does not already. Do not show the list on `/v/blank`, `/s/blank`, or `/c/blank`.
done when: Grep of `Sidebar.tsx` finds the list render under the Quick Edit button and a blank/edit guard. Grep of `Sidebar.css` finds `max-height: calc(100vh - 30px)` and `overflow-y: auto`, and finds no `height: 150px`. Grep of the v1 sidebar finds no quick-nav list. On a real character view, the list is under **Show Quick Edit Locations**. Edit hides it. `/v/blank` has no list. Starting Download disables the rows. A tall list scrolls inside the sidebar. App `tsc` exits 0 or only missing `frontend-config`.
depends on: none
open questions: none
deviations from design: none
result: Shared sidebar renders the list under Show Quick Edit Locations when the sheet is not blank and not in full Edit. Rows disable during download. Sidebar max-height is calc(100vh - 30px) and the list scrolls. App tsc exits 0 with local frontend-config. Browser: /v/2 list under the Quick Edit button; Edit and /v/blank hide it; Download disables rows; a short viewport scrolls the list inside the sidebar.

### T-292: Name and target character quick-nav rows
status: done
source: rewrite-ledger/sheet-quick-nav.md; Design 2026-12-18 answers 2, 6, 7, 8, 9, 14
why: Character rows must follow the Main Info, dependent-page, and notes-label rules, including expanded safehouse and clan pages.
scope: `app/src/pages/v2/V2View.tsx`; `LinkedSafehouseExpand.tsx`; `LinkedClanExpand.tsx`. Owner: `sheet-quick-nav.md`. Read live `character.pages`. Do not change card layout. Do not add a backend field.
steps:
1. Build character rows from `character.pages` in order. Type 1 uses `generalInfo.name`. Types 2 and 3 use the nearest earlier type 1. Type 4 uses notes `name` when `trim()` is not empty; otherwise the nearest earlier type 1. Apply the empty-name and missing-owner strings in `sheet-quick-nav.md`. Target `#sheet-{pageID}`.
2. For each type 5, while the linked safehouse is unloaded, emit one row labeled `Temporary` with no `targetId`. After load, replace it with one row per linked safehouse page, named by the safehouse rules, targeting `#linked-safehouse-{safehouseID}-sheet-{pageID}`.
3. Do the same for type 6 with the clan rules and `#linked-clan-{clanID}-sheet-{pageID}`.
4. While download has unmounted the expansions, omit those linked page rows. Keep the character sheet rows, disabled by T-291.
5. Pass the rows into `Sidebar`.
done when: On a character with two Main Info pages, a Skills page under the second, an unlabeled Notes page, a labeled Notes page, a whitespace-only Notes name, a linked safehouse, and a linked clan, each visible card has one row with the `sheet-quick-nav.md` text, and a click brings that card’s wrapper to the top. A loading link shows one row labeled `Temporary`, then the expanded page rows. App `tsc` exits 0 or only missing `frontend-config`.
depends on: T-291
open questions: none
deviations from design: Naming lives in `sheetQuickNav.ts`. Embedded safehouse and clan hooks expose `loadFailed` so a failed expand drops that slot’s rows.
result: `/v/2` listed Ash/Briar Main Info, dependent Skills and NPCs, labeled Notes, whitespace Notes as Briar Notes, linked safehouse and clan pages, and Temporary while a link loaded. Clicks scrolled Camp Journal, Yard Functions, and Oaths to the top. An aborted safehouse fetch left no safehouse rows. App tsc 0.

### T-293: Name and target safehouse quick-nav rows
status: done
source: rewrite-ledger/sheet-quick-nav.md; Design 2026-12-18 answers 1, 6–9
why: A standalone safehouse view needs the same list, adapted to Functions, Damage Healing, Stress Healing, and Notes.
scope: `app/src/pages/safehouse/SafehouseView.tsx`. Owner: `sheet-quick-nav.md`. Read live `safehouse.pages`. Do not change safehouse card layout.
steps:
1. Build one row per safehouse page in stack order. Type 1 uses that page’s `name` and the Functions strings. Types 2 and 3 use the nearest earlier type 1. Type 4 uses notes `name` when present; otherwise the nearest earlier Functions name. Apply the empty and missing strings in `sheet-quick-nav.md`.
2. Target `#sheet-{pageID}`. Pass the rows into the shared `Sidebar`.
3. Leave `/s/blank` without a list.
done when: On a safehouse with two Functions pages, a Damage Healing page, a Stress Healing page, an unlabeled Notes page, and a labeled Notes page, each card has one row with the safehouse strings, and a click scrolls to that card. `/s/blank` has no list. App `tsc` exits 0 or only missing `frontend-config`.
depends on: T-291
open questions: none
deviations from design: Naming lives in `sheetQuickNav.ts`, shared with the character view.
result: `/s/1` listed Hall and Yard Functions, Damage Healing, Stress Healing, unlabeled Notes, Stores, and the extra notes pages. Clicking Stores scrolled that card to the top. `/s/blank` had no list. A whitespace Functions name used the type name alone. App tsc 0.

### T-294: Name and target clan quick-nav rows
status: done
source: rewrite-ledger/sheet-quick-nav.md; Design 2026-12-18 answers 1, 6–10
why: A standalone clan view needs the same list. Clan type 1 is `{clanName} Clan`.
scope: `app/src/pages/clan/ClanView.tsx`. Owner: `sheet-quick-nav.md`. Read live `clan.pages`. Do not change clan card layout.
steps:
1. Build one row per clan page in stack order. Type 1 uses that page’s `name`: `{name} Clan`, or `Clan` when the name is empty. Type 2 uses notes `name` when present; otherwise the nearest earlier Clan page, with the Notes strings in `sheet-quick-nav.md`.
2. Target `#sheet-{pageID}`. Pass the rows into the shared `Sidebar`.
3. Leave `/c/blank` without a list.
done when: On a clan with two Clan pages and both a labeled and an unlabeled Notes page, each card has one row with the clan strings, and a click scrolls to that card. `/c/blank` has no list. App `tsc` exits 0 or only missing `frontend-config`.
depends on: T-291
open questions: none
deviations from design: Naming lives in `sheetQuickNav.ts`, shared with the character view.
result: `/c/1` listed Rook Clan, Rook Notes, Vale Clan, and Oaths. Clicking Oaths scrolled that card to the top. `/c/blank` had no list. A whitespace Clan name used Clan and Notes alone. App tsc 0.

### T-195: Add SafehousePage3 contract and field attributes
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Type 3 needs its own payload, empty helper, and field attributes before schema or UI.
scope: `backend/common/interfaces/safehouse/safehouse.ts`; `backend/common/textareaLimits.ts`. Owner: `safehouse-stress-healing.md`. Do not edit type-2 healing cell rules. Do not edit Functions.
steps:
1. Add `SafehousePage3` `{ type: 3, pageID, key?, itemTreasury: string, resources: string, healing: SafehouseHealingRow[] }`. Add `emptyPage3(pageID, key?)` with empty strings and `healing: []`. Include it in `SafehousePage`.
2. Add field attributes `safehouseStressHealingRow`, `safehouseItemTreasury`, `safehousePage3Resources`. Keep `safehouseHealingRow` for type 2 only.
3. Add `textareaCaps.safehouseItemTreasury` and `textareaCaps.safehousePage3Resources`, both `TEXTAREA_DEFAULT_MAX` (1350). Do not add a healing key; cell cap stays `SAFEHOUSE_FUNCTION_TEXT_MAX`.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `type: 3`, `emptyPage3`, `safehouseStressHealingRow`, `safehouseItemTreasury`, `safehousePage3Resources`, and finds no reuse of `safehouseHealingRow` as the type-3 attribute name. Grep of `textareaLimits.ts` finds both new caps keys.
depends on: none
open questions: none
deviations from design: none
result: SafehousePage3, emptyPage3, safehouseStressHealingRow / ItemTreasury / Page3Resources attributes, and textarea caps added. tsc -p backend/common exits 0.

### T-196: Create safehousePage3 tables on boot
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Type 3 needs its own page and healing child tables, applied the same way as type 2.
scope: unindexed `backend/server/db/ensureSchema.ts` `createSafehouseTables`; `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-stress-healing.md`. Do not insert type-3 pages or healing rows. Do not alter type-2 tables. Do not backfill.
steps:
1. `CREATE TABLE IF NOT EXISTS safehousePage3 (pageID integer primary key, itemTreasury text not null default '', resources text not null default '')`.
2. `CREATE TABLE IF NOT EXISTS safehousePage3Healing (id serial primary key, pageID integer not null, value varchar(500) not null default '', index integer not null, chartColumn integer)`.
3. Fail closed when either table or `chartColumn` is missing, matching type 2. Mirror both creates in `safehouse.sql`.
done when: `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors. Grep of `ensureSchema.ts` and `safehouse.sql` finds `safehousePage3` and `safehousePage3Healing`, and finds no `insert into safehousePage3`.
depends on: T-195
open questions: none
deviations from design: none
result: safehousePage3 and safehousePage3Healing created in ensureSchema and safehouse.sql with fail-closed checks. No seed inserts.

### T-197: Create inserts type 3; clear it on partial failure and full delete
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: New safehouses get type 3 at index 2. Deletes must not leave orphans.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/delete/deleteSafehouse.ts`. Owner: `safehouse-stress-healing.md`. Do not backfill. Do not change the home list query.
steps:
1. After a successful type-2 insert, insert `safehousePages` (`index` 2, `pageTypeID` 3) and one `safehousePage3` row. On failure, run partial delete.
2. Partial delete also deletes `safehousePage3Healing` and `safehousePage3` for that safehouse (before `safehousePages`).
3. Full delete also deletes `safehousePage2Healing`, `safehousePage2Income`, `safehousePage2`, `safehousePage3Healing`, and `safehousePage3` for the safehouse’s pages before deleting `safehousePages` (closes the pre-existing type-2 orphan gap in the same change).
done when: Grep of `addSafehouse.ts` finds `pageTypeID` 3 and `safehousePage3`, and finds no backfill query. Grep of `deleteSafehouse.ts` finds `safehousePage3Healing` and `safehousePage2Healing`. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-196
open questions: none
deviations from design: Full delete also clears type-2 children; that was already required for correctness and is in scope when touching delete.
result: Create inserts type 3 at index 2. Partial and full delete clear page3 (+ page2 children on full delete).

### T-198: Assemble type 3 on view
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: View must return Stress Healing pages instead of type 404.
scope: `backend/server/safehouse/view/viewSafehouse.ts`. Owner: `safehouse-stress-healing.md`. Do not change type-1 or type-2 assemble. Do not select type-2 tables for type 3.
steps:
1. Add `assemblePage3(pageID)` returning `{ type: 3, pageID, itemTreasury, resources, healing }`. `healing` is legal cells only, ordered by `index` then `chartColumn`, omitting null/`chartColumn` and illegal pairs the same way as `assemblePage2`.
2. Missing `safehousePage3` row → empty strings and `healing: []`, not `type: 404`.
3. In `assembleSafehouse`, `pageTypeID` 3 calls `assemblePage3`. Unknown types stay 404.
done when: Grep of `viewSafehouse.ts` finds `assemblePage3`, `safehousePage3Healing`, and `type: 3`. Grep finds no `safehousePage2Healing` inside `assemblePage3`. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-196
open questions: none
deviations from design: none
result: assemblePage3 returns type 3 with legal healing cells; view routes pageTypeID 3.

### T-199: Persist and omit type 3 on full Save
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Save must write Stress pages and delete omitted ones.
scope: `backend/server/safehouse/edit/editSafehouse.ts`. Owner: `safehouse-stress-healing.md`. Do not change type-1 save. Do not require a type 2 or type 3 in the posted list.
steps:
1. Parse posted `type: 3` with `itemTreasury`, `resources`, and `healing` length `SAFEHOUSE_HEALING_CELLS` (136 legal pairs once each). Cap strings with `textareaCharCount` at 1350; cell values at 500. Failures use the same messages as type 2 (`Could not save all sheets` / `Text is too long`).
2. `pageID <= 0` inserts `safehousePages` type 3 plus `safehousePage3` plus healing upserts. `pageID > 0` updates only when the row is type 3 for this safehouse. Empty cell value deletes that row; non-empty upserts; then delete healing rows whose pair is not posted (including null `chartColumn`).
3. Track existing type-3 ids; omitted ones delete `safehousePage3Healing`, then `safehousePage3`, then `safehousePages`. Gate short stored type-3 count like type 2. A list with no type 3 still saves.
done when: Grep of `editSafehouse.ts` finds `pageTypeID = 3`, `safehousePage3Healing`, and `SAFEHOUSE_HEALING_CELLS` on the type-3 path. Grep finds no requirement that a type 3 must be posted. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-196
open questions: none
deviations from design: none
result: Full Save parses/writes/omits type 3 with 136 healing cells; no type-3 required in posted list.

### T-200: Play-time field POSTs for type 3
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Stress cells and notes need their own attributes on type-3 pages.
scope: `backend/server/safehouse/edit/editSafehouseField.ts`. Owner: `safehouse-stress-healing.md`. Do not change `safehouseHealingRow` type-2 gating.
steps:
1. Accept `safehouseStressHealingRow` only when the page is type 3 for this safehouse. Same `{ index, column, value }` validation and 500 cap as type 2. Write `safehousePage3Healing`. After a successful write, delete null-`chartColumn` rows for that page.
2. Accept `safehouseItemTreasury` and `safehousePage3Resources` on type 3 only. Cap 1350 via `textareaCharCount`. Update `safehousePage3`.
3. Refuse those attributes on type 1/2. Keep type-2 attributes refused on type 3.
done when: Grep of `editSafehouseField.ts` finds `safehouseStressHealingRow`, `safehouseItemTreasury`, `safehousePage3Resources`, and `safehousePage3Healing`. Grep of the type-2 `safehouseHealingRow` branch still requires `pageTypeID` 2. `npx tsc --noEmit -p backend/server` exits 0, or only pre-existing errors.
depends on: T-196
open questions: none
deviations from design: none
result: Field POSTs safehouseStressHealingRow, safehouseItemTreasury, safehousePage3Resources gated to type 3.

### T-201: Extract the shared safehouse healing chart
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Stress and Damage charts must stay identical; one component owns the grid.
scope: `app/src/pages/safehouse/` (new shared chart module, e.g. `SafehouseHealingChart.tsx` + CSS; update `PageTypeSafehouseDamage.tsx` / `.css`). Owner: `safehouse-stress-healing.md`. Do not change legal-cell rules. Do not import `Functions.tsx`. Do not edit `downloadCharacter.ts`.
steps:
1. Move `CHART_ROWS`, the two header rows, the body grid, and per-cell inputs into a shared component used by Damage. Props: healing rows, pageID, set/blur callbacks (or equivalent updates). Keep Damage title, Additional Notes overlay, NPCs, and Income outside the shared chart.
2. Move shared chart CSS with it. Damage-only overlay/bottom rules stay in `PageTypeSafehouseDamage.css`.
3. Damage behavior on `/s/blank` and play-time blur stays the same (136 inputs, headings and overlay cells without inputs).
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouseDamage.tsx` finds the shared chart import and finds no local `CHART_ROWS`. Grep of the shared module finds `isSafehouseHealingCell`. In the browser, Damage page still shows 136 chart inputs and 816×1056.
depends on: none
open questions: none
deviations from design: none
result: SafehouseHealingChart extracted; Damage uses it; no local CHART_ROWS in Damage.

### T-202: Draw the Stress Healing page
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: PDF page 3 is its own card: shared chart, Item Treasury overlay, Resources bottom.
scope: `app/src/pages/safehouse/` (`PageTypeSafehouseStress.tsx`, `.css`, meditating asset copy under `assets/`). Owner: `safehouse-stress-healing.md`. Do not import `Functions.tsx`. Do not edit `V2View.tsx` or `downloadCharacter.ts`.
steps:
1. Copy `person-meditating-solid-full.svg` into `app/src/pages/safehouse/assets/`. Title: that `img` (sized/recolored to match Damage’s staff-snake) plus **Stress Healing**. Root `.page.card.page-type-safehouse-stress`.
2. Render the shared healing chart. Overlay **Item Treasury** on the same footprint/geometry as Damage’s Additional Notes overlay; textarea capped with `textareaCaps.safehouseItemTreasury`; class under the download notes selector pattern.
3. Bottom full-width **Resources** only (no NPCs, no Income). Cap `textareaCaps.safehousePage3Resources`. Choose writing-area `calc(N * 17.38px)` from PDF page 3 so the card border box is 816×1056; if it is not, stop and report. Record N in the result.
4. Blank read-only; otherwise wire play-time blur and Edit-local updates for cells and both notes (hook lands in T-203 if not yet present—land stubs only if T-203 is paired in the same Execute).
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or only the pre-existing missing `frontend-config`. Grep finds `Item Treasury`, `Stress Healing`, `page-type-safehouse-stress`, and the meditating asset under `app/src/pages/safehouse/`. Grep finds no `Income Sources` in the Stress page file. In the browser, `/s/blank` shows the Stress card at 816×1056 with the shared chart and no income list.
depends on: T-201
open questions: none
deviations from design: none
result: PageTypeSafehouseStress with meditating title icon, Item Treasury overlay, Resources N=18. Blank page border 816×1056.

### T-203: Wire Stress pages in view, blank, gutter, hook, and Save
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Catalog chrome and client persistence must treat type 3 like the other safehouse pages.
scope: `app/src/pages/safehouse/SafehouseView.tsx`; `safehouseHook.tsx`; `downloadSafehouse.ts` only if the notes selector must include the Stress notes class. Owner: `safehouse-stress-healing.md`. Do not edit character gutters. Do not backfill.
steps:
1. Blank: `pages: [emptyPage1(0), emptyPage2(-1), emptyPage3(-2)]` (temp ids as the hook already patterns).
2. Render `type: 3` with `PageTypeSafehouseStress`. Armed delete allows type 3. Disclosed gutter: **+ Stress Healing** after **+ Damage Healing**, calling `addStressHealingAfter`. Cap 15 unchanged.
3. Hook: `set`/`blur` for stress healing cells via `safehouseStressHealingRow`; notes via `safehouseItemTreasury` / `safehousePage3Resources`. Save pads type-3 `healing` to 136 like type 2. `removePageAt` allows type 3.
4. Download still paints each `.page`; extend the notes selector only if Stress notes would otherwise be skipped.
done when: Grep of `SafehouseView.tsx` finds `Stress Healing` and `PageTypeSafehouseStress`. Grep of `safehouseHook.tsx` finds `emptyPage3`, `safehouseStressHealingRow`, and `filledHealing` (or equivalent) for type 3. Grep of character gutter files finds no `Stress Healing`. In the browser, `/s/blank` shows three cards; Edit gutter shows the three add labels in order.
depends on: T-195, T-202
open questions: none
deviations from design: none
result: Blank has three pages; gutter + Stress Healing; hook pads type-3 healing; download notes selector covers stress notes.

### T-204: Point L1 adjacencies at Stress Healing files
status: done
source: rewrite-ledger/safehouse-stress-healing.md, 2026-12-13
why: Indexed safehouse files must stay on the YAML routes. No new objective key for “page type 3”.
scope: repository `00-START-HERE.yaml` `routing` adjacencies for view / edit / create / add sheet / delete safehouse only. Owner: repository front panel. Do not add a routing key whose text is only `safehouse page type 3`.
steps:
1. Add `app/src/pages/safehouse/` Stress files and `backend` safehouse page-3 paths to the existing safehouse view/edit/create/add/delete `adjacent` lists as those files appear.
done when: Grep of `00-START-HERE.yaml` `routing` keys finds no bare `page type 3` / `stress healing` objective key. The safehouse view/edit adjacents name the new Stress page module once it exists.
depends on: T-202
open questions: none
deviations from design: none
result: Root YAML adjacencies name Stress/HealingChart modules; no bare page-type-3 objective key.

### T-194: Inset Resources and add the rows
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-13
why: Resources is flush to the chart column and the row above it. The designer asked for a 15px gap on the top and left, two more Resources rows, and three more rows on NPCs and Income. The Resources bar has to shrink to one row or the sheet passes 1056px.
scope: `app/src/pages/safehouse/PageTypeSafehouseDamage.css`. Owner: `safehouse-damage-healing.md`. Do not edit `PageTypeSafehouseDamage.tsx` except where a class is required for the Resources heading, and it is not. Do not edit `safehouseHook.tsx`, `downloadSafehouse.ts`, `downloadCharacter.ts`, `isSafehouseHealingCell`, or the chart header markup. Do not change the title icon, the hour font, or the Income column heads. Do not shrink the NPC or Income headings. Do not edit Functions.
steps:
1. Place `.safehouse-damage-resources` at `top: calc(25 * 17.38px + 15px)` and `left: calc(100% * 2.2 / 5.2 + 15px)`, `right: 0`, `height: calc(11 * 17.38px)`, `overflow: hidden`. Keep the white background and `z-index: 3`.
2. `.safehouse-damage-resources > h1` is one row: `height`, `min-height`, and `line-height` 17.38px, `padding: 0`, `margin: 0`, `overflow: hidden`. Do not change the font size. Do not apply that rule to the NPC or Income headings.
3. Resources textarea min and max `calc(10 * 17.38px)`. NPC textarea min and max `calc(18 * 17.38px)`. Leave the zebra, the washes, and both 1350 caps.
4. Set `.safehouse-damage-bottom` `margin-top` to `calc(17.38px + 15px)`. That replaces the 4px gap. NPCs and Income start below the Resources block.
5. Do not add inputs in the 15px gap. Columns 2–4 at body indexes 25–34 stay without inputs. If a `.page` border box is not 816×1056, stop and report. Do not pick another band count. Do not shrink the chart.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouseDamage.css` finds `calc(10 * 17.38px)`, `calc(18 * 17.38px)`, `calc(25 * 17.38px + 15px)`, and `calc(17.38px + 15px)`, and finds no `calc(8 * 17.38px)` and no `calc(15 * 17.38px)`. Grep of `downloadSafehouse.ts` still finds `safehouse-damage-notes` and finds no second selector. In the browser, `/s/blank` shows the Resources bar at 17.38px, the Resources writing area at 173.8px, the NPC writing area at 312.84px, and 17 income rows. The Resources block starts 15px below chart body row 26 and 15px right of the column-3 edge. A column-3 cell at body index 25 still has no input. Each `.page` border box is 816×1056, and the last income row is inside that border.
depends on: T-193
open questions: none
deviations from design: The Resources heading rule is `.v2 .safehouse-damage-resources > h1` so it overrides `.v2 h1` padding. The plain selector ties that rule and the bar stays 24px.
result: `/s/blank` shows the Resources box on body row 26 and on the column-3 edge. The heading has a 15px top and left margin. The writing area has a 15px left margin. The chart does not show in that margin. The bar is 17.38px and the writing area is 173.8px. NPCs are 18 bands. Income shows 17 rows. The third column of body index 25 has no input. Both `.page` boxes are 816×1056. The last income row ends at 1054px, inside the border. App tsc exits 0. The painter still selects `safehouse-damage-notes` only.

### T-193: Raise the income cap to 17
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-13
why: Income Sources gains three rows. The list already stops at `SAFEHOUSE_INCOME_CAP`. The server does not count income rows.
scope: `backend/common/interfaces/safehouse/safehouse.ts` `SAFEHOUSE_INCOME_CAP`. Owner: `safehouse-damage-healing.md`. Do not add a server length check. Do not change `textareaCaps`. Do not change healing cells, Functions, or the income table.
steps:
1. Set `SAFEHOUSE_INCOME_CAP` to 17. The insert, the leftover pads, and the hook already read that constant.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `SAFEHOUSE_INCOME_CAP = 17` and finds no `SAFEHOUSE_INCOME_CAP = 14`. Grep of `editSafehouse.ts` and `editSafehouseField.ts` finds no `SAFEHOUSE_INCOME_CAP`.
depends on: none
open questions: none
deviations from design: none
result: `SAFEHOUSE_INCOME_CAP` is 17. The blank sheet shows 17 income rows. `editSafehouse.ts` and `editSafehouseField.ts` do not name the cap. `tsc -p backend/common` exits 0.

### T-192: Skip a null healing chart column
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: An old Healing Source row has no `chartColumn`. The reader turns that null into column 0, and a play-time edit inserts a second row instead of replacing it. The sheet keeps the old string.
scope: `backend/server/safehouse/view/viewSafehouse.ts` `assemblePage2`. `backend/server/safehouse/edit/editSafehouseField.ts` `safehouseHealingRow`. Owner: `safehouse-damage-healing.md`. Do not renumber an old slot `index` into a body row. Do not edit the client. Do not edit Functions or Income. `editSafehouse.ts` `writeHealing` already deletes a row whose pair is not in the posted set, and a null `chartColumn` is not one of those pairs. Leave that delete as it is.
steps:
1. In `assemblePage2`, omit a healing row when `slot.chartcolumn == null`. Do that before `Number`. A value that is not an integer is omitted too. A legal pair is still `{ id, index, column, value }`.
2. In the `safehouseHealingRow` handler, after the empty delete or the upsert succeeds, `delete from safehousePage2Healing where pageID = $1 and chartColumn is null`. Do that on both the empty path and the saved path. Do not do it when the handler refuses the field or the text is too long. Do not copy the old value onto the new row.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `viewSafehouse.ts` finds `slot.chartcolumn == null`. Grep of `editSafehouseField.ts` finds `chartColumn is null`. Grep of `editSafehouse.ts` still finds `posted.has` in `writeHealing`.
depends on: T-189, T-190
open questions: none
deviations from design: none
result: View omits a null or non-integer `chartColumn` before `Number`. A play-time healing write deletes null-`chartColumn` rows for that page after the cell write succeeds, and not when the field is refused. `writeHealing` still deletes a row that is not in the posted set. Server tsc’s only errors are the pre-existing missing `server-config`.

### T-191: Draw an input in every legal healing cell
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: The chart still has 29 inputs, all in column 1, and each one is taller than its row.
scope: `app/src/pages/safehouse/` (`PageTypeSafehouseDamage.tsx`, `PageTypeSafehouseDamage.css`, `safehouseHook.tsx`). Do not import `Functions.tsx`. Do not edit `DoubleColumn.css`, `NotesPanes`, `PageTypeSafehouse.tsx`, `V2View.tsx`, `downloadSafehouse.ts`, or `downloadCharacter.ts`. Owner: `safehouse-damage-healing.md`.
steps:
1. Each of the 35 body rows stays 17.38px, columns `1.2fr 1fr 1fr 1fr 1fr`, `#bdbdbd` between columns. The row clips its contents. A grid cell has `min-height: 0` so the input cannot grow the row. Every legal cell, from `isSafehouseHealingCell`, is one `input.character-value` left of that cell’s printed text. The input’s border box height equals the row. Text is 15px. A heading cell is the day label and has no input. A cell under Resources has its printed text and no input. A missing stored cell renders `''`.
2. Blank is read-only and does not POST. Otherwise blur POSTs `safehouseHealingRow` with `{ index, column, value }` when `pageID > 0`, the viewer owns the safehouse, and Edit is off. `index` is the body row. `column` is 0 through 4. While editing, the change stays local until Save. The full Save body sends 136 healing items, each `{ id, index, column, value }`. `maxLength` is `SAFEHOUSE_FUNCTION_TEXT_MAX`.
3. Do not put the input in `.safehouse-damage-notes`. Do not add the chart to the stripe selector in `downloadSafehouse.ts`. Resources, NPCs, and Income stay as they are. If a `.page` border box is not 816×1056, stop and report. Do not pick another row count.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouseDamage.tsx` finds `isSafehouseHealingCell` and finds no `healingSlot`. Grep of `safehouseHook.tsx` finds `column` on the healing field POST and finds no `SAFEHOUSE_HEALING_SLOTS`. Grep of `downloadSafehouse.ts` still finds `safehouse-damage-notes` and finds no second selector. In the browser, `/s/blank` shows 136 read-only chart inputs. The column-1 `5 Days +` cell and the column-2 `5 Days +` cell have no input. A column-3 cell on the first body row has an input. A column-3 cell at body index 25 has no input. Setting one input to `33` leaves that input’s border box the same height as its row, 17.38px. Each `.page` border box is 816×1056.
depends on: T-189, T-190
open questions: none
deviations from design: none
result: `/s/blank` shows 136 read-only chart inputs. The column-1 `5 Days +` cell and the column-2 `5 Days +` cell have no input. The first body row’s third column has an input. Body index 25, third column, has none. An input set to `33` is 17.38px, the same height as its row. Both `.page` boxes are 816×1056. App tsc exits 0. The painter still selects `safehouse-damage-notes` only.

### T-190: Read and write the 136 healing cells
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: View, full Save, and play-time blur have to round-trip one string per legal cell. An old column-1 slot index is not a body row and must not be shown as one.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/edit/editSafehouse.ts`; `backend/server/safehouse/edit/editSafehouseField.ts`. Owner: `safehouse-damage-healing.md`. Do not change the home list query. Do not backfill pages. Do not copy `healingSource` into a cell. Do not change Functions or Income field attributes.
steps:
1. Create stays type 1 at index 0 and type 2 at index 1. Do not insert into `safehousePage2Healing`. `removePartial` still deletes `safehousePage2Healing` before `safehousePage2`.
2. Assemble: `healing` is the stored legal cells ordered by `index`, then `chartColumn`, each `{ id, index, column, value }`. Skip a row whose `chartColumn` is null or whose pair fails `isSafehouseHealingCell`. Do not select `healingSource`. A missing `safehousePage2` row uses `''` for the two notes and `healing: []`, `income: []`.
3. Full Save does not write `healingSource`. `healing` must be 136 items, one legal pair each, each pair once. Any other length or pair responds `{ message: 'Could not save all sheets' }` and does not write that page. A `value` over 500 responds `{ message: 'Text is too long' }` and does not write that page. An empty value deletes that cell’s row if one exists. A non-empty value updates the row at that `index` and `chartColumn`, or inserts one. After that, delete rows for that page whose pair is not in the posted set. Deleting a type-2 page still deletes `safehousePage2Healing` first. A list with no type 1 is still refused. A list with no type 2 is saved.
4. Field POST: `safehouseHealingRow` takes `{ index, column, value }`. The pair must pass `isSafehouseHealingCell` on a type-2 page of this safehouse. Over 500 returns `{ success: false, message: 'Text is too long' }` and does not write. An empty value deletes that cell. A non-empty value upserts it and returns `{ success: true, id }`. A body with no `column` is `{ success: false, message: 'Invalid field' }`. Do not handle `safehouseHealingSource`.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `editSafehouse.ts` finds `chartColumn` and `SAFEHOUSE_HEALING_CELLS`, and finds no `SAFEHOUSE_HEALING_SLOTS`. Grep of `editSafehouseField.ts` finds `chartColumn` and finds no `SAFEHOUSE_HEALING_SLOTS`. Grep of `viewSafehouse.ts` finds `chartColumn`. Grep of `listSafehouses.ts` finds no `safehousePage2Healing`.
depends on: T-189
open questions: none
deviations from design: none
result: View returns legal cells as `{ id, index, column, value }` and skips a row with no `chartColumn`. Save requires 136 legal pairs and deletes any other row for that page. Field POST `safehouseHealingRow` takes `{ index, column, value }` and rejects a body with no `column`. Server tsc’s only errors are the pre-existing missing `server-config`. The list query does not name `safehousePage2Healing`.

### T-189: Store the 136 healing cells
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: Each legal chart cell is its own string. The 29 column-1 slots are not that store, and a slot index that skips headings is not a body row.
scope: `backend/common/interfaces/safehouse/safehouse.ts` (`SafehouseHealingRow`, `SAFEHOUSE_HEALING_CELLS`, `isSafehouseHealingCell`). `backend/server/db/ensureSchema.ts` `createSafehouseTables`. `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-damage-healing.md`. Do not insert healing rows. Do not drop `healingSource`. Do not renumber stored slot indexes. Do not edit Functions or Income columns.
steps:
1. Replace `SAFEHOUSE_HEALING_SLOTS` with `SAFEHOUSE_HEALING_CELLS = 136` and `isSafehouseHealingCell(index, column)`. A cell is legal when `index` is an integer 0 through 34 and `column` is an integer 0 through 4, unless it is a day heading or under Resources. Column 0 headings: indexes 4, 9, 14, 19, 24, 29. Column 1 headings: indexes 8, 17, 26. Under Resources: columns 2, 3, and 4 at indexes 25 through 34. Add `column: number` to `SafehouseHealingRow`.
2. In `createSafehouseTables` and in `safehouse.sql`, `safehousePage2Healing` has `chartColumn integer` beside `index`. `index` is the body row. `chartColumn` is the column. For a table that already exists, `alter table safehousePage2Healing add column if not exists chartColumn integer`. Fail closed when `chartColumn` is missing. Do not insert into the table. Do not update existing `index` values.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `safehouse.ts` finds `SAFEHOUSE_HEALING_CELLS = 136` and `isSafehouseHealingCell`, and finds no `SAFEHOUSE_HEALING_SLOTS`. Grep of `ensureSchema.ts` and of `safehouse.sql` finds `chartColumn` and finds no `insert into safehousePage2Healing`.
depends on: none
open questions: none
deviations from design: none
result: `SAFEHOUSE_HEALING_CELLS` is 136 and `isSafehouseHealingCell` is the legal-cell rule. `SafehouseHealingRow` has `column`. `chartColumn` is created and added when the table already exists. Neither schema file inserts a healing row. `tsc -p backend/common` exits 0.

### T-188: Draw the healing chart as rows
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: The chart is still one textarea over 35 lines. The template’s lines are rows, and the day lines are headings.
scope: `app/src/pages/safehouse/` (`PageTypeSafehouseDamage.tsx`, `PageTypeSafehouseDamage.css`, `safehouseHook.tsx`). Do not import `Functions.tsx`. Do not edit `DoubleColumn.css`, `NotesPanes`, `PageTypeSafehouse.tsx`, `V2View.tsx`, `downloadSafehouse.ts`, or `downloadCharacter.ts`. Owner: `safehouse-damage-healing.md`.
steps:
1. Remove the textarea that spans `calc(35 * 17.38px)`. Each of the 35 body lines is a row: height 17.38px, columns `1.2fr 1fr 1fr 1fr 1fr`, `#bdbdbd` between columns. First body row white, even body rows `#f3f3f3`. The second header row is `#f3f3f3` across all five columns. Printed hour and day text stays 11px.
2. Body indexes 4, 9, 14, 19, 24, and 29 are headings (`5 Days +`, `4 Days +`, `3 Days +`, `2 Days +`, `1 Day +`, `0 Days +`). No input there. On every other body row, column 1 is one `input.character-value`, height 100% of the row, 15px, left of that row’s printed hours. `maxLength` is `SAFEHOUSE_FUNCTION_TEXT_MAX`. The stored index is the slot, 0 through 28, in the order body indexes 0–3, 5–8, 10–13, 15–18, 20–23, 25–28, 30–34. A missing slot renders `''`. Blank is read-only and does not POST. Otherwise blur POSTs `safehouseHealingRow` with `{ index, value }` when `pageID > 0`, the viewer owns the safehouse, and Edit is off. While editing, the change stays local until Save. The full Save body sends 29 healing items and does not send `healingSource`.
3. Do not put the input in `.safehouse-damage-notes`. Do not add the chart to the stripe selector in `downloadSafehouse.ts`. Resources, NPCs, and Income stay as they are. If a `.page` border box is not 816×1056, stop and report. Do not pick another row count.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouseDamage.tsx` finds `5 Days +` and finds no `safehouse-damage-healing-source`. Grep of `PageTypeSafehouseDamage.css` finds no `calc(35 * 17.38px)`. Grep of `safehouseHook.tsx` finds `safehouseHealingRow` and finds no `safehouseHealingSource`. Grep of `downloadSafehouse.ts` still finds `safehouse-damage-notes` and finds no second selector. In the browser, `/s/blank` shows 29 read-only inputs, no input on the `5 Days +` row, and each `.page` border box is 816×1056.
depends on: T-186, T-187
open questions: none
deviations from design: Save pads a sparse `healing` list to 29 items before POST. View still returns only the stored rows.
result: `/s/blank` shows 35 chart rows and 29 read-only inputs. The `5 Days +` row and the `0 Days +` row have no input. The row at `6 Hours | 5 Days +` still has one. The second header is `#f3f3f3`, even body rows are `#f3f3f3`, and the first body row is white. Both `.page` boxes are 816×1056, and the damage card’s scroll height stays 1056. App tsc exits 0. The painter still selects `safehouse-damage-notes` only.

### T-187: Read and write the 29 healing rows
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: View, full Save, and play-time blur have to round-trip one string per slot. Existing safehouses stay without a type-2 page, and an existing type-2 page is not filled with rows.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/edit/editSafehouse.ts`; `backend/server/safehouse/edit/editSafehouseField.ts`. Owner: `safehouse-damage-healing.md`. Do not change the home list query. Do not backfill pages. Do not copy `healingSource` into a slot. Do not change Functions or Income field attributes.
steps:
1. Create stays type 1 at index 0 and type 2 at index 1. Do not insert into `safehousePage2Healing`. `removePartial` deletes `safehousePage2Healing` before `safehousePage2`.
2. Assemble: `pageTypeID` 2 returns `{ type: 2, pageID, npcs, resources, healing, income }`. `healing` is the stored rows ordered by `index`, each `{ id, index, value }`. Do not select `healingSource`. A missing `safehousePage2` row uses `''` for the two notes and `healing: []`, `income: []`, not `type: 404`.
3. Full Save does not write `healingSource`. `healing` must be 29 items whose indexes are 0 through 28, each once. Any other length or index responds `{ message: 'Could not save all sheets' }` and does not write that page. A `value` over 500 responds `{ message: 'Text is too long' }` and does not write that page. An empty value deletes that slot’s row if one exists. A non-empty value updates the row at that index, or inserts one. Deleting a type-2 page deletes `safehousePage2Healing`, then `safehousePage2Income`, then `safehousePage2`, then the `safehousePages` row. A list with no type 1 is still refused. A list with no type 2 is saved.
4. Field POST: `safehouseHealingRow` takes `{ index, value }`. `index` must be an integer 0 through 28 on a type-2 page of this safehouse. Over 500 returns `{ success: false, message: 'Text is too long' }` and does not write. An empty value deletes that slot. A non-empty value upserts it and returns `{ success: true, id }`. Do not handle `safehouseHealingSource`. Income attributes stay as they are. Function and footer attributes still require type 1.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `addSafehouse.ts` finds `safehousePage2Healing` and finds no `insert into safehousePage2Healing`. Grep of `viewSafehouse.ts` finds `safehousePage2Healing` and finds no `healingSource`. Grep of `editSafehouse.ts` finds `safehousePage2Healing` and finds no `healingSource`. Grep of `editSafehouseField.ts` finds `safehouseHealingRow` and finds no `safehouseHealingSource`. Grep of `listSafehouses.ts` finds no `safehousePage2Healing`.
depends on: T-186
open questions: none
deviations from design: A stored index outside 0–28 is deleted on Save. The 29 posted slots are unchanged.
result: Create inserts no healing rows and deletes `safehousePage2Healing` on a partial failure. View returns stored slots and does not read `healingSource`. Save requires 29 indexes, refuses an over-cap value with `Text is too long`, and upserts or deletes by index. Field POST `safehouseHealingRow` does the same for one slot. Server tsc’s only errors are the pre-existing missing `server-config`. The list query does not name `safehousePage2Healing`.

### T-186: Store the 29 healing rows
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-12-12
why: Each non-heading chart row is its own string. The one `healingSource` column is not that store.
scope: `backend/common/interfaces/safehouse/safehouse.ts` (`SafehousePage2`, `emptyPage2`, `SAFEHOUSE_HEALING_SLOTS`, `SafehouseFieldAttribute`). `backend/common/textareaLimits.ts` (drop `textareaCaps.safehouseHealingSource`). `backend/server/db/ensureSchema.ts` `createSafehouseTables`. `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-damage-healing.md`. Do not insert healing rows. Do not drop `healingSource`. Do not edit Functions columns. Do not edit Income columns.
steps:
1. Remove `healingSource` from `SafehousePage2` and from `emptyPage2`. Add `healing: { id: number, index: number, value: string }[]`. `emptyPage2` sets it to `[]`. Add `SAFEHOUSE_HEALING_SLOTS = 29`.
2. Remove `'safehouseHealingSource'` from `SafehouseFieldAttribute`. Add `'safehouseHealingRow'`. Remove `textareaCaps.safehouseHealingSource`. Do not add a healing key to `textareaCaps`. The cap is `SAFEHOUSE_FUNCTION_TEXT_MAX` (500).
3. In `createSafehouseTables` and in `safehouse.sql`, `CREATE TABLE IF NOT EXISTS safehousePage2Healing (id serial primary key, pageID integer not null, value varchar(500) not null default '', index integer not null)`. Leave the `healingSource` column. After the create, fail closed when `safehousepage2healing` is missing, the same way `safehousepage2income` already fails closed. Do not insert into it.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `safehouse.ts` finds `SAFEHOUSE_HEALING_SLOTS = 29` and `safehouseHealingRow`, and finds no `healingSource`. Grep of `textareaLimits.ts` finds no `safehouseHealingSource`. Grep of `ensureSchema.ts` and of `safehouse.sql` finds `safehousePage2Healing` and finds no `insert into safehousePage2Healing`.
depends on: none
open questions: none
deviations from design: none
result: `SafehousePage2.healing` is the 29 slots. `SAFEHOUSE_HEALING_SLOTS` is 29. The field attribute is `safehouseHealingRow`. `textareaCaps` has no healing key. `safehousePage2Healing` is created from `ensureSchema` and `safehouse.sql`, and neither file inserts a row. `healingSource` remains on the table. `tsc -p backend/common` exits 0.

### T-185: Draw the template’s Damage Healing page
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: The card is still two full-height notes. The template’s chart, the left input, and Income Sources are the page the designer named.
scope: `app/src/pages/safehouse/` (`PageTypeSafehouseDamage.tsx`, `PageTypeSafehouseDamage.css`, `safehouseHook.tsx`). Reuse the Functions row behavior, do not import `Functions.tsx`. Do not edit `DoubleColumn.css`, `NotesPanes`, `PageTypeSafehouse.tsx`, `V2View.tsx`, or `downloadCharacter.ts`. Owner: `safehouse-damage-healing.md`.
steps:
1. Paint the chart from the 35-row table in `safehouse-damage-healing.md`. Five columns, `grid-template-columns: 1.2fr 1fr 1fr 1fr 1fr`, body rows `17.38px`. Centered chrome title **Damage Healing**. No wordmark. Column 1 holds one textarea, left of that column’s printed hours, spanning the 35 body rows. The printed day labels stay readable. The textarea is not inside `.safehouse-damage-notes`. Cap and clamp use `textareaCaps.safehouseHealingSource`. Blank is read-only and does not POST. Otherwise blur POSTs `safehouseHealingSource` when `pageID > 0`, the viewer owns the safehouse, and Edit is off.
2. **Resources** fills columns 3–5 of body rows 26–35. Row 25’s right side stays empty. Heading **Resources**, textarea min and max `calc(8 * 17.38px)`, same zebra and washes as now. **NPCs** and **Income Sources** share the bottom. Headings on one row. NPCs textarea min and max `calc(15 * 17.38px)`. Remove `calc(57 * 17.38px)`.
3. Income cap `SAFEHOUSE_INCOME_CAP`. Heads **Source**, **Amount**, **Last Accounting**. Each cell `maxLength` 500. Insert while under the cap, then pads, matching `Functions.tsx`. Blur, insert, and empty-row delete call the income field attributes. While editing, the change stays local until Save. The full Save body includes `healingSource` and `income`.
4. Leave `downloadSafehouse.ts`’s painter on `.page-type-safehouse-damage .safehouse-damage-notes > .character-value`. Do not add the chart to that selector.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouseDamage.css` finds `calc(8 * 17.38px)` and `calc(15 * 17.38px)` and finds no `calc(57 * 17.38px)`. Grep of `PageTypeSafehouseDamage.tsx` finds `Healing Source`, `Income Sources`, `Last Accounting`, and `Damage Healing`. Grep of `downloadSafehouse.ts` still finds `safehouse-damage-notes` and finds no second selector for the chart. In the browser, `/s/blank` shows the chart’s first header `2 Weeks +`, the headings NPCs, Resources, and Income Sources, read-only inputs, and each `.page` border box is 816×1056.
depends on: T-183, T-184
open questions: none
deviations from design: Chart text and the income column heads are 11px so the header labels and hour text fit the 17.38px row. The notes stay 15px. The healing-source textarea is inset `3.4em` from the left of column 1 and narrowed so the printed day labels and hours stay readable. `DoubleColumn` is no longer used by this page.
result: `/s/blank` shows the chart header `2 Weeks +`, Resources in the chart’s lower right, and NPCs beside Income Sources. The healing source, both notes, and the income inputs are empty and read-only. Resources is 139.03px (8 bands) and NPCs is 260.69px (15 bands). Income shows 14 rows. Both `.page` boxes are 816×1056, and the damage card’s scroll height stays 1056. App tsc exits 0 with the local gitignored `frontend-config` present. The painter still selects `.safehouse-damage-notes` and does not select the chart.

### T-184: Read and write the healing input and Income Sources
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: Create, view, full Save, and play-time blur have to round-trip the left string and the income rows. Existing safehouses stay without a type-2 page.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/edit/editSafehouse.ts`; `backend/server/safehouse/edit/editSafehouseField.ts`. Owner: `safehouse-damage-healing.md`. Do not change the home list query. Do not backfill pages. Do not change Functions field attributes.
steps:
1. Create stays type 1 at index 0 and type 2 at index 1. The `safehousePage2` insert leaves `healingSource` at its default. Do not insert income. `removePartial` deletes `safehousePage2Income` before `safehousePage2`.
2. Assemble: `pageTypeID` 2 returns `{ type: 2, pageID, healingSource, npcs, resources, income }`. `income` is ordered by `index`. A missing `safehousePage2` row uses `''` for the three strings and `income: []`, not `type: 404`.
3. Full Save writes `healingSource` with the other two strings. Income rows follow the Functions row path: `id <= 0` inserts, `id > 0` updates `source`, `amount`, `lastAccounting`, and `index`, omitted ids delete. A string over 1350 among the three textareas, or over 500 among the income strings, responds `{ message: 'Text is too long' }` and does not write that page. Deleting a type-2 page deletes `safehousePage2Income`, then `safehousePage2`, then the `safehousePages` row. A list with no type 1 is still refused. A list with no type 2 is saved.
4. Field POST: `safehouseHealingSource` updates that column on a type-2 page of this safehouse. The three income cell attributes update that one column of one income id. `safehouseIncomeInsert` inserts one row and returns `{ success: true, id }`. `safehouseIncomeDelete` deletes one row of this page. Over cap returns `{ success: false, message: 'Text is too long' }` and does not write. A page that is not type 2 is refused. Function and footer attributes still require type 1.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `addSafehouse.ts` finds `safehousePage2Income` and finds no `insert into safehousePage2Income`. Grep of `viewSafehouse.ts` finds `healingSource` and `safehousePage2Income`. Grep of `editSafehouse.ts` finds `safehousePage2Income`. Grep of `editSafehouseField.ts` finds `safehouseHealingSource` and `safehouseIncomeInsert`. Grep of `listSafehouses.ts` finds no `safehousePage2Income`.
depends on: T-183
open questions: none
deviations from design: Full Save updates income by id and deletes omitted ids. It does not delete every income row and insert the list again. The server does not enforce the cap of 14; the card does, the same way Functions caps stay on the client.
result: Create leaves `healingSource` at its default and inserts no income. Partial delete removes `safehousePage2Income` before `safehousePage2`. View assembles the left string and income ordered by index. Save writes the strings and income rows, and refuses an over-cap string with `Text is too long`. Field POST writes the left string, one income cell, an insert, or a delete, and only on a type-2 page. Server tsc’s only errors are the pre-existing missing `server-config`. The list query does not name `safehousePage2Income`.

### T-183: Store the healing input and Income Sources
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: The chart’s left input and the 14 income rows need a column, a child table, and caps before view, save, or the card can name them.
scope: `backend/common/interfaces/safehouse/safehouse.ts` (`SafehousePage2`, `emptyPage2`, `SAFEHOUSE_INCOME_CAP`, `SafehouseFieldAttribute`). `backend/common/textareaLimits.ts` (`textareaCaps.safehouseHealingSource`). `backend/server/db/ensureSchema.ts` `createSafehouseTables`. `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-damage-healing.md`. Do not insert type-2 pages. Do not insert income rows. Do not edit Functions columns.
steps:
1. Add `healingSource: string` to `SafehousePage2`. `emptyPage2` sets it to `''` and sets `income` to `[]`. Add `income: { id: number, key?: string, source: string, amount: string, lastAccounting: string }[]` on that type. Add `SAFEHOUSE_INCOME_CAP = 14`.
2. Add `'safehouseHealingSource'`, `'safehouseIncomeSource'`, `'safehouseIncomeAmount'`, `'safehouseIncomeLastAccounting'`, `'safehouseIncomeInsert'`, and `'safehouseIncomeDelete'` to `SafehouseFieldAttribute`. Add `textareaCaps.safehouseHealingSource` as `TEXTAREA_DEFAULT_MAX`. Do not add the income keys to `textareaCaps`.
3. In `createSafehouseTables` and in `safehouse.sql`: `ALTER TABLE safehousePage2 ADD COLUMN IF NOT EXISTS healingSource text not null default ''`, and `CREATE TABLE IF NOT EXISTS safehousePage2Income (id serial primary key, pageID integer not null, source varchar(500) not null default '', amount varchar(500) not null default '', lastAccounting varchar(500) not null default '', index integer not null)`. After that, fail closed when `safehousepage2income` is missing or `healingsource` is missing, the same way `safehousepage2` already fails closed. Do not insert into either.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `safehouse.ts` finds `healingSource`, `SAFEHOUSE_INCOME_CAP = 14`, and `safehouseIncomeInsert`. Grep of `textareaLimits.ts` finds `safehouseHealingSource` and finds no `safehouseIncome`. Grep of `ensureSchema.ts` and of `safehouse.sql` finds `safehousePage2Income` and `healingSource`, and finds no `insert into safehousePage2Income`.
depends on: none
open questions: none
deviations from design: none
result: `SafehousePage2` carries `healingSource` and `income`. `SAFEHOUSE_INCOME_CAP` is 14. `safehouseHealingSource` is capped at 1350, and the income keys are not on `textareaCaps`. `healingSource` is added with `ADD COLUMN IF NOT EXISTS`, and `safehousePage2Income` is created from `ensureSchema` and `safehouse.sql`. Neither file inserts a row. `tsc -p backend/common` exits 0.

### T-182: Paint Damage Healing bands in the safehouse PDF
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: html2pdf drops the CSS gradient. The character downloader already paints Abilities bands as a bitmap. This sheet has its own downloader.
scope: `app/src/pages/safehouse/downloadSafehouse.ts` only. Owner: `safehouse-damage-healing.md`. Do not edit `downloadCharacter.ts`. Do not add the safehouse class to the character paint list.
steps:
1. In the safehouse worker clone, paint each `.page-type-safehouse-damage` notes textarea. Bands are 17.38px `#fff` then 17.38px `#f3f3f3`, shifted by the live `scrollTop`. Set the image with `!important` and `background-attachment: scroll`. Leave Functions pages unpainted by this step. Leave the on-screen sheet on its CSS gradient.
2. The capture set stays `.safehouse-shell .page`, so the new card is already a letter page. Do not add a second query.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `downloadSafehouse.ts` finds `page-type-safehouse-damage`. Grep of `downloadCharacter.ts` finds no `page-type-safehouse-damage`. Grep of `downloadCharacter.ts` still finds `page-type-two-notes`.
depends on: T-181
open questions: none
deviations from design: none
result: The safehouse worker paints `.page-type-safehouse-damage .safehouse-damage-notes > .character-value` after the textarea is copied to a block. `downloadCharacter.ts` still paints `.page-type-two-notes` and does not name the safehouse class. App tsc’s only errors are the pre-existing missing `frontend-config`.

### T-181: Draw Damage Healing and rename the gutter adds
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: The card, the blank, and the two gutter labels are the page the designer named. Both strings edit at play time.
scope: `app/src/pages/safehouse/` (`SafehouseView.tsx`, `safehouseHook.tsx`, a page-local Damage Healing card and its CSS). `app/src/pages/v2/pageTypes/components/doubleColumn/DoubleColumn.tsx` is reused, not edited. Do not edit `DoubleColumn.css`, `NotesPanes`, `PageTypeSafehouse.tsx`, or `V2View.tsx`. Owner: `safehouse-damage-healing.md`.
steps:
1. Render `type: 2` as `.page.card.page-type-safehouse-damage`. Do not add `page-type-safehouse`. No wordmark, no Functions header, no Functions footer. Inside `DoubleColumn`: **NPCs** then **Resources**. Each pane is an `h1` and one `textarea.character-value`. Gap 15px on `.page-type-safehouse-damage .double-column` only.
2. Both textareas use `min-height` and `max-height` of `calc(57 * 17.38px)`, `overflow: hidden`, `white-space: pre-wrap`, the Abilities zebra (`#fff` / `#f3f3f3`, first band white, `background-attachment: local`). Text 15px, line-height 1.2. `maxLength` and the shared clamp use `textareaCaps.safehouseNpcs` and `textareaCaps.safehouseResources`. `holdTextareaScroll`. Washes match Contacts: plain view rest is zebra; plain view hover stacks `rgba(145, 181, 194, 0.35)`; `.view-edit` and `.view-quick-edit` rest `rgba(173, 216, 230, 0.35)` and hover `rgba(145, 181, 194, 0.35)`, each over the zebra. Beat the solid `index.css` textarea fills.
3. The textarea is mounted in view and in edit. Blank uses `blankInk` and `readOnly`, and blur does not POST. Otherwise blur POSTs `safehouseNpcs` or `safehouseResources` with the trimmed string when `pageID > 0`, the viewer owns the safehouse, and Edit is off. While editing, the change stays local until Save. The full Save body includes `type`, `pageID`, `npcs`, and `resources`.
4. `blankSafehouse` pages are `emptyPage1(0)` then `emptyPage2(-1)`. `addPageAfter` stays type 1 and the button text is `Functions`. Add `addDamageHealingAfter` that splices `emptyPage2` with the next temp id `<= 0`. The disclosed gutter is **+ Functions**, then **+ Damage Healing**, then `fa-rotate-left`. No tooltip on either add. At the cap, both adds use the existing toast and counter. `removePageAt` removes a type 2 at any index, and still refuses the first type 1. The idle and armed delete already used for other type-1 sheets also mount for type 2. The first type 1 stays the disabled trash with `You can never remove this page.` `00-START-HERE.yaml` already lists `app/src/pages/safehouse/` on the safehouse view, blank, edit, and add keys. Do not add a key whose text is only `safehouse page` or `page type 2`.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `SafehouseView.tsx` finds `Functions` and `Damage Healing`, and finds no `> Safehouse`. Grep of `V2View.tsx` finds no `Damage Healing` and no `> Functions`. Grep of the damage-healing CSS finds `calc(57 * 17.38px)` and finds no `calc(19 * 17.38px)`. Grep of `safehouseHook.tsx` finds `emptyPage2(-1)`. Grep of `removePageAt` in that file finds `type === 2`. In the browser, `/s/blank` shows the Functions card and then a card whose headings are NPCs and Resources, the textareas are empty and read-only, and each `.page` border box is 816×1056.
depends on: T-179, T-180
open questions: none
deviations from design: Column widths are `calc(50% - 7.5px)`, the same split page type 2 uses so a 15px gap fits the card. The TODO named the gap and not the widths.
result: `/s/blank` shows Functions, then NPCs and Resources. Both textareas are empty, read-only, and 990.66px tall. Both `.page` boxes are 816×1056, and the damage card’s scroll height stays 1056. App tsc’s only errors are the pre-existing missing `frontend-config`. `V2View.tsx` has neither label.

### T-180: Read and write Damage Healing on the server
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: Create, view, full Save, and play-time blur have to round-trip the two strings. Existing safehouses stay without the page.
scope: `backend/server/safehouse/add/addSafehouse.ts`; `backend/server/safehouse/view/viewSafehouse.ts`; `backend/server/safehouse/edit/editSafehouse.ts`; `backend/server/safehouse/edit/editSafehouseField.ts`. Owner: `safehouse-damage-healing.md`. Do not change the home list query. Do not backfill. Do not change Functions field attributes.
steps:
1. Create, after the type-1 page and its `safehousePage1` row: insert `safehousePages` (`index` 1, `pageTypeID` 2) and one `safehousePage2` row for that id. On any failure, the existing partial delete also deletes `safehousePage2` for that safehouse before it deletes `safehousePages`. The response stays the safehouse id.
2. Assemble: `pageTypeID` 2 returns `{ type: 2, pageID, npcs, resources }`. A missing `safehousePage2` row uses `''` and `''`, not `type: 404`. Any other `pageTypeID` stays `{ type: 404, pageID }`. Catalog name stays the first type 1.
3. Full Save accepts `type: 2`. `pageID <= 0` inserts a `safehousePages` row with `pageTypeID` 2 and a `safehousePage2` row. `pageID > 0` updates that page’s index and the two strings, and only when the row is `pageTypeID` 2 for this safehouse. Trim is not used: if `textareaCharCount` of either string is over 1350, respond `{ message: 'Text is too long' }` and do not write that page. Omitted persisted type-2 ids delete `safehousePage2` then that `safehousePages` row. A posted list with no type 1 is still `{ message: "Pages weren't able to be removed" }`. A list with no type 2 is saved. Type 404 still takes the existing keep path. A short stored type-2 count uses the existing `{ message: 'Could not save all sheets' }`.
4. Field POST: `safehouseNpcs` and `safehouseResources` take a string value. Over 1350 code points returns `{ success: false, message: 'Text is too long' }` and does not write. A legal string updates that one column. The page must be `pageTypeID` 2 on this safehouse; otherwise refuse. `safehouseWealth`, `safehouseSpaceLimit`, `safehouseWear`, and the function attributes still require `pageTypeID` 1.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `addSafehouse.ts` finds `pageTypeID` 2 and `safehousePage2`. Grep of `viewSafehouse.ts` finds `type: 2`. Grep of `editSafehouse.ts` finds `safehousePage2`. Grep of `editSafehouseField.ts` finds `safehouseNpcs` and `safehouseResources`. Grep of `listSafehouses.ts` finds no `safehousePage2`.
depends on: T-179
open questions: none
deviations from design: none
result: Create inserts page type 2 at index 1 and deletes `safehousePage2` on a partial failure. View assembles the two strings. Save inserts, updates, and deletes type 2. Field POST writes one column and refuses an over-cap string with `Text is too long`. Server tsc’s only errors are the pre-existing missing `server-config`. The list query does not name `safehousePage2`.

### T-179: Add the Damage Healing store
status: done
source: rewrite-ledger/safehouse-damage-healing.md, 2026-11-02
why: The page needs a type, two strings, and a table before view, save, or the card can name them.
scope: `backend/common/interfaces/safehouse/safehouse.ts` (`SafehousePage2`, `emptyPage2`, `SafehousePage`, `SafehouseFieldAttribute`). `backend/common/textareaLimits.ts` (`textareaCaps.safehouseNpcs`, `textareaCaps.safehouseResources`). `backend/server/db/ensureSchema.ts` `createSafehouseTables`. `backend/server/safehouse/safehouse.sql`. Owner: `safehouse-damage-healing.md`. Do not insert rows for existing safehouses. Do not edit Functions columns. Do not add a character foreign key.
steps:
1. Add `SafehousePage2`: `{ type: 2, pageID, key?, npcs, resources }`, both strings. `emptyPage2(pageID, key?)` returns those strings as `''`. Widen `SafehousePage` with that type. Leave `SafehousePage1` and `SafehouseMissingPage` as they are.
2. Add `'safehouseNpcs'` and `'safehouseResources'` to `SafehouseFieldAttribute`. Add both keys to `textareaCaps`, each `TEXTAREA_DEFAULT_MAX`.
3. In `createSafehouseTables` and in `safehouse.sql`, `CREATE TABLE IF NOT EXISTS safehousePage2 (pageID integer primary key, npcs text not null default '', resources text not null default '')`. After the create, fail closed when `safehousepage2` is missing, the same way `safehousepage1functions` already fails closed. Do not insert into it.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `safehouse.ts` finds `type: 2` on `SafehousePage2` and finds `safehouseNpcs` and `safehouseResources`. Grep of `textareaLimits.ts` finds both cap keys. Grep of `ensureSchema.ts` and of `safehouse.sql` finds `safehousePage2` and finds no `insert into safehousePage2`.
depends on: none
open questions: none
deviations from design: none
result: `SafehousePage2`, `emptyPage2`, and the two field attributes are in `safehouse.ts`. Both textarea caps are 1350. `safehousePage2` is created from `ensureSchema` and `safehouse.sql`, and neither file inserts a row. `tsc -p backend/common` exits 0.

### T-178: Give Living Space an eleventh row
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Living Space paints 10 data rows. One more row is a data slot, and the in-flow footer moves down by that row.
scope: `SAFEHOUSE_SECTION_CAPS` in `backend/common/interfaces/safehouse/safehouse.ts`. Owner: `safehouse.md`. Do not edit `Functions.tsx`, `safehouseHook.tsx`, `editSafehouseField.ts`, or `safehouse.sql`. Do not trim stored rows. Do not add a server cap. Do not change the other three caps, `SAFEHOUSE_SHEET_MAX`, the row pitch, or the footer.
steps:
1. Set `living` to 11. Leave `workspace` 11, `recreational` 11, and `defenses` 15. Leave `SAFEHOUSE_SHEET_MAX` at 15.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `living: 11` and finds no `living: 10`. Grep finds `workspace: 11`, `recreational: 11`, `defenses: 15`, and `SAFEHOUSE_SHEET_MAX = 15`. Grep of `editSafehouseField.ts` for `SAFEHOUSE_SECTION_CAPS` is 0.
depends on: none
open questions: none
deviations from design: none
result: Living Space paints 11 rows. Workspace 11, Recreational Space 11, and Defenses 15 are unchanged. `SAFEHOUSE_SHEET_MAX` stays 15. `tsc -p backend/common` exits 0. The field insert does not read the cap.

### T-177: Give Recreational Space an eleventh row
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Recreational Space paints 10 data rows. One more row is a data slot, and the in-flow footer moves down by that row.
scope: `SAFEHOUSE_SECTION_CAPS` in `backend/common/interfaces/safehouse/safehouse.ts`. Owner: `safehouse.md`. Do not edit `Functions.tsx`, `safehouseHook.tsx`, `editSafehouseField.ts`, or `safehouse.sql`. Do not trim stored rows. Do not add a server cap. Do not change the other three caps, `SAFEHOUSE_SHEET_MAX`, the row pitch, or the footer.
steps:
1. Set `recreational` to 11. Leave `living` 10, `workspace` 11, and `defenses` 15. Leave `SAFEHOUSE_SHEET_MAX` at 15.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `recreational: 11` and finds no `recreational: 10`. Grep finds `living: 10`, `workspace: 11`, `defenses: 15`, and `SAFEHOUSE_SHEET_MAX = 15`. Grep of `editSafehouseField.ts` for `SAFEHOUSE_SECTION_CAPS` is 0.
depends on: none
open questions: none
deviations from design: none
result: Recreational Space paints 11 rows. Living Space 10, Workspace 11, and Defenses 15 are unchanged. `SAFEHOUSE_SHEET_MAX` stays 15. `tsc -p backend/common` exits 0. The field insert does not read the cap.

### T-176: Move the safehouse rank sum, space sum, and Total Ranks
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: The rank sum sits in the Rank top cell. The words **Total Ranks** sit in the gray Rank+Ruin bottom cell in oldClaude. The space sum sits in the Space bottom cell. The rank sum belongs in the Rank cell directly below. The words belong under the ruin count and the space sum, in HamletOrNot, on the sheet background. Those two sums are Kalam on gray.
scope: `app/src/pages/safehouse/PageTypeSafehouse.tsx` and `PageTypeSafehouse.css`, the Rank, Ruin, and Space footer cells. Owner: `safehouse.md`. Do not edit `backend/common/interfaces/safehouse/safehouse.ts`, `editSafehouseField.ts`, `Functions.tsx`, or the Upkeep label string. Do not change the helpers, the caps, the header, or the sidebar. Do not give the ruin count a gray fill. Do not wrap the words in `p.character-value`.
steps:
1. Leave `.safehouse-footer-rank` empty at column 2, row 1. Move the rank-sum `p.character-value` into `.safehouse-footer-total`. Place that cell at column 2, row 2, with `background: #f3f3f3` and its `border-top`. The `p` stays Kalam through the existing footer `p.character-value` rule and `blankInk`.
2. Move the space-sum `p.character-value` into `.safehouse-footer-space`. Leave that cell at column 4, row 1, with `background: #f3f3f3`.
3. Leave the words **Total Ranks** as text in `.safehouse-footer-rank-ruin`. Place that cell at `grid-column: 3 / span 2`, `grid-row: 2`. Remove its gray background. Set `font-family: 'HamletOrNot'`, `font-size: 10px`, and `line-height: 19px`. Keep `overflow: hidden`, `white-space: nowrap`, `padding-left: 2px`, and `border-top: 1px solid #bdbdbd`.
4. Keep the shared `border-left` on these cells. The empty Rank top and the rank-sum cell carry the name|Rank rule. The label’s left edge is the Rank|Ruin rule on both rows. The Space top cell’s left edge is the Ruin|Space rule, and that rule stops on the bottom row because the label spans Ruin and Space. The words stay inside the cell.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouse.tsx` finds `Total Ranks` inside `safehouse-footer-rank-ruin`, finds `blankInk(isBlank, totalRanks)` inside `safehouse-footer-total`, finds `blankInk(isBlank, totalSpace)` inside `safehouse-footer-space`, and finds no `totalRanks` in `.safehouse-footer-rank`. Grep of `PageTypeSafehouse.css` finds `HamletOrNot` on `.safehouse-footer-rank-ruin`, finds no `oldClaude` and no `#f3f3f3` on that rule, finds `#f3f3f3` on `.safehouse-footer-total`, and finds `grid-column: 3 / span 2` on `.safehouse-footer-rank-ruin`. The Upkeep `em` text is still `(1/10th total Ranks + # in Ruin) gc`. Grep of `safehouse.ts` finds `safehouseUpkeep` still dividing by 10.
depends on: none
open questions: none
deviations from design: none
result: On `/s/blank` the rank-sum cell is the 51px gray cell directly under the empty Rank top, and its `p` is Kalam. The space-sum `p` is in the gray Space top cell. **Total Ranks** is HamletOrNot at 10px, with no gray fill, and its box starts on the Ruin track and ends on the Space track, 1px before the slash. App tsc exits 0. `safehouseUpkeep` still divides by 10. The Upkeep subtitle is unchanged.

### T-175: Give Defenses a fifteenth row
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Defenses paints 14 data rows. One more row is a data slot, and the in-flow footer moves down by that row.
scope: `SAFEHOUSE_SECTION_CAPS` in `backend/common/interfaces/safehouse/safehouse.ts`. Owner: `safehouse.md`. Do not edit `Functions.tsx`, `safehouseHook.tsx`, `editSafehouseField.ts`, or `safehouse.sql`. Do not trim stored rows. Do not add a server cap. Do not change the other three caps, the row pitch, or the footer.
steps:
1. Set `defenses` to 15. Leave `living` 10, `workspace` 11, and `recreational` 10.
done when: `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `defenses: 15` and finds no `defenses: 14`. Grep of `editSafehouseField.ts` for `SAFEHOUSE_SECTION_CAPS` is 0.
depends on: none
open questions: none
deviations from design: none
result: Defenses paints 15 rows. Living Space 10, Workspace 11, and Recreational Space 10 are unchanged. `tsc -p backend/common` exits 0. The field insert does not read the cap.

### T-174: Split the safehouse footer totals
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Total Ranks counts checked Ruin boxes, and that count feeds Upkeep. The words **Total Ranks** sit in the bottom of the Space column. The cell under the ruin count is empty, and the Space column has no total.
scope: `safehouseTotalRanks` and `safehouseUpkeep` in `backend/common/interfaces/safehouse/safehouse.ts`. Add `safehouseRuinCount` and `safehouseTotalSpace` beside them. `app/src/pages/safehouse/PageTypeSafehouse.tsx` and `app/src/pages/safehouse/PageTypeSafehouse.css`, the Rank, Ruin, and Space footer cells. Owner: `safehouse.md`. Do not edit `editSafehouseField.ts`, `safehouse.sql`, or `Functions.tsx`. Do not store a sum. Do not add a field attribute. Do not sum a row only when `r` is true. Do not add a per-section total.
steps:
1. Change `safehouseTotalRanks` to the sum of numeric `rank` across `living`, `workspace`, `recreational`, and `defenses`. An empty rank adds 0. Add `safehouseRuinCount` as the count of rows whose `r` is true. Add `safehouseTotalSpace` as the sum of numeric `space`, with an empty space adding 0. Leave `safehouseUpkeep` as it is. Pass the rank sum into it.
2. Rank top (`.safehouse-footer-rank`): `p.character-value` of the rank sum. Ruin top (`.safehouse-footer-ruin`): `p.character-value` of the ruin count. Rank and Ruin bottom (`.safehouse-footer-rank-ruin`): the words **Total Ranks**, about 10px, oldClaude. Leave that cell one gray cell and leave the Rank|Ruin rule stopped at the split. Do not let the words spill into the slash.
3. Leave the Space top (`.safehouse-footer-space`) empty and `#f3f3f3`. Space bottom (`.safehouse-footer-total`): `p.character-value` of the space sum. Remove `overflow: visible` from that cell. Pass all three numerals through `blankInk`. Do not highlight them for quick edit.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. `npx tsc --noEmit -p backend/common` exits 0. Grep of `safehouse.ts` finds `row.rank` inside `safehouseTotalRanks` and finds no `row.r` there. Grep finds `safehouseRuinCount` using `row.r`, and `safehouseTotalSpace` using `row.space`. Grep of `PageTypeSafehouse.tsx` finds `safehouseUpkeep` called with the rank sum, and finds `Total Ranks` inside `safehouse-footer-rank-ruin`. Grep of `PageTypeSafehouse.css` finds no `overflow: visible` on `.safehouse-footer-total`. Grep of `editSafehouseField.ts` finds no `safehouseTotalSpace` and no `safehouseRuinCount`.
depends on: none
open questions: none
deviations from design: The label cell uses `overflow: hidden` so the words stay inside the merged Rank and Ruin cell.
result: Ranks 4, empty, and 9 sum to 14. Two checked rows count as 2. Spaces 3 and 1 sum to 4. Upkeep of 14 is `1.4`. On `/s/blank` the words **Total Ranks** occupy the 77px cell under Rank and Ruin and end before the slash. The Space bottom is an empty `p`. App tsc and `tsc -p backend/common` exit 0.

### T-173: Drop the black fill on a checked Ruin box
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: A checked Ruin box paints `background: black` at rest and again in edit and quick-edit. The green check is the checked mark. Those washes should show when the box is checked.
scope: `app/src/pages/safehouse/Functions.css`, the two `.safehouse-flag-box.checked` background rules. Owner: `safehouse.md`. Do not edit `Functions.tsx`, `Gear.css`, `index.css`, or the blank rules. Do not change the box size, the check size, or the check color. Do not add a fill.
steps:
1. Delete the rule `.safehouse-flag-box.checked, .safehouse-flag-box.checked:hover` that sets `background: black`.
2. Delete the `.v2 .view-edit` and `.v2 .view-quick-edit` rule that sets `.safehouse-flag-box.checked` to `background: black !important`.
3. Leave the hover `rgba(173, 216, 230)`, the edit and quick-edit wash of that same color, the hover `rgb(145, 181, 194)`, and the blank transparent rule.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `Functions.css` for `background: black` is 0. Grep of `Gear.css` still finds `background: black !important` on `.page3-flag-box.checked`. Grep of `index.css` still finds `.fa-check` with `color: green`.
depends on: none
open questions: none
deviations from design: none
result: Both black checked rules are gone. A checked box with the blank class removed computes to a transparent background. Gear’s edit flag is still `background: black !important`. `.fa-check` stays green. App tsc exits 0.

### T-172: Put the safehouse sidebar beside the card
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Edit, Download, and Show Quick Edit Locations sit in a row under the card. The character sheet places that same sidebar in a sticky column, and those rules match only `.version-two-shell`.
scope: `app/src/pages/v2/components/sidebar/Sidebar.css`, the three `.version-two-shell` rules. Owner: `safehouse.md`. Do not edit `Sidebar.tsx`, `SafehouseView.tsx`, `V2View.tsx`, `downloadSafehouse.ts`, or `downloadCharacter.ts`. Do not add `version-two-shell` to the safehouse DOM. Do not add `align-self`. Do not change the declarations. Do not move `.page-gutter`.
steps:
1. Add `.safehouse-shell` as a second selector on `.version-two-shell` (`display: flex`).
2. Add `.safehouse-shell .sidebar-shell` as a second selector on the sticky column. Leave `top: 15px`, `height: 150px`, `width: 100%`, `margin-left: 15px`, and `flex-direction: column`.
3. Add `.safehouse-shell .sidebar-shell button` as a second selector on the button rule. Leave `text-align: left`, `margin-bottom: 15px`, and the shadow.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `Sidebar.css` finds `.safehouse-shell` on the flex rule, `.safehouse-shell .sidebar-shell` on the sticky rule, and `.safehouse-shell .sidebar-shell button` on the button rule. Grep of `SafehouseView.tsx` and `downloadSafehouse.ts` for `version-two-shell` is 0.
depends on: none
open questions: none
deviations from design: none
result: `.safehouse-shell` is on all three sidebar rules. On `/s/blank` the shell is flex, Download is a sticky column beside the card, and the character blank sidebar is unchanged. App tsc exits 0. Grep of `SafehouseView.tsx` and `downloadSafehouse.ts` for `version-two-shell` is 0.

### T-171: Put safehouse header values on the title line
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Each header value is a block under its title. On the template the value shares the title’s line, and the underline runs from the end of the title to the end of that field.
scope: `app/src/pages/safehouse/PageTypeSafehouse.css`, `.safehouse-header label`, `.safehouse-header .character-value`, and `.safehouse-header em`. Owner: `safehouse.md`. Do not edit `PageTypeSafehouse.tsx`, `safehouseHook.tsx`, `View.css`, or the footer rules. Do not change the wordmark, the save path, or blank ink.
steps:
1. Set `.safehouse-header label` to `display: grid`, `grid-template-columns: max-content minmax(0, 1fr)`, `align-items: end`, and `column-gap: 8px`. Leave `margin-bottom: 6px`.
2. Leave `.safehouse-header .character-value` at `width: 100%`, `min-height: 17.38px`, `margin: 0`, and `border-bottom: 1px solid black`. It occupies the second cell in both view and edit.
3. Set `.safehouse-header em` to `grid-column: 1 / -1`. Leave it italic, 12px, and left-aligned. Leave `.safehouse-header-line` as the flex row of Location and C Rank Limit. Leave the wordmark at 240px on the right.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `PageTypeSafehouse.css` finds `grid-template-columns: max-content minmax(0, 1fr)` and `column-gap: 8px` on `.safehouse-header label`, and finds `grid-column: 1 / -1` on `.safehouse-header em`. Grep of `PageTypeSafehouse.tsx` finds `<strong>Safehouse Name</strong>`, `<strong>Location</strong>`, and `<strong>C Rank Limit</strong>` still each inside their own `label`.
depends on: none
open questions: none
deviations from design: Added `align-content: start` on `.safehouse-header label`. Without it the Location label stretched to the C Rank label and `align-items: end` put Location on the hint line.
result: On `/s/blank` the three titles and their underlines share a bottom edge, the gap is 8px, and `x2 C of location` starts at that edge. The three `strong` labels are still each inside their own `label`. App tsc exits 0.

### T-170: Raise the safehouse footer by one Defenses row
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: Defenses paints 15 data rows, so the footer sits one 17.38px row too low. Wealth and Wear are oldClaude. The band has no top edge.
scope: `SAFEHOUSE_SECTION_CAPS` in `backend/common/interfaces/safehouse/safehouse.ts`. `app/src/pages/safehouse/PageTypeSafehouse.css`, the Wealth and Wear labels and `.safehouse-footer`. Owner: `safehouse.md`. Do not edit `Functions.tsx`, `safehouseHook.tsx`, `editSafehouseField.ts`, or `safehouse.sql`. Do not trim stored rows. Do not add a server cap. Do not change the other three caps, the row pitch, or the column tracks.
steps:
1. Set `defenses` to 14. Leave `living` 10, `workspace` 11, and `recreational` 10.
2. Set `font-family: 'HamletOrNot'` on `.safehouse-footer-wealth` and `.safehouse-footer-wear-label`. Leave the sizes at 21px and 23px. Leave letter-spacing. Leave the other footer labels oldClaude.
3. Add `border-top: 1px solid #323232` on `.safehouse-footer`. Leave the two row tracks at 19px. Leave the `#bdbdbd` column rules.
done when: `npx tsc --noEmit -p backend/common` exits 0. `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `safehouse.ts` finds `defenses: 14` and finds no `defenses: 15`. Grep of `PageTypeSafehouse.css` finds `HamletOrNot` on the Wealth rule and the Wear label rule, and finds `border-top: 1px solid #323232` on `.safehouse-footer`. Grep of `editSafehouseField.ts` for `SAFEHOUSE_SECTION_CAPS` is 0.
depends on: T-168
open questions: none
deviations from design: none
result: Defenses paints 14 rows. Living Space 10, Workspace 11, and Recreational Space 10 are unchanged. Wealth is HamletOrNot at 21px and Wear is HamletOrNot at 23px. Space Limit stays oldClaude. The footer top border computes to `1px solid rgb(50, 50, 50)` and the row tracks stay `19px 19px`. `tsc -p backend/common` and app tsc exit 0.

### T-169: Bind function-insert section twice
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: `safehouseFunctionInsert` uses `$2` as the `section` value and as `section = $2`. Postgres deduces `text` and `varchar` for that one parameter and returns `42P08`. `query()` swallows it, so the handler answers `Invalid field`.
scope: `backend/server/safehouse/edit/editSafehouseField.ts`, the `safehouseFunctionInsert` statement only. Owner: `safehouse.md`. Do not edit `editSafehouse.ts`, the cell updates, the client, `database.ts`, or `safehouse.sql`. Do not add a cast.
steps:
1. Keep the insert columns and the `coalesce(max(index), -1) + 1` subquery. Compare `section` to `$8` only. Leave `$1` shared.
2. Pass `row.section` as both `$2` and `$8`. Leave the other six values in their current order.
3. Leave the `Invalid field` refusal when the returned id is not greater than 0.
done when: Grep of `editSafehouseField.ts` finds `section = $8` and finds no `section = $2`. Grep of that insert’s parameter array finds `row.section` twice. Grep of `::varchar` and `::text` under `backend/server/safehouse/` is 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`.
depends on: T-165
open questions: none
deviations from design: none
result: The insert compares `section` to `$8` and passes `row.section` as `$2` and `$8`. No cast was added. `tsc -p backend/server` exits 0.

### T-168: Match the safehouse footer to the template
status: done
source: rewrite-ledger/safehouse.md, revised 2026-11-02
why: The shipped footer is one label row, and Total Ranks sums the Rank column. The template is a two-row band on the function rules. The Ruin-column cell counts checked Ruin boxes. The Upkeep numeral is the gray cell directly left of the word Upkeep.
scope: `app/src/pages/safehouse/Functions.css`, `app/src/pages/safehouse/PageTypeSafehouse.css`, `app/src/pages/safehouse/PageTypeSafehouse.tsx`, `backend/common/interfaces/safehouse/safehouse.ts`. Owner: `safehouse.md`. Do not edit `Functions.tsx`, the header labels, `editSafehouseField.ts`, `safehouse.sql`, `downloadSafehouse.ts`, `downloadCharacter.ts`, `V2View.tsx`, or `pageType3/`. Do not add a field attribute, a column, or an L1 key.
steps:
1. Set one track list, `--safehouse-columns: 19% 51px 26px 51px minmax(0, 1fr)`, on `.page-type-safehouse`. Use it for `.safehouse-section-headers`, `.safehouse-function-row`, and the footer’s outer grid. Leave the 16px card padding. Function rows stay 17.38px. The footer is two rows of 19px. Rules stay `1px solid #bdbdbd` and continue through the footer on those tracks.
2. Replace the flex footer with the band in `safehouse.md`. Name track, both rows: **Wealth** at about 21px oldClaude on the left half, the wealth input on the right half. Rank top empty. Ruin top is `p.character-value` from `safehouseTotalRanks`. Rank and Ruin bottom are one empty `#f3f3f3` cell, and the Rank|Ruin rule stops at the split. Space top is empty `#f3f3f3`. Space bottom is chrome **Total Ranks** at about 10px, overflow visible across the cell under the slash. Notes, from the left: 26px `/` at about 10px on the top row; a 78px `#f3f3f3` column with the Space Limit input on top and the Upkeep `p.character-value` on the bottom; **Space Limit** at about 10px on the left of the remaining text and **Wear** at about 23px on the right, with **Upkeep** and italic `1/10th total Ranks in gc` on the bottom line; a 52px `#f3f3f3` wear input spanning both rows; `/` and **10** at about 23px spanning both rows. Values stay Kalam.
3. Change `safehouseTotalRanks` to the count of rows whose `r` is true across `living`, `workspace`, `recreational`, and `defenses`. Do not add `rank`. Leave `safehouseUpkeep` dividing that count by 10. Pass both through `blankInk`. Wealth, Space Limit, and Wear stay the play-time inputs they are. Do not POST the count or Upkeep. Do not highlight either computed cell for quick edit.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. `npx tsc --noEmit -p backend/common` exits 0. Grep of `Functions.css` finds `var(--safehouse-columns)` and finds no `38px 19px 38px`. Grep of `safehouse.ts` finds `row.r` inside `safehouseTotalRanks` and finds no `row.rank` there. Grep of `PageTypeSafehouse.tsx` finds `1/10th total Ranks in gc` and finds `Upkeep`. Grep of `editSafehouseField.ts` finds no `safehouseTotal` and no `safehouseUpkeep`. Grep of `Functions.tsx` finds `fa-house-crack` and finds no `>R?<`.
depends on: T-159
open questions: none
deviations from design: The Ruin header icon and the header `strong` labels are already on this branch. This TODO does not redo them.
result: The footer is the two-row band on `--safehouse-columns`. Header cells and footer cells share x positions (delta 0). `safehouseTotalRanks` counts `row.r`. Two checked rows and one ranked unchecked row count as 2, and upkeep of that count is `0.2`. On `/s/blank` the two computed cells are empty `p` nodes, and quick-edit washes the three inputs only. App tsc and `tsc -p backend/common` exit 0.

### T-159: Safehouse tables and page-type-1 contract
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01
why: Assemble, save, and the editor need one page shape. The tables must exist before create.
scope: new `backend/common/interfaces/safehouse/` (page shape, section keys, caps 10 / 11 / 10 / 15, `SAFEHOUSE_SHEET_MAX` 15, `SAFEHOUSE_SHEET_CAP_MESSAGE`). New `backend/server/safehouse/safehouse.sql`. Unindexed `backend/server/db/ensureSchema.ts`. Owner: `safehouse.md`. Do not edit `pageTypes.ts`, `v2CharacterPages`, or `sheetPageCap.ts`. Do not add a character foreign key. Do not add `features/`.
steps:
1. Export the page-1 shape and the four section caps from `backend/common/interfaces/safehouse/`. `name` and `notes` are strings. `rank`, `space`, header `cRankLimit`, and footer `wealth` / `spaceLimit` / `wear` are `number | ''`. `r` is boolean. Caps: living 10, workspace 11, recreational 10, defenses 15.
2. `CREATE TABLE IF NOT EXISTS` for `safehouses`, `safehousePages`, `safehousePage1`, and `safehousePage1Functions` as `safehouse.md` lists them. Snapshot that DDL in `backend/server/safehouse/safehouse.sql`.
3. Call the new statements from `ensureSchema` after the existing patches. Re-running them is safe. Do not insert rows for existing users.
done when: `npx tsc --noEmit -p backend/common` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `safehouse.sql` finds `safehousePage1Functions` and finds no `characterID`. Grep of `ensureSchema.ts` finds `safehousePages`.
depends on: none
open questions: none
deviations from design: none
result: Tables and the page-1 contract are in `backend/common/interfaces/safehouse/safehouse.ts` and `backend/server/safehouse/safehouse.sql`, applied from `ensureSchema`. `npx tsc --noEmit -p backend/common` and `backend/server` exit 0. `safehouse.sql` names `safehousePage1Functions` and has no `characterID`.

### T-160: Create a safehouse
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01
why: Create is a character ability. A new safehouse is one page type 1, not four character pages.
scope: new `backend/server/safehouse/add/`. Unindexed `backend/server/vault.ts` (`app.use('/api/s', …)`). Owner: `safehouse.md`. Do not edit `addV2CharacterController.ts`. Do not enforce the Patreon formula. Do not insert a character page.
steps:
1. `POST /api/s`. No session user: the logged-out refusal shape character create uses, with the word Safehouse. With a user: insert `safehouses` (`userID`), then `safehousePages` (`index` 0, `pageTypeID` 1), then `safehousePage1` (`name` `'New Safehouse'`, empty location, null numbers). Fail closed when an insert returns no numeric `id > 0`.
2. Respond with that safehouse id on success.
3. Mount the router at `/api/s` in `vault.ts`. Do not mount it under `/v2` or `/home`.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of `vault.ts` finds `app.use('/api/s'`. Grep of `addV2CharacterController.ts` finds no `safehouse`.
depends on: T-159
open questions: none
deviations from design: An insert that returns no id responds `{ color: 'red', message: 'Could not add a Safehouse' }` and deletes the partial row. The design said fail closed and did not name that sentence.
result: `POST /api/s` inserts one safehouse and one page type 1 and returns the numeric id. Logged-out refusal uses Safehouse. `vault.ts` mounts `app.use('/api/s'`. `addV2CharacterController.ts` has no safehouse.

### T-161: Assemble a safehouse
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01
why: `/s/:safehouseID` and the catalog hover need one payload.
scope: new `backend/server/safehouse/view/`. The `/api/s` router from T-160. Owner: `safehouse.md`. Do not call `assembleV2Character`. Do not read `v2CharacterPages`.
steps:
1. `GET /api/s/:safehouseID`. Non-numeric id, including `blank`: `{ message: 'Bad ID' }`. No page rows: `{ message: 'No Pages' }`.
2. Order pages by `index`. `pageTypeID` 1 assembles header, footer numbers (`null` → `''`), and four function lists ordered by `index`. `r` is boolean. A missing page-1 row yields the create defaults. Any other `pageTypeID` assembles `{ type: 404 }`.
3. Include `ownsThisSafehouse` from `safehouses.userID` and `request.user?.id`. Include the catalog name from the first page type 1.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep of the view module finds `Bad ID` and `pageTypeID`. Grep of `assembleV2Character.ts` finds no `safehouse`.
depends on: T-159, T-160
open questions: none
deviations from design: none
result: `GET /api/s/:safehouseID` returns Bad ID, No Pages, page type 1, or `{ type: 404 }`. `ownsThisSafehouse` compares the session user with `safehouses.userID`. `assembleV2Character.ts` has no safehouse. Server tsc exits 0.

### T-162: List, add, and delete safehouses on the catalog
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01 (question 3, question 11)
why: The list sits under Your Characters, with its own slot pool and the same limit formula.
scope: `GET /api/s` and `DELETE /api/s/:safehouseID` on the safehouse router. New `app/src/hooks/UsersSafehousesHook.tsx`. `app/src/pages/home/components/V2CharacterDisplay/V2CharacterDisplay.tsx` and a safehouse block beside `charactersRowDisplay/`. Unindexed `app/src/redux/slices/usersCharactersSlice.tsx` and `characterCacheSlice.tsx`. `app/src/pages/home/Home.tsx`. Owner: `safehouse.md`. Do not change the character footer formula, character rows, or v1 display. Do not put safehouses in `usersCharactersCache` index 0 or 1.
steps:
1. `GET /api/s` returns the session user’s safehouses: `id`, `name` (first page type 1, `'New Safehouse'` when that name is empty), `otherPageType1Names` for every later type 1 in `index` order. No user: an empty list, not a character list.
2. `DELETE /api/s/:id` deletes the safehouse, its pages, its page-1 row, and its function rows only when `userID` matches. Otherwise `{ message: "You Don't Own This Safehouse" }`.
3. In the Your Characters card, below `HomeFooter`, render heading **Safehouses**, the rows, and a footer. Row click goes to `/s/${id}`. Empty copy: `You Have No Safehouses`. Delete confirm matches `CharacterRow`. Extra names use `fa-user` and `my-tooltip`, empty extra `New Safehouse`.
4. Footer limit is `(patreon * 20) + 10`, owner `∞`, counted on safehouses only. Copy the disabled-button behavior. Tooltips are the three Safehouse sentences in `safehouse.md`. Add calls `POST /api/s` and navigates to `/s/${id}`.
5. Hover preload and a successful save write a safehouse cache map. Do not use `characterCache[2]`. A first-page name edit updates that catalog row only.
6. `Home.tsx` still loads characters as it does. Fetch the safehouse list beside that, inside the logged-in branch.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `HomeFooter.tsx` finds `(usersPatreon * 20) + 10` once. Grep of the safehouse footer finds that same formula. Grep of `V2CharacterDisplay.tsx` finds `Safehouses` after `HomeFooter`.
depends on: T-160, T-161
open questions: none
deviations from design: The catalog add control uses `fa-plus`. The design named the tooltip and not the glyph. `app/src/redux/store.tsx` ignores `chapter/cacheSafehouse` so the hover promise matches the character cache.
result: List and delete are on `/api/s`. The Your Characters card renders Safehouses under `HomeFooter`, with its own rows and the same limit formula on safehouses only. Caches are `usersSafehousesCache` and `characterCache.safehouse`. App tsc exits 0.

### T-163: Safehouse view, blank, and page type 1
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01 (questions 4, 5, 6, 8, 10)
why: `/s` has to render the sheet without going through `V2View`.
scope: new `app/src/pages/safehouse/` (`SafehouseView`, page type 1, Functions, header, footer). `app/src/routes/AllRoutes.tsx`. `app/src/components/header/Header.tsx`. Reuse v2 `Sidebar`, `EditingContext`, and `BlankContext`. Owner: `safehouse.md`. Do not edit `V2View.tsx` or `pageType3/`. Do not import `Relationships.tsx`. Do not add `features/`.
steps:
1. `path="s/blank"` before `path="s/:safehouseID"`, both before the `*` redirect. Blank builds one in-memory page type 1 and does not call `axios`. `/s/:id` calls `GET /api/s/:id`.
2. Shell classes `home-shell v2` and `safehouse-shell`. Card `.page.card.page-type-safehouse`. Document title `${name || 'Blank'} - Bonfire Character Vault`.
3. Header: name, location, C Rank Limit, italic `x2 C of location`, wordmark on the right (`bonfire-wordmark.png`). Header values are `p.character-value` in this TODO. Footer stored numbers are inputs. Printed `10` is text. Total Ranks and Upkeep are `p.character-value` from the sum rules in `safehouse.md`.
4. Four function lists, caps from the contract, Relationships row mechanics, **R?** a page-local 12×12 flag box as `safehouse.md` specifies. Do not reuse `.page3-flag-box`.
5. Header link after the character blank link: `/s/blank`, tooltip `View Blank Safehouse Sheet`, `fa-solid fa-cards-blank`. On the blank, ink is empty, the flag does not toggle, and the sidebar hides Edit, Save, Revert, and Quick Edit Locations. Download’s button can wait for T-167; the shell stays.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `AllRoutes.tsx` finds `s/blank` before `s/:safehouseID`. Grep of `V2View.tsx` finds no `safehouse`. Grep of `pageType3/` for `safehouse` is 0.
depends on: T-161
open questions: The blank header icon is `fa-cards-blank`, the same glyph as the character blank. A different kit glyph needs a designer name. Do not add one to the kit in this TODO.
deviations from design: The blank document title is `Blank` even though the in-memory page name is `New Safehouse`, matching the Blank section of `safehouse.md`.
result: `/s/blank` is registered before `/s/:safehouseID`. The sheet uses `safehouse-shell` and `page-type-safehouse` and does not render `V2View`. Blank ink is empty and the flag does not toggle. Header icon is `fa-cards-blank`.

### T-164: Edit, save, and the safehouse gutter
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01
why: Edit, reorder, add, and sheet delete are character abilities. The add inserts a safehouse page, not a character page.
scope: `POST /api/s/:safehouseID` in `backend/server/safehouse/edit/`. Safehouse view sidebar and gutter. Owner: `safehouse.md`. Do not edit `V2View.tsx`, `add-page-type-1` handlers, or `editV2CharacterController.ts`. Do not import `sheetPageCap.ts`.
steps:
1. Owner-only Edit. Save posts the whole safehouse. Revert restores the load snapshot. Whitespace-only name: client toast, no POST. Backend stores `'New Safehouse'` for a missing or whitespace name. Owner mismatch refuses. Failed Save restores the draft and stays in edit. Success replaces local state and the safehouse cache, then exits edit. Leave-warn only while editing and dirty.
2. Header inputs exist only while editing. Function inputs and footer number inputs exist in both modes. Total Ranks and Upkeep stay `p.character-value`.
3. Gutter matches `safehouse.md`: reorder, disclose **+ Safehouse**, delete, cap 15 with `SAFEHOUSE_SHEET_CAP_MESSAGE`, first type 1 protected. Inserts are local until Save. Save writes `index` from array order, inserts `pageID <= 0`, and deletes omitted persisted type-1 ids. Refuse a list with no type 1, a list longer than 15, or a short stored count, with the sentences in `safehouse.md`.
4. A local edit of the first page’s name updates the catalog row. Reorder that changes which type 1 is first does too. A local sheet removal does not.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. App tsc exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `V2View.tsx` finds no `+ Safehouse`. Grep of the safehouse gutter finds `Safehouse` and `SAFEHOUSE_SHEET_CAP_MESSAGE`.
depends on: T-163
open questions: none
deviations from design: A posted page that is neither type 1 nor 404 is ignored. Type 404 can be reordered and can add a sheet, and it has no delete control, because save does not delete unknown page types. A string past its column cap is refused with `Text is too long` before any write.
result: Owner save posts the whole safehouse. Revert restores the load snapshot. Leave-warn runs only while editing and dirty. The gutter adds Safehouse pages and uses `SAFEHOUSE_SHEET_CAP_MESSAGE`. `V2View.tsx` has no `+ Safehouse`. Server and app tsc exit 0.

### T-165: Play-time fields on a safehouse
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01 (questions 6, 7, 9)
why: Function rows and the stored footer numbers follow the character view-field path. Header and the computed totals do not.
scope: `POST /api/s/:safehouseID/field`. The safehouse view’s blur, flag click, insert, and delete. Quick-edit toggle. Owner: `safehouse.md` and `quick-view-inputs.md` for the session rules. Do not POST header fields. Do not POST Total Ranks or Upkeep. Do not add a character field attribute.
steps:
1. Allow only the attributes named in `safehouse.md`. Refuse a longer name or notes string than 500. `id > 0` and this safehouse’s page, or the insert mints a row and returns `id`. Delete removes that row. Unknown attribute refuses. Owner mismatch refuses. A blank id does not POST.
2. On the view, blur and the flag click call that route. While editing, they do not. Insert merges the returned `id`. Clearing the last stored field deletes when `id > 0`.
3. Show / Hide Quick Edit Locations matches the character button. It highlights function inputs, the flag box, and Wealth, Space Limit, and Wear. It does not highlight header `p` nodes or the computed totals. Hidden on `/s/blank` and while editing.
done when: App tsc and server tsc exit 0, or the only app error is the pre-existing missing `frontend-config`. Grep of the field module finds `safehouseFunctionR` and finds no `cRankLimit`. Grep of the safehouse view finds the quick-edit toggle.
depends on: T-164
open questions: none
deviations from design: none
result: `POST /api/s/:id/field` accepts the function and footer attributes, including `safehouseFunctionR`, and the field module has no `cRankLimit`. Blur and the flag post only when the sheet is not being edited. The safehouse view has the quick-edit toggle. Server and app tsc exit 0.

### T-166: Download a safehouse PDF
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01; mechanics `download-character.md`
why: Download is a character ability. The character writer is tied to `.version-two-shell` and character painters.
scope: new download function under `app/src/pages/safehouse/`. The safehouse sidebar. Owner: `safehouse.md`. Do not edit `downloadCharacter.ts` or v1 download. Do not add a dependency. Do not add a backend route.
steps:
1. Sidebar Download, view only, including the blank, not owner-gated. While it runs, Edit, Quick Edit, and Download are HTML `disabled`, Quick Edit view is turned off, and the v1-style “Downloading” banner shows. The sidebar stays mounted.
2. Capture each `.safehouse-shell .page` with the worker options in `download-character.md` (`html2pdf.js` 0.14.0, `pdf-lib` 1.17.1, letter, `px`, `hotfixes: ['px_scaling']`, scale 2). Copy input and textarea values. Filename is the catalog name, sanitized as the character file is, or `Blank`.
3. Do not run the character painters for dice, Contacts gradients, or Excalidraw. Function zebra is the row background.
done when: App tsc exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `downloadCharacter.ts` finds no `safehouse`. Grep of the safehouse download finds `safehouse-shell` and `px_scaling`.
depends on: T-163
open questions: none
deviations from design: none
result: `app/src/pages/safehouse/downloadSafehouse.ts` captures `.safehouse-shell .page` with `px_scaling`. `downloadCharacter.ts` has no safehouse. Download stays available on the blank and disables Edit, Quick Edit, and Download while the file builds. App tsc exits 0.

### T-167: Index safehouse on L1
status: done
source: rewrite-ledger/safehouse.md, 2026-11-01; `feature-index.md`
why: New files need routes on the existing index. There is no “page type 5” objective.
scope: repository `00-START-HERE.yaml` `routing` only. Owner: `safehouse.md`. Do not edit `unindexed`. Do not remove character keys.
steps:
1. Add keys: list safehouses, create safehouse, view safehouse sheet, view blank safehouse, edit safehouse sheet, download safehouse as pdf, add safehouse sheet page, delete safehouse. Primaries and adjacencies are the paths `safehouse.md` names. View blank safehouse’s primary is `app/src/pages/safehouse/SafehouseView.tsx`.
2. Grep that file for a key line whose text is only `safehouse page` or `page type 5`. Expect zero.
done when: Those eight keys are present. The `page type 5` key line is absent. Character `view character sheet` still lists `app/src/pages/v2/`.
depends on: T-162, T-163, T-164, T-165, T-166
open questions: none
deviations from design: none
result: Eight safehouse keys are on repository `00-START-HERE.yaml`. No key line is only `safehouse page` or `page type 5`. `view character sheet` still lists `app/src/pages/v2/`. View blank safehouse’s primary is `app/src/pages/safehouse/SafehouseView.tsx`.

### T-158: Pin the notes scene image to the live canvas box
status: done
source: rewrite-ledger/download-character.md, 2026-10-30 (notes scene CSS box)
why: html2pdf 0.14.0 replaces each notes `canvas` with an `img` whose `width` and `height` attributes are the bitmap (`canvas.width` and `canvas.height`). Excalidraw 0.18.1 sets that bitmap to CSS size times `devicePixelRatio` and sets the on-screen CSS size separately. Above ratio 1 the scene grows from the editor origin, the page edge clips the frame, and the DOM name stays in CSS pixels. At ratio 1 the two sizes are the same number, which is why T-157’s check lined up.
scope: `app/src/pages/v2/hooks/utilities/downloadCharacter.ts` (`copyFields`). Owner: `download-character.md`. Do not edit `app/src/pages/v1/`, `PageType4.tsx`, Excalidraw, sheet CSS, worker options, the sidebar, the banner, or the frame-label raster. Do not add a dependency. Do not call `exportToCanvas`. Do not fork html2pdf.js or html2canvas.
steps:
1. In `copyFields`, pair `livePage.querySelectorAll('.excalidraw')` with the same list on the clone container, tree order. If the counts differ, remove the clones and throw. Do not zip the whole card. The cloner wraps a scrolled node’s children in an extra div (`html2pdf.js` `dist/html2pdf.js` clone, the scroll block). Notes canvases are the only canvases on the card, and they sit inside `.excalidraw`.
2. Walk each pair’s child nodes in order. A live `canvas` is a leaf: do not walk its children (the cloner drops them). Its clone node must be an `img` or a `canvas`. Otherwise remove the clones and throw. For any other element, walk its element children. When `scrollLeft` or `scrollTop` is non-zero, the clone’s children sit in one inserted `div`; descend into that `div`. Any other child-count mismatch removes the clones and throws.
3. Pin the matched node: `position: absolute`, `margin: 0`, `z-index` from `getComputedStyle(live).zIndex`, and `top`, `left`, `width`, and `height` from the live canvas `getBoundingClientRect()` minus the live `.excalidraw` `getBoundingClientRect()`. The static canvas’s wrapper is not positioned, so both notes canvases use `.excalidraw` as the containing block, which is the same rectangle the frame-name pin uses.
4. When the clone node is an `img`, remove its `width` and `height` attributes, leave `src` as the data URL from the cloner, and `await` `decode()`. When the clone node is a `canvas`, leave its bitmap `width` and `height` attributes, `drawImage(live, 0, 0)` so the copy is 1:1 pixels, and set the CSS box from step 3. Do not pass a CSS-sized destination into `drawImage` on that bitmap. A device-pixel canvas drawn into a CSS-sized destination, then scaled again into that CSS box by html2canvas, shrinks the scene.
5. Remove the `querySelectorAll('canvas')` pair that `drawImage`s only when both nodes are canvases. After this cloner that list on the clone is empty, so it does not paint the notes sheet. Do not change `bakeFrameLabels`, `workerOptions`, or the 816×1056 check.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `downloadCharacter.ts` finds no `drawImage(live, 0, 0)` whose destination size is the CSS box. Grep of `app/src/pages/v1` for `html2pdf` is 0. In the browser, a capture with `devicePixelRatio` 2 shows the word Frame on the frame’s top-left, the diamond and rounded rectangle in the same places as the screen, and the frame’s right side on the page. A capture at ratio 1 still shows `Frame` in the gap above the stroke. Worker scale is still 2 and each PDF page is 816×1056.
depends on: T-157
open questions: none
deviations from design: The walk starts at each `.excalidraw`, not at the card. A card-level zip breaks on the cloner’s scroll wrapper, and the notes canvases are inside `.excalidraw`. A surviving clone `canvas` is copied 1:1 onto its existing bitmap and then given the CSS box. The design’s CSS-sized `drawImage` destination would scale that bitmap twice.
result: At `devicePixelRatio` 2 the notes bitmap is twice the CSS size and the PDF still matches the screen: the word Frame sits on the frame’s top-left, the diamond covers that corner, the rounded rectangle meets the frame’s bottom, and the frame’s right side is on the page. The same scene at ratio 1 matches. The earlier ratio-1 sheet still has `Frame` in the gap above the stroke (label average 240.88, the band under it 229.79). Four letter pages, each JPEG 1632×2112. App tsc exits 0.

### T-157: Paint ruled lines, selected dice, and frame labels in the PDF clone
status: done
source: rewrite-ledger/download-character.md, 2026-10-30 (PDF paint)
why: The clone block forces `pre-wrap` and drops the ruled-line selectors, so a long token covers the next column and Contacts loses its rows. html2canvas 1.4.1 does not paint `repeating-linear-gradient` or `filter`, so gear notes stay blank and the selected die stays the black-and-white PNG. The frame name is DOM text positioned with `bottom`, and the capture draws it on the stroke.
scope: `app/src/pages/v2/hooks/utilities/downloadCharacter.ts` (`copyFields` and the `toContainer` callback). Owner: `download-character.md`. Do not edit `app/src/pages/v1/`. Do not edit `Vitals.css`, the die PNGs, `PageType4.tsx`, Excalidraw, `Contacts.css`, `NotesPanes.css`, `Gear.css`, `Relationships.css`, or `View.css`. Do not change worker options, the sidebar, or the banner. Do not add a dependency. Do not call `exportToCanvas`.
steps:
1. In the replacement block, copy these computed values from the clone control onto the div: `font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `letter-spacing`, `color`, `padding-top`, `padding-right`, `padding-bottom`, `padding-left`, `text-align`, `white-space`, `overflow-wrap`, `overflow-x`, and `overflow-y`. Do not set `white-space` to `pre-wrap` except by copying that computed value. Keep `className`, `box-sizing: border-box`, and the live `offsetWidth` / `offsetHeight`. Copy the live control’s `scrollTop` onto the div. When the computed overflow is `visible`, set the div’s overflow to `hidden`.
2. After that replacement, pair `livePage` and the clone container on `.page3-contacts > .character-value, .page-type-two-notes > .character-value, .page3-notes`, in tree order. If the counts differ, remove the clones and throw. On each clone node, paint a canvas at scale 2 whose CSS size is that node’s border box. The pixel at viewport `y` is `#fff` when `(y + liveScrollTop) mod 34.76 < 17.38`, otherwise `#f3f3f3`. Set it with `setProperty('background-image', url, 'important')`, `background-repeat: no-repeat`, and `background-size` equal to the CSS box. Leave `scrollTop` as copied in step 1 so the text and the bands use the same shift. Do not paint relationship rows. Even `.page3-relationships-list > span` already has solid `#f3f3f3`.
3. For each live `.vitals-v2 .die-row p.selected img`, draw it onto a canvas with `ctx.filter` set to `getComputedStyle(img).filter`, then set `ctx.filter` back to `none`. Point the matching clone `img` at that PNG data URL, set its inline `filter` to `none`, and `await` `decode()`. Do not read hover filters. Do not bake an `img` whose computed filter is `none`.
4. For each live element whose id contains `-frame-name-`, find the clone node with that id inside the container. Text is the live input’s value when the label contains an input, otherwise the label’s text. Rasterize that one line at scale 2 into a transparent canvas the size of the live label’s border box. Use the live label’s computed `font`, `color`, and `line-height`. Place the baseline at half-leading plus `measureText(...).fontBoundingBoxAscent` (`textBaseline` alphabetic). Clip to the content box. If the string is wider than that box, shorten it with `...` until it fits. Clear the clone label’s children and append an `img` of that canvas, filling the label. Set the clone label to `position: absolute`, `top` and `left` from the live label’s rect minus the live `.excalidraw` rect, pixel `width` and `height`, `bottom: auto`, `right: auto`, `margin: 0`, `transform: none`, `max-width: none`, `overflow: hidden`. `await` the img `decode()`. A page with no such node does nothing. Skip a label whose `.excalidraw` ancestor is missing.
5. Return that work as a promise from the `toContainer` `.then` callback so `toCanvas` waits until the die and frame images have decoded. Leave the class `v2` on the container, added before this paint.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `downloadCharacter.ts` finds no assignment `whiteSpace = 'pre-wrap'`. Grep of `Vitals.css` still has the selected-die `filter` on `.vitals-v2 .die-row p.selected img`. Grep of `app/src/pages/v1` for `html2pdf` is 0. In the browser, a PDF page shows Contacts bands at 17.38px, a long unbroken token wrapped inside that box, relationship zebra with the name inside its row, a selected die in the flame filter and the other dice uncolored, and a frame name in the gap above the stroke. A notes card with no frame is unchanged. The stroke and the drawing stay where they were.
depends on: T-156
open questions: none
deviations from design: View-mode page-2 notes are a `p.character-value`, not a textarea, so the stripe bitmap is painted on that `p` as well as on replacement blocks. The design’s “div background” is that `p` for page 2. Replacement overflow is `hidden` when the computed value is `visible`, because a div does not clip the way an input does. `background-attachment` is set to `scroll` so the stylesheet’s `local` does not shift the phased bitmap again. Frame text is measured before the scale. A name is ellipsized only when the live label’s `scrollWidth` exceeds `clientWidth`; measuring a fitting name against the max-content box was cutting `Frame` to `Fra...`.
result: `AdaLovelace.pdf` is 4 letter pages, each JPEG 1632×2112. Contacts wraps an 80-character token inside the box and keeps the 17.38px bands. Relationship zebra stays, and the long name stays in its row. Abilities and gear notes keep their bands. Stress d20 samples 2345 flame pixels; an unselected die samples 0. `Frame` sits in the gap above the stroke, and a longer title ends in `...` inside the frame width. The line stays inside the frame. App tsc exits 0.

### T-155: Size the v2 card border box to letter
status: done
source: rewrite-ledger/download-character.md, 2026-10-30 (HTML page matches the PDF page)
why: html2pdf captures the `.page` border box. That box is 828×1068 today (content 796×1036 plus 16px card padding on each side). jsPDF letter with unit `px` and hotfix `px_scaling` is 816×1056. The card has to be that box or the PDF page and the sheet differ.
scope: `app/src/pages/View.css` (`.v2 .page` only). Owner: `rewrite-ledger/v2-page-type.md`. Do not edit the unscoped `.page` rule. Do not edit v1 CSS. Do not edit `App.css` `.card` padding. Do not recompress page-type widgets. Do not add a file.
steps:
1. Add `.v2 .page` with `box-sizing: border-box`, `width: 816px`, and `height: 1056px`. Leave `.page` at `height: 1036px` and `width: 796px`.
2. Do not change `.card` padding. The 16px stays inside the border box. The content box becomes 784×1024. Do not restack sections to absorb that.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `View.css` shows `.v2 .page` with `816px`, `1056px`, and `border-box`, and the unscoped `.page` rule still has `796px` and `1036px`. In the browser, a v2 `.page` `getBoundingClientRect` is 816×1056 within 1px. A v1 `.page` border box stays 828×1068.
depends on: none
open questions: none
deviations from design: The size change is `.v2 .page` only. The unscoped `.page` rule also sizes v1, and v1’s PDF stamps that screenshot onto letter millimeters. Resizing it is outside this feature.
result: `.v2 .page` is border-box 816×1056. Unscoped `.page` stays 796×1036. Three blank cards measure 816×1056. A `.page.card` outside `.v2` measures 828×1068. App tsc exits 0.

### T-156: Download the viewed character as one PDF
status: done
source: rewrite-ledger/download-character.md, 2026-10-30 (`pdf-lib` confirmed; pregen left out; sidebar stays locked; Quick Edit view stays off)
why: The view has no download. v1’s pipeline is per-id `html2canvas` plus `jsPDF.addImage`, which this feature does not use.
scope: new `app/src/pages/v2/hooks/utilities/downloadCharacter.ts`; `app/src/pages/v2/components/sidebar/Sidebar.tsx`; `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/V2View.css`; root `package.json`; `00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`. Owner: the v2 view (`download-character.md`). Do not edit `app/src/pages/v1/`. Do not add `features/`. Do not add a backend route. Do not change the root `"jspdf"` range. Do not put the worker in `characterHook`.
steps:
1. Add dependencies `html2pdf.js` at `0.14.0` and `pdf-lib` at `1.17.1` on the root `package.json`. Install. `npm ls jspdf` must still show a 3.x instance for the root `jspdf` dependency. `html2pdf.js` 0.14.0’s `jspdf` 4 stays nested. If the root import resolves to 4, stop.
2. In `downloadCharacter.ts`, export `pdfFileName(name: string)`: strip `\ / : * ? " < > |` and characters U+0000–U+001F, trim, use `Blank` when empty, append `.pdf`. Export `downloadPages(pages: HTMLElement[], fileName: string): Promise<void>`.
3. `downloadPages` runs one html2pdf worker per element, in order, not `Promise.all`. Dynamic-import `html2pdf.js` and `pdf-lib` inside the function. Options: `margin: 0`, `image: { type: 'jpeg', quality: 0.95 }`, `html2canvas: { scale: 2 }`, `enableLinks: false`, no `pagebreak`. `jsPDF`: `{ unit: 'px', format: 'letter', orientation: 'portrait', hotfixes: ['px_scaling'] }`. Cast that object if the package’s option type omits `hotfixes`.
4. Chain `.from(page).toContainer()`. Read `.value` from the live page’s `input` and `textarea` nodes in tree order. In `.html2pdf__container`, walk the same list. If the counts differ, remove the container and throw. Replace each clone `textarea`, and each clone `input` whose type is empty, `text`, `number`, or `search`, with a `div` that has the live value as `textContent`, the same `className`, `white-space: pre-wrap`, `box-sizing: border-box`, and the live element’s `offsetWidth` and `offsetHeight` in px. Leave checkbox, radio, button, file, and hidden inputs. Then, in tree order, draw each live `canvas` onto the clone canvas with `drawImage`. After `toPdf()`, read the page size. If it is not 816 by 1056, remove the container and throw. `outputPdf('arraybuffer')`. Remove every `.html2pdf__container` before the next card.
5. `PDFDocument.create()`, then `load` and `copyPages` each buffer in order. `save()`. Trigger one download of `fileName` with object URL `application/pdf`, then revoke the URL. Do not call html2pdf `.save()` per card.
6. `Sidebar` gains `onDownload: () => void` and `isDownloading: boolean`. Render `<button onClick={onDownload}><i className="fa-solid fa-download"></i> Download</button>` when `!isEditing`, including when `isBlank`. On a real character it sits after Edit and before the quick-edit toggle. Do not put it inside the `!isBlank` group (`blank-sheet.md`: a button beside those stays visible). Do not wrap it in `ownsThisCharacter`. Do not add a pregen button. When `isDownloading` is true, that Download button and the Edit and quick-edit buttons in the same view branch have the HTML `disabled` attribute. Do not use `aria-disabled`. Do not use `pointer-events`. Do not unmount `.sidebar-shell` for the download. Leave the `isViewSaving` spinner branch as it is.
7. `V2View` holds `isDownloading`. The click sets `viewQuickEdit` false and `isDownloading` true in that same turn. Do not store the previous quick-edit flag. An effect runs the download after that paint: `await document.fonts.ready`, then `downloadPages` of `[...document.querySelectorAll('.version-two-shell .page')]` with `pdfFileName(character.name)`. A ref makes one click produce one file even if the effect runs twice. `finally` clears `isDownloading` only. It does not set `viewQuickEdit` back to true. An empty node list throws nothing and clears the flag.
8. While `isDownloading`, keep rendering `Sidebar`. Render the banner above the sheet: class `download-banner`, an `h1` whose text is `Downloading`, and `LoadingIndicator` with `stylings=""` and `secondary={true}`. Copy the v1 `.download-banner` rule into `V2View.css` (sticky, `top: 0`, `width: 1000px`, `margin: 30px auto`, `padding: 8px 0`, background `#b45f06`, centered white text, the same three-layer shadow as the v1 rule). Do not import `V1Body.css`.
9. Inventory: under Character (v2), add Download character as PDF and drop `download PDF` from the “Not present” line. One sentence: view sidebar, not owner-gated, one letter page per card, no pregen, other sidebar buttons locked and Quick Edit view left off while the file is built. Canonical: `download-character.md`. In `00-START-HERE.yaml` add key `download character as pdf / character pdf` with primary `app/src/pages/v2/hooks/utilities/downloadCharacter.ts` and adjacent `Sidebar.tsx`, `V2View.tsx`, `V2View.css`, and `View.css`. Leave the v1 pdf key as it is.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `Sidebar.tsx` finds `Download` once, and that button is not inside `ownsThisCharacter`. Grep of `app/src/pages/v1` for `html2pdf` is 0. Root `package.json` lists `html2pdf.js` `0.14.0` and `pdf-lib` `1.17.1`, and `"jspdf"` is still `^3.0.3`. `npm ls jspdf` shows 3.x for the root dependency. In the browser, a character with more than one sheet, a filled textarea, a filled text input, and a mark on the notes canvas downloads one PDF: one page per card, sidebar buttons absent from the file, notes mark visible, textarea text visible. A non-owner gets the button and a file. During the banner, on a real character, Edit and the quick-edit toggle are present with HTML `disabled`, the toggle reads `Show Quick Edit Locations`, and `.page-shell` has no `view-quick-edit` class. Download is `disabled` for that same interval. After the file, those buttons operate again and Quick Edit view is still off. A second click during the banner does not start another file. On `/v/blank`, Download is the locked button while the banner shows, and Edit and Show Quick Edit Locations stay absent (`blank-sheet.md`).
depends on: T-155
open questions: none
deviations from design: The worker lives in a v2 utility called from `V2View`, not in `characterHook`. v1’s hook owns download because pregen mutates the character, and pregen is out. `html2pdf.js` 0.14.0 depends on `jspdf` 4 while this repo’s direct `jspdf` is 3; the TODO keeps both rather than upgrading v1. The clone sits outside `.v2`, so the worker adds class `v2` on the html2pdf container or the card is 828×1068 and a second page is emitted. Cleanup also removes `.html2pdf__overlay`. `.download-banner h1` clears the `.v2 h1` bar. A thrown capture toasts `The character could not be downloaded.`
result: One letter page per card. `Blank.pdf` is 3 pages. `AdaLovelace.pdf` is 4 pages with the notes textarea, the gear text input, and the notes mark. Sidebar stays; Edit, Download, and the quick-edit toggle are disabled while the banner shows, and Quick Edit stays off. A non-owner gets the file and no Edit button. App tsc exits 0.


### T-154: Keep `/v/blank` hover at the resting paint
status: done
source: rewrite-ledger/blank-sheet.md, 2026-10-30 (hover rest)
why: The blank sheet is read-only, but hover still paints teal and the pointer still says the dice and flags can be used. A focused field still shows a ring.
scope: `app/src/pages/v2/V2View.tsx` (marker class on `.page-shell` only); `app/src/pages/v2/V2View.css` (one override block). Owner: the blank v2 view (`blank-sheet.md`). Do not edit `app/src/index.css`. Do not edit widget CSS unless a selector in `V2View.css` cannot beat that widget’s rule. Do not edit `backend/`. Do not edit `app/src/pages/v1/`. Do not change when `view-edit` or `view-quick-edit` is applied. Do not change a real character. Do not set `pointer-events` or `inert`. Do not change the Positions Weak 1 `.outlined` box.
steps:
1. When `blank` is true, add the class `blank` on `.page-shell`. Leave the sidebar, header, and footer unmarked.
2. Under `.v2 .page-shell.blank`, sheet `input:hover` and `textarea:hover` keep the resting background (transparent, or the Contacts / Gear Notes zebra with no wash). Beat `!important` where the live rule uses it. Unselected die hover uses `filter: none`. Flag hover has no fill.
3. Under that same class, `.die-row p` and `.page3-flag-box` use `cursor: default`. Leave the text caret on inputs and textareas. Leave gear arrow tooltips.
4. Under that same class, `input` and `textarea` `:focus` and `:focus-visible` use `outline: none`. Do not set `outline` on `.positions-row.outlined`.
done when: `npx tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. In `V2View.tsx`, `view-quick-edit` is still applied only from `viewQuickEdit`, and `blank` is a separate class on `.page-shell`. Grep of `cursor: default` and `outline: none` in `V2View.css` is under `.page-shell.blank`. On `/v/blank`, hovering an input, a leftover textarea, Contacts, Gear Notes, an unselected die, and a flag box does not add teal; the die and the flag use the arrow; focusing a field shows no ring; a gear arrow tooltip still appears. A real character view still turns teal on hover and still uses the pointer on a die. `/view/blank` is unchanged.
depends on: T-153
open questions: none
deviations from design: The marker is `blank` on `.page-shell`, not on `.v2`, so a later sidebar control is outside it. Anointed’s pointer is already edit-only, so this sheet does not restyle it.
result: `.page-shell` gains `blank` only on `/v/blank`. Hover on inputs, leftover notes, Contacts, and Gear Notes stays at rest. Unselected dice and flag boxes do not turn teal and use the arrow. Field focus outline is `none`. The gear arrow tooltip still shows. A real character still hovers teal and uses the pointer on a die. `/view/blank` still renders the v1 sheet. App tsc exits 0.

### T-152: Open `/v/blank` without a character
status: done
source: rewrite-ledger/blank-sheet.md, 2026-10-30
why: `/v/:characterID` always fetches. The id `blank` hits `getV2Character`, which sends no response. The sheet has to render signed out, with types 1–3 only, and `/view/blank` must keep the v1 assembler.
scope: `app/src/routes/AllRoutes.tsx`; `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/hooks/updates/emptyPageType1.ts`, `emptyPageType2.ts`, `emptyPageType3.ts` (call them; do not change their defaults). `backend/server/v2/view/viewV2CharacterController.ts`. Owner: v2 view (`blank-sheet.md`). Do not edit the gutter block in `V2View.tsx` (it already mounts only while `isEditing`, including reorder, file-circle-plus, delete, and the disclosed adds). Do not edit `backend/server/v1/`. Do not edit `app/src/pages/v1/`. Do not add `assembleBlankCharacter` on v2. Do not add `features/`. Do not mount page type 4. Do not add `isBlank` to `CharacterVersion2`.
steps:
1. Add `path="v/blank"` rendering `V2View` with a blank flag. Leave `path="v/:characterID"` and `path="view/:characterID"` as they are.
2. When that flag is set, build one in-memory character: `version: 2`, `id: 0`, `name: ''`, `userInfo: { userID: 0, ownsThisCharacter: false }`, pages `emptyPageType1(-1)`, `emptyPageType2(-2)`, `emptyPageType3(-3)`. Set it as the loaded character before any request. Do not call `axios.get`, `cacheCharacterV2`, or `navigate`.
3. Pass the flag into `characterHook`. `isEditing` stays false. Do not call `saveCharacterToBackend` or any field POST for this character; return before `axios` if one is reached.
4. In `getV2Character`, any non-numeric id, including `blank` in any case, uses `checkForContentTypeBeforeSending(response, { message: 'Bad ID' })`. Delete the `BLANK` branch and the `assembleBlankCharacter` comment.
5. Leave the document-title line that uses `'Blank'` when the name is empty. Leave `Header` and `Footer`. Leave the `view blank sheet` key in `00-START-HERE.yaml`. `app/src/pages/v2/` already covers a context file added under that tree.
done when: `npx tsc --noEmit -p app` exits 0. `npx tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`. Grep `assembleBlankCharacter` under `backend/server/v2` is 0. Grep `assembleBlankCharacter` under `backend/server/v1` is unchanged. Grep `path="v/blank"` in `AllRoutes.tsx` is 1. Grep `path="view/blank"` in `AllRoutes.tsx` is 0. Grep `emptyPageType4` in `characterHook.tsx` is 0. Repository `00-START-HERE.yaml` has `view blank sheet` with `primary: app/src/pages/v2/V2View.tsx`.
depends on: none
open questions: none
deviations from design: The v2 controller already special-cased `BLANK` and sent nothing. This TODO closes that branch. It does not build a server sheet. Ids are T-152 and T-153 because T-145–T-151 are the gutter disclosure, cap, and delete work.
result: `v/blank` renders an in-memory character (`id` 0, pages −1/−2/−3) and does not fetch. A non-numeric id returns `{ message: 'Bad ID' }`. App tsc exits 0 with the gitignored `frontend-config` present. Server tsc reports only the missing `server-config`. `assembleBlankCharacter` is absent under `backend/server/v2` and still present under v1. `emptyPageType4` is absent from `characterHook`.

### T-153: Show the blank sheet with empty handwriting and no edit controls
status: done
source: rewrite-ledger/blank-sheet.md, 2026-10-30
why: Create-empty still paints `0`, capacity formulas, and coinage `0s` in Kalam. Play-time controls stay interactive for a non-owner. The sidebar still shows Show / Hide Quick Edit Locations. The designer wants empty handwriting, a read-only sheet, and the sidebar shell kept for later controls.
scope: new `app/src/pages/v2/contexts/BlankContext.tsx` (context default `false`, plus a helper that returns `''` when blank and the value otherwise). `V2View.tsx` provides it around the sheet and the sidebar. `app/src/pages/v2/components/sidebar/Sidebar.tsx`. Mounted widgets that render `character-value`: `pageType1` GeneralInfo, Stats, Capacity, Characteristics (Current Emotions), SocialSuite, ReputationDisplay, StrengthNDiscount, Descriptions, Flaws, Favor, Vitals, Defenses, Attacks; `pageType2` GeneralSkills, CombatSkills, NotesPanes; `pageType3` Contacts, Relationships, Gear. `characterHook.tsx` persist functions. Do not edit unmounted `Temperaments.tsx`, `MovementDisplay.tsx`, or page-type-1 `relationships/Relationships.tsx`. Do not import v1 `IsBlankContext`. Do not add a second layout branch. Do not add `features/`. Do not change a real character’s view, Edit, or Quick Edit.
steps:
1. When the blank flag is on, every `.character-value` text node and control value is `''`. That includes stored numbers, `toLvl`, capacity band strings (`<0`, `≤…`, `>…`), and coinage size (do not paint `0s`). Keep `placeholder=" "`. Leave printed **S**, slashes, die images, Positions, the wordmark, labels, gear bars, arrows, and `100 coins = 1s`.
2. Play-time `input` and `textarea` nodes that remain mounted when `isEditing` is false get `readOnly` when blank, including insert rows an empty view already shows. Do not remove those rows. Do not turn on `isEditing` or `viewQuickEdit`.
3. Die `onSelect`, gear flag clicks, and Anointed do nothing when blank. Each persist function in `characterHook` returns before `axios` when the sheet is blank.
4. In `Sidebar`, keep `.sidebar-shell`. When blank, do not render Edit, Save, Revert, or Show / Hide Quick Edit Locations. Do not wrap the shell in a blank check. A button added beside those stays visible.
done when: `npx tsc --noEmit -p app` exits 0. Grep `IsBlankContext` under `app/src/pages/v2` is 0. Grep `view-quick-edit` is still applied only from `viewQuickEdit` in `V2View.tsx`. On `/v/blank`, every `.character-value` element’s trimmed text is empty, Show Quick Edit Locations is absent, the header is present, and die clicks do not mark a die. A signed-in character view still shows handwritten values and the Quick Edit button. `/view/blank` still renders the v1 sheet.
depends on: T-152
open questions: none
deviations from design: none
result: On `/v/blank`, every `.character-value` value is empty (188 read-only controls), including `0`, capacity bands, and coinage size. Die and gear-flag clicks do nothing, and the sidebar shell hides Edit, Save, Revert, and Quick Edit. A character view still shows handwriting, Edit, and Show Quick Edit Locations. `/view/blank` still renders the v1 sheet. `IsBlankContext` is absent under `app/src/pages/v2`.

### T-151: Delete omitted sheets on Save and refuse a character with no Main Info
status: done
source: rewrite-ledger/delete-sheet-page.md, 2026-10-30 (Q2 extras only after Save; Q3 toast sentence)
why: Save upserts posted sheets and treats extra stored sheets as success, so a local removal comes back on reassemble. The tooltip says the removal lasts once the sheet is saved.
scope: `backend/server/v2/edit/editV2CharacterController.ts`; new helper under `backend/server/v2/edit/utilities/` (same owner as `savePages`). Reuse `deletePageType1`, `deletePageType2`, `deletePageType3`, and `deletePageType4`. Do not call `deleteFromCharacterPages` or `deleteV2Character`. Do not edit `savePage4Scene.ts`. Do not rewrite `query()`. Do not add a route or a transaction. Do not edit the app toast branch. Do not change `Could not save all sheets`. Keep the 15-sheet refusal (`add-page-type-1.md`, T-148) ahead of this check.
steps:
1. If the owner check passes and `pages.length > SHEET_PAGE_MAX`, keep the existing `SHEET_PAGE_CAP_MESSAGE` return. Do not delete.
2. If the owner check passes and `pages` has no `type === 1`, send `{ message: "Pages weren't able to be removed" }` through `checkForContentTypeBeforeSending` and return. Do not call `savePages`, do not delete, do not call `getV2Character`.
3. Before the first `savePages`, read this character’s `v2CharacterPages` ids and `pageTypeID`s. Omitted ids are those with `pageTypeID` 1, 2, 3, or 4 whose id is not among posted `pageID` values `> 0`. Hold that list. Do not rebuild it after `savePages`.
4. After the second `savePages` returns and the textarea check has not returned, delete each omitted id: the matching `deletePageTypeN`, then `delete from v2CharacterPages where id = $1 and characterID = $2`. Skip any other `pageTypeID`.
5. Read the ids again. If any omitted id is still stored, send `{ message: "Pages weren't able to be removed" }` and return. No `pages` key. Do not call `getV2Character`.
6. Leave the stored-count `<` posted-count gate on `Could not save all sheets`. A sheet this Save inserted is not an omitted id.
done when: `./node_modules/.bin/tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`. Grep of `Pages weren't able to be removed` in `editV2CharacterController.ts` finds the zero-type-1 return and the leftover-id return. Grep of `deleteFromCharacterPages` under `backend/server/v2/edit/` is 0. Grep of `Could not save all sheets` in that controller is still 1. `SHEET_PAGE_CAP_MESSAGE` is still sent before `savePages` when `pages.length > 15`.
depends on: none
open questions: none
deviations from design: none
result: `deleteOmittedPages.ts` captures omitted type 1–4 ids before `savePages` and deletes them only after the second write. No type 1, and a leftover omitted id, both return `Pages weren't able to be removed` with no `pages` key. The 15-sheet refusal still returns before either of those. Server tsc reports only the missing `server-config`. `Could not save all sheets` remains one hit. `deleteFromCharacterPages` is absent under `backend/server/v2/edit/`.

### T-150: Add the gutter delete button and splice the sheet above it
status: done
source: rewrite-ledger/delete-sheet-page.md, 2026-10-30 (Q1 protection moves with the uppermost Main Info)
why: Edit mode can add and reorder sheets. It cannot remove the sheet above a gutter, and the uppermost Main Info sheet must stay.
scope: `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/V2View.css`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (`removePageAt` next to the reorder splices); `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts` (`PageGutterUpdates`). Owner: the sheet gutter (`delete-sheet-page.md`). Do not add a file, a route, or `features/`. Do not edit `PageType1.tsx`, `PageType2.tsx`, `PageType3.tsx`, or `PageType4.tsx`. Do not dispatch `updateCatalogInfo` from this path. Do not change reorder scroll, the disclosure row, or the 15-sheet cap. Do not POST.
steps:
1. Export `removePageAt(character, index)`. Out of range, or `index` equal to `pages.findIndex(page => page.type === 1)`, returns the same character. Otherwise splice that index and return the next character. Do not call `withFirstPage1Name`. Do not read `pageID` with truthiness (`-1` is truthy).
2. Add `removePageAt` to `PageGutterUpdates`. In `getV2Updates`, the handler calls `apply(removePageAt(character, index))` only. Do not call `applyReorder`.
3. Keep arming state in `V2View` as `armedDeletePageIDs`, keyed by `page.pageID`, cleared when `isEditing` becomes false, same as `disclosedPageIDs`. Arming also calls `restPage` for that id. Do not key by index. Do not mount delete on the disclosed row.
4. Resting row, immediately after file-circle-plus: idle button, `type="button"`, `key="delete"`, class `bottom-buttons delete-page`, icon `fa-trash`. Tooltip `data-tooltip-id="my-tooltip"` and exact `data-tooltip-content`: `This deletes the page above this button`. Click arms that gutter and does not splice.
5. Armed: do not render reorder, file-circle-plus, or the disclosed adds. Two buttons, keys `delete-confirm` and `delete-cancel`, class `bottom-buttons delete-page confirm` then `bottom-buttons delete-page-cancel`. Icons `fa-trash-check` and `fa-rotate-left`. Check tooltip exact: `This deletes the page above this button. This delete isn't permanent until you save the sheet`. Cancel tooltip exact: `Never mind`. Check calls `removePageAt` for this index. Cancel clears armed. No scroll.
6. When `index` is the first type 1, render one `fa-trash` button with class `bottom-buttons delete-page disabled`, `aria-disabled="true"`, and no HTML `disabled` attribute. Click returns. Tooltip exact: `You can never remove this page.` The other resting gutter buttons stay. This gutter cannot arm.
7. In `V2View.css`, `delete-page` is `#990000` with white text, hover `#5a0000`, both beating the whitesmoke and orange `#b45f06` gutter rules. `delete-page.confirm` has `margin-left: auto`. `delete-page.disabled` stays whitesmoke, `color: gray`, `cursor: not-allowed`, including hover. `delete-page-cancel` is `#06465b`, hover `#032530`, white text. Idle and disabled delete buttons do not set `margin-left: auto`.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0, or the only error is the pre-existing missing `frontend-config`. Grep of `V2View.tsx` finds `You can never remove this page.` once and the full confirm sentence once. Grep of `removePageAt` finds the export, the interface, and the `getV2Updates` handler. Grep of `updateCatalogInfo` in `pageType1Updates.ts` is 0. `fa-file-circle-plus` and the disclosed keys stay.
depends on: none
open questions: none
deviations from design: Main replaced the always-visible four adds with a per-card disclosure before this landed. Delete sits on the resting row to the right of `fa-file-circle-plus` and is not mounted while disclosed. Armed delete hides reorder and file-circle-plus as well as the adds. Arming state is the parent `armedDeletePageIDs` list, not a nested gutter component. TODO ids are T-150 and T-151 because T-145–T-149 are the disclosure and cap work.
result: Resting gutters show `fa-trash` after file-circle-plus. The first type-1 gutter uses `aria-disabled="true"` and does not arm. Other gutters arm to `fa-trash-check` and `fa-rotate-left` and hide the rest of that gutter. `removePageAt` splices unless the index is the first type 1, and it does not dispatch catalog updates. App tsc reports only the missing `frontend-config`. The idle sentence is also the first sentence of the confirm tooltip, so that grep is 2; the full confirm sentence and `You can never remove this page.` are each 1. `disabled=` is not zero: the protected control uses `aria-disabled="true"`, and the 15-sheet cap button keeps its native `disabled`.

### T-149: Refuse a labeled add that would pass 15 sheets
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-30 (add click at the cap; Q1 default toast)
why: A row opened below the cap can still insert a 16th sheet. The click has to refuse that before the insert.
scope: the four labeled `onClick` handlers in `app/src/pages/v2/V2View.tsx` (`addPageAfter`, `addPageType2After`, `addPageType3After`, `addPageType4After`). Owner: `rewrite-ledger/add-page-type-1.md`. Import `toast` from `react-toastify`. `SHEET_PAGE_CAP_MESSAGE` and `SHEET_PAGE_MAX` are already imported. Do not change file-circle-plus, Save, `savePage4Scene`, or the disclosure flags of other cards. Do not pass `{ autoClose: false }`.
steps:
1. In each labeled click, when `character.pages.length >= SHEET_PAGE_MAX`, call `toast.error(SHEET_PAGE_CAP_MESSAGE)` with no second argument, then `restPage(page.pageID)`, and do not call the add helper.
2. Otherwise keep today’s order: the add helper, then `restPage(page.pageID)`, and no toast.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0. Each of `addPageAfter`, `addPageType2After`, `addPageType3After`, and `addPageType4After` appears after a `SHEET_PAGE_MAX` check in its handler. Grep of `V2View.tsx` for `autoClose` is 0.
depends on: T-147
open questions: none
deviations from design: none
result: At 14 sheets a labeled add inserts and the other open row stays open. The next labeled click leaves the sheet count at 15, closes that row, and toasts `You can only have 15 pages per character sheet.` `tsc --noEmit -p app` exits 0. `autoClose` is absent from `V2View.tsx`.

### T-148: Refuse a sheet list longer than 15
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-30 (Q4, Q6)
why: The gutter can still insert past 15 from a row that was already open, and a stored character may already be over 15. Full Save and the Notes mint must refuse that.
scope: `backend/server/v2/edit/editV2CharacterController.ts` (`editV2Character`). `backend/server/v2/edit/utilities/pageType4/savePage4Scene.ts` (the `pageID <= 0` branch only). Import `SHEET_PAGE_MAX` and `SHEET_PAGE_CAP_MESSAGE` from `@vault/common/interfaces/v2/sheetPageCap`. Owner: `rewrite-ledger/add-page-type-1.md`. Do not change `addV2Character`. Do not change a `pageID > 0` notes update. Do not change field saves of existing pages. Do not change `vault.ts` or T-139.
steps:
1. In `editV2Character`, after the owner check and before `notesScenesWithinCap` and the first `await savePages`, when `pages.length > SHEET_PAGE_MAX`, send `{ message: SHEET_PAGE_CAP_MESSAGE }` with no `pages` key and return. Write nothing.
2. In `savePage4Scene`, on the `pageID <= 0` path, before `shiftIndexSQL`, count `v2CharacterPages` rows for this `characterID` (`select id …` and use the row count, same style as the type-count queries in the edit controller). When that count is `>= SHEET_PAGE_MAX`, return `{ ok: false, message: SHEET_PAGE_CAP_MESSAGE }` and do not insert. The existing field controller already sends that message and the stroke toast already shows it.
done when: `./node_modules/.bin/tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`. Grep shows `SHEET_PAGE_CAP_MESSAGE` in `editV2CharacterController.ts` above the first `savePages(`, and in `savePage4Scene.ts` above `shiftIndexSQL`.
depends on: T-147
open questions: none
deviations from design: none
result: `editV2Character` sends `SHEET_PAGE_CAP_MESSAGE` before `notesScenesWithinCap` and the first `savePages`. `savePage4Scene` returns that message before `shiftIndexSQL` when the stored sheet count is at least 15. `tsc --noEmit -p backend/server` reports only the pre-existing missing `server-config`.

### T-147: Show the 15-sheet cap on the gutter
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-30 (Q1–Q3, Q5)
why: At 15 sheets the file-circle-plus control must stop disclosing, and a disclosed row under the cap must show the count.
scope: new `backend/common/interfaces/v2/sheetPageCap.ts` (meaning owner: `rewrite-ledger/add-page-type-1.md`). `app/src/pages/v2/V2View.tsx` gutter. `app/src/pages/v2/V2View.css`. Do not add a routing key (`backend/common/interfaces/v2/` is already adjacent). Do not add `features/`. Do not change the labeled-add handlers, disclosure flags, or Save.
steps:
1. Export `SHEET_PAGE_MAX = 15` and `SHEET_PAGE_CAP_MESSAGE = 'You can only have 15 pages per character sheet.'` from `sheetPageCap.ts`.
2. In the resting gutter, when `character.pages.length >= SHEET_PAGE_MAX`, render file-circle-plus inside a wrapper that has `key="disclose"`, class `add-page`, `tabIndex={0}`, `data-tooltip-id="my-tooltip"`, and `data-tooltip-content={SHEET_PAGE_CAP_MESSAGE}`. The button is `type="button"`, class `bottom-buttons` only, native `disabled`, `pointer-events: none`, no click handler, icon `fa-solid fa-file-circle-plus`.
3. Under the cap, the resting control stays the current button: `key="disclose"`, class `bottom-buttons add-page`, tooltip `Click to Add New Pages`, click discloses.
4. Change the gutter margin rule so `.page-gutter .add-page` has `margin-left: auto` (the wrapper is not `.bottom-buttons`). Keep `.add-page + .add-page { margin-left: 0 }`.
5. `.bottom-buttons` sets whitesmoke `!important`, and `:hover` sets orange `!important`. Add a `:disabled` rule in `V2View.css` that wins over both, using the user-agent button face, so the inactive control is not whitesmoke and does not turn orange.
6. In the disclosed gutter, when `character.pages.length < SHEET_PAGE_MAX`, the first flex child is a text node, `key="page-count"`, text `${length} / ${SHEET_PAGE_MAX}` with spaces around the slash. Not a button. Not `.bottom-buttons`. Same tooltip id and `SHEET_PAGE_CAP_MESSAGE`. At 15 or more, omit that node. Do not close the row. Do not disable the four labeled buttons.
done when: `./node_modules/.bin/tsc --noEmit -p app` exits 0. Grep of `V2View.tsx` shows `SHEET_PAGE_CAP_MESSAGE`, `disabled`, and `page-count`. Grep of `V2View.css` shows a `:disabled` rule. Grep of `sheetPageCap.ts` shows `SHEET_PAGE_MAX`.
depends on: T-145
open questions: none
deviations from design: The gutter’s whitesmoke and orange rules are `!important`, so native `disabled` would still look like an active add button. Step 5 adds a `:disabled` override. The designer chose native `disabled` (the wrapper option) so the tooltip still shows.
result: A disclosed gutter shows `4 / 15` to the left of Main Info, with the cap sentence as its tooltip. At 15 sheets every file-circle-plus is native `disabled`, still `file-circle-plus`, tooltip on the wrapper, background `rgb(239, 239, 239)`. Clicking the wrapper does not disclose. `tsc --noEmit -p app` exits 0.

### T-146: Remount gutter icons when the add row opens
status: done
source: Design 2026-10-30 (disclosed adds showed the resting glyphs). Designer: Execute. No open questions.
why: `autoReplaceSvg: 'nest'` keeps the previous SVG when React reuses an `<i>` and only changes its class. The labeled adds must show `fa-plus`.
scope: `app/src/pages/v2/V2View.tsx` gutter buttons. Owner: `rewrite-ledger/add-page-type-1.md`. Do not change `app/index.html`, the kit, or the icon classes.
steps:
1. Give each gutter button a stable `key` that differs between the resting set (`swap`, `top`, `bottom`, `disclose`) and the disclosed set (`add-main`, `add-skills`, `add-npcs`, `add-notes`, `rest`).
done when: Opening the add row shows `data-icon="plus"` on each labeled button’s SVG, and `data-icon="rotate-left"` on the exit. `./node_modules/.bin/tsc --noEmit -p app` exits 0.
depends on: T-145
open questions: none
deviations from design: none
result: Disclosed labeled buttons draw `data-icon="plus"`. The exit draws `rotate-left`. Other cards keep swap, up-to-line, down-to-line, and file-circle-plus. `tsc --noEmit -p app` exits 0.

### T-145: Disclose sheet adds from file-circle-plus
status: done
source: rewrite-ledger/add-page-type-1.md; rewrite-ledger/page-reorder.md, 2026-10-30 (Q1 every page type, each card; Q2 entry icon leaves; Q3 exit far right; Q4 `Click to Add New Pages` / `Nevermind`; Q5 add returns to resting; Q6 do not check the kit). Exit class named 2026-10-30: `primary`.
why: The resting gutter shows reorder and the labeled adds at once. The designer wants those adds, including **+ Notes**, behind one file-circle-plus button, with a catalog-style exit.
scope: `app/src/pages/v2/V2View.tsx` and `app/src/pages/v2/V2View.css`. Owner: `rewrite-ledger/add-page-type-1.md` (disclosure) and `rewrite-ledger/page-reorder.md` (reorder visibility). Do not change `PageType1.tsx`, `PageType2.tsx`, `PageType3.tsx`, `PageType4.tsx`, the sidebar, `CharacterRow.tsx`, insert/reorder helpers, or Save. Do not add `features/`. Do not add a route or persist-on-click.
steps:
1. In `V2View`, keep a per-card flag keyed by `page.pageID`. A card with no flag is resting. One card’s flag does not change another card. Type 1, 2, 3, and 4 cards all use this gutter.
2. Resting gutter: existing reorder buttons and omit rules, then `<i className="fa-solid fa-file-circle-plus">` inside a `.bottom-buttons` button with `margin-left: auto`. `data-tooltip-id="my-tooltip"` and `data-tooltip-content="Click to Add New Pages"`. No text label. Click sets this card disclosed and does not call an add helper. Do not mount the labeled adds.
3. Disclosed gutter: do not mount reorder or file-circle-plus. Mount the four labeled adds in today’s order, handlers, and chrome (`addPageAfter`, `addPageType2After`, `addPageType3After`, `addPageType4After`). After those, mount `fa-solid fa-rotate-left` as the last button. Tooltip `Never mind`. Class `primary`.
4. The rotate-left click clears this card’s flag only. It does not call `revertCharacter`.
5. Each labeled-add click runs today’s insert, then clears this card’s flag (the card that was clicked). The new page has a new `pageID` and starts resting.
6. Clear every flag when `isEditing` becomes false (Edit toggle, successful Save, sidebar Revert).
7. Hidden controls are absent from the tree. Do not leave them disabled or `visibility` hidden.
done when: `npx tsc --noEmit -p app` exits 0. Grep of `app/src/pages/v2/V2View.tsx` shows `fa-file-circle-plus`, `Click to Add New Pages`, `fa-rotate-left`, and `Never mind`. The exit button’s class is `primary`.
depends on: none
open questions: none
deviations from design: The exit button’s class is `primary`, named by the designer as the catalog revert.
result:
Each editing gutter rests on reorder plus `fa-file-circle-plus`. That icon discloses the four labeled adds and a far-right `primary` `fa-rotate-left` (tooltip `Never mind`, matching the catalog) for that card only. An add or that exit returns the card to resting. Leaving Edit clears the flags. `./node_modules/.bin/tsc --noEmit -p app` exits 0.

### T-143: Name the reason a notes stroke was refused
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: A notes stroke that the server refuses toasts **Save failed** whenever the body has no `message`. A scene over the 10 MB parser ceiling never reaches the route, and the response is HTML.
scope: `backend/common/interfaces/v2/page4/notesScene.ts` (the sentences); `backend/server/v2/edit/utilities/pageType4/savePage4Scene.ts`; `backend/server/v2/edit/editV2FieldController.ts`; unindexed `backend/server/vault.ts` (CORS order and one error middleware). Do not change `bodyParser.json({ limit: '10mb' })`. Do not change full Save’s `Notes sheet is limited to 100 MB` message. Do not change other field attributes. Do not add a route.
steps:
1. Export these sentences from `notesScene.ts`: over 100 MB `The notes sheet is over 100 MB, so this stroke was not saved.`; request over 10 MB `The notes sheet is larger than 10 MB, so this stroke was not saved.`; unreadable `The notes sheet could not be read, so this stroke was not saved.`; missing page `This notes sheet is not on the character, so the stroke was not saved.`; mint failed `The notes sheet could not be created, so this stroke was not saved.`
2. `savePage4Scene` returns which of those four write-refusals it is (the 10 MB sentence is not its job). Over the byte cap is the 100 MB sentence. A non-string, bad JSON, or a JSON value without an `elements` array is unreadable. `pageID` not finite, or `pageID > 0` with no matching type-4 row for this character, is the missing-page sentence. A bad `index` or a mint that does not return an id is the create sentence. Still do not call `savePages`. Still do not write on a refusal.
3. The `'page4Scene'` branch sends `{ success: false, message }` with that sentence. A non-string `value` uses the unreadable sentence.
4. In `vault.ts`, register `cors()` before `bodyParser.json`. Leave the limit string `'10mb'`. After the routes, add an error middleware. When `err.type === 'entity.too.large'` and `originalUrl` matches `/v2/edit/` plus an id plus `/field`, respond 413 JSON `{ success: false, message }` using the 10 MB sentence. Any other error calls `next(err)`.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`. `npx tsc --noEmit -p backend/common` exits 0. Grep `limit: '10mb'` in `vault.ts` is 1. Grep `Save failed` in `savePage4Scene.ts` is 0. Grep of the 10 MB sentence finds it in `notesScene.ts` and `vault.ts`.
depends on: none
open questions: none
deviations from design: Full Save’s unguarded `savePages` and its HTML 500 on `TextareaLimitError` are not this TODO. The designer named a notes stroke. The parser rejects the body before the attribute is known, so every oversized `/field` POST uses the notes sentence. Full Save’s 413 stays HTML. The 10 MB sentence text lives in `notesScene.ts`; `vault.ts` imports `NOTES_STROKE_OVER_REQUEST` instead of pasting it.
result: `savePage4Scene` returns the refusal sentence. The `'page4Scene'` branch sends it. `cors()` is registered before `bodyParser.json({ limit: '10mb' })`. An oversized `/v2/edit/:id/field` answers 413 JSON with `NOTES_STROKE_OVER_REQUEST`. `npx tsc --noEmit -p backend/common` exits 0. Server tsc reports only the missing `server-config`. Grep `limit: '10mb'` in `vault.ts` is 1. Grep `Save failed` in `savePage4Scene.ts` is 0.

### T-144: Keep the notes-stroke failure toast until it is dismissed
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: The stroke toast closes itself, and a request that never arrives still says **Save failed**.
scope: `app/src/pages/v2/hooks/characterHook.tsx` (`pumpNotes` only); `app/src/pages/v2/pageTypes/pageType4/PageType4.tsx` (the cap toast). Import the sentences from `@vault/common/interfaces/v2/page4/notesScene`. Do not change other `toast.error` calls. Do not set `autoClose` on `ToastContainer`.
steps:
1. Export `The notes sheet was not saved because the request did not reach the server.` from `notesScene.ts` if T-143 did not.
2. On a `'page4Scene'` failure, toast `data.message` when it is a string, otherwise the no-response sentence. Pass `{ autoClose: false }`.
3. In the stroke `catch`, toast `error.response.data.message` when it is a string, otherwise the no-response sentence. Pass `{ autoClose: false }`.
4. The client cap toast uses the 100 MB sentence and `{ autoClose: false }`.
done when: `npx tsc --noEmit -p app` exits 0. Grep `Save failed` in `pumpNotes` is 0. Grep `autoClose: false` finds the stroke toasts and the cap toast. Grep `Notes sheet is limited to 100 MB` in `PageType4.tsx` is 0.
depends on: T-143
open questions: none
deviations from design: none
result: `pumpNotes` toasts `data.message` or `NOTES_STROKE_NO_RESPONSE`, and the catch toasts `error.response.data.message` or that same sentence, both with `{ autoClose: false }`. The cap toast uses `NOTES_STROKE_OVER_CAP` with `{ autoClose: false }`. `npx tsc --noEmit -p app` exits 0. `Save failed` is absent from `pumpNotes`. `Notes sheet is limited to 100 MB` is absent from `PageType4.tsx`.

### T-141: Field-POST a notes stroke, and mint a new notes page
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: The owner’s finished strokes must persist without a full-character Save, including the first stroke on a sheet that **+ Notes** has only created locally.
scope: `backend/common/interfaces/v2/page1/viewPersist.ts` (`ViewPersistAttribute`); `backend/server/v2/edit/editV2FieldController.ts`; new writer under `backend/server/v2/edit/utilities/pageType4/`. Owner: the existing field POST (`quick-view-inputs.md`) and the type-4 persist slice (`page4-view.md`). Do not add a route. Do not call `savePages`. Do not change `bodyParser.json`. Do not change type-1, type-2, or type-3 field writes.
steps:
1. Add `'page4Scene'` to `ViewPersistAttribute` and to the controller allowlist. `value` is a string. Refuse any other shape with `{ success: false }` and no write.
2. Run the same byte and JSON checks as `notesScenesWithinCap` on that one string. On failure respond `{ message: 'Notes sheet is limited to 100 MB' }` with `success: false` and do not write.
3. When `pageID > 0`, update `v2Page4Notes.scene` only if `v2CharacterPages` has that id, this `characterID`, and `pageTypeID` 4. Success `{ success: true }`. No such row: `{ success: false }` and no write. Do not change `index`.
4. When `pageID <= 0`, require a numeric `index` (the page’s array index, `>= 0`). Insert `v2CharacterPages` (`pageTypeID` 4, that index, this `characterID`) and `v2Page4Notes` with the scene. Before the insert, `update v2CharacterPages set index = index + 1` for this character where `index >=` the new index. Fail closed when the insert returns no numeric `id > 0` (`{ success: false }`, no notes row). Success `{ success: true, pageID }` with that id. Do not insert on an empty string that the client should have skipped; if one arrives, still mint, because the client only sends a string that differs from the snapshot.
5. Owner check stays `getCharacterOwnerID` against `request.user?.id`. Unknown attribute still refuses with no write.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are the pre-existing missing `server-config`. Grep `page4Scene` finds the allowlist and the controller branch. Grep `savePages` in the new writer is 0.
depends on: none
open questions: none
deviations from design: A scene larger than the live `10mb` JSON limit never reaches this write until T-139. The check is still required for a bypass under that limit.
result: `'page4Scene'` is on the allowlist and in `editV2FieldController.ts`. `savePage4Scene.ts` updates an owned type-4 row or mints one, and does not call `savePages`. `npx tsc --noEmit -p backend/server` reports only the pre-existing missing `server-config`.

### T-142: Draw notes on the view and save each finished stroke
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: The notes board is play-time for the owner. The help button shows with the tool bar, and a new sheet is minted by the first stroke instead of waiting for Save.
scope: `app/src/pages/v2/pageTypes/pageType4/PageType4.tsx`; `app/src/pages/v2/pageTypes/pageType4/PageType4.css`; `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/hooks/updates/emptyPageType4.ts`; the v2 update thread that already carries `updateNotesScene` (`getV2Updates.ts`, `UpdateInterfaces.ts`). Owner: the notes card and the view field-POST hook. Do not persist from the **+ Notes** click. Do not POST types 1–3 while `isEditing`. Do not add `features/`. Do not change the pan hint.
steps:
1. Give a new blank type-4 page a client `key` that is not a stored column. `V2View` keys that card, and `PageType4` keys the editor, with the client key when present and otherwise `pageID`, plus the existing notes epoch. Replacing `pageID` after a mint keeps the key, so the editor does not remount.
2. `viewModeEnabled` is true only when `ownsThisCharacter` is false. An owned card has a class the hover rule can see (do not reuse `.view-edit` as that gate). On `.page-type-four` hover of an owned card, show `.App-toolbar` and `.undo-redo-buttons` as they show today, and show `.help-icon` with `display: flex`. Zoom, the hamburger, and the library trigger stay hidden. A non-owner never shows those controls.
3. After the cap accept, a finished stroke (`newElement`, `resizingElement`, `multiElement`, `selectedElementsAreBeingDragged`, and `editingTextElement` all clear) updates local `scene` for the owner whether or not Edit is on. Then POST `'page4Scene'` unless the viewer does not own the character or the string matches the snapshot. Send `index` (array index) when `pageID <= 0`. One POST in flight per card. When it returns, if the live scene differs, POST that latest string. On `{ success: true, pageID }`, replace the temp id on the live page and the snapshot and keep the client key. Patch the snapshot scene only when it is still the string that succeeded. Do not bump the notes epoch. Do not replace the live scene from the response. Failure toasts and leaves the canvas. The existing in-flight count keeps the sidebar spinner up.
4. Do not POST while Edit is on for any other attribute. Full Save still sends the scene.
done when: `npm run build` in `app/` exits 0, or fails only on the pre-existing missing `frontend-config`. Grep `viewModeEnabled={!isEditing}` in `PageType4.tsx` is 0. Grep `page4Scene` in `app/src/pages/v2` finds the POST. Grep `.help-icon` in `PageType4.css` finds the hover show.
depends on: T-141
open questions: none
deviations from design: none
result: An owned notes card is editable on the view. A finished stroke POSTs `page4Scene`, and the first stroke on a blank sheet sends the array index so the server can mint it. `.help-icon` shows on hover with the tool bar. `npm run build` in `app/` exits 0. `npx tsc --noEmit -p app` exits 0 after the last hook edit. Grep `viewModeEnabled={!isEditing}` in `PageType4.tsx` is 0.

### T-134: Add the Page4 contract and scene cap
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: Assemble, save, and the editor need one page shape and one byte cap. Page type 3 is already NPCs & Equipment, so this contract is type 4.
scope: `backend/common/interfaces/v2/pageTypes.ts` (`PageV2` union, new `Page4`); new `backend/common/interfaces/v2/page4/` for `NOTES_SCENE_MAX_BYTES` and the stored scene shape. Owner: v2 page-type contract (`rewrite-ledger/v2-page-type.md`). Do not edit `page3/` or `Page3`. Do not add `features/`. Do not import `@excalidraw/excalidraw` into `backend/common`.
steps:
1. Add `Page4`: `type: 4`, `pageID: number`, `scene: string`. Add it to the `PageV2` union beside `Page3`.
2. Export `NOTES_SCENE_MAX_BYTES = 100 * 1024 * 1024` from the page4 interface module.
3. Document the stored string in that module: `''`, or JSON `{ elements, files }` with deleted elements omitted and `files` limited to ids still referenced. No `appState`.
done when: `npm run build` in `app/` exits 0, or fails only on the pre-existing missing `frontend-config`. `npx tsc --noEmit -p backend/common` exits 0. Grep `100 * 1024 * 1024` under `app/` and `backend/` finds that expression only in the page4 interface module.
depends on: none
open questions: none
deviations from design: Type id is 4. The design notes assumed 3 from a ledger that had not yet recorded NPCs & Equipment.
result: Page4 is on the PageV2 union with `scene: string`. `NOTES_SCENE_MAX_BYTES` is `100 * 1024 * 1024` in `backend/common/interfaces/v2/page4/notesScene.ts` only. `npx tsc --noEmit -p backend/common` exits 0. `npm run build` in `app/` exits 0 when the gitignored `frontend-config` stub is present, and without it `tsc` reports only that missing module.

### T-135: Create the page-type-4 notes table on boot
status: done
source: rewrite-ledger/page4-view.md, rewrite-ledger/schema-on-boot.md, 2026-10-30
why: Save and assemble need `v2Page4Notes` before a type-4 row can persist. Boot DDL is the only migration path.
scope: unindexed `backend/server/db/ensureSchema.ts`; new unindexed `backend/server/v2/backupTables/page4.sql`. Do not change `page3.sql`. Do not insert `v2CharacterPages` rows. Do not add a migration package.
steps:
1. Add `backupTables/page4.sql` with `v2Page4Notes` (`id` serial primary key, `pageID` integer unique, `scene` text default `''`).
2. In `ensureSchema`, `CREATE TABLE IF NOT EXISTS` that table with the same columns. Safe to re-run.
3. Do not insert type-4 pages for existing characters.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep `v2Page4Notes` finds the table in `ensureSchema.ts` and `page4.sql`. Grep `v2Page4Notes` in `page3.sql` is 0.
depends on: T-134
open questions: none
deviations from design: none
result: `v2Page4Notes` is created in `ensureSchema.ts` and `backupTables/page4.sql` (`id`, unique `pageID`, `scene` text default `''`). Boot does not insert character pages. `page3.sql` has no `v2Page4Notes`. `npx tsc --noEmit -p backend/server` reports only the pre-existing missing `server-config`.

### T-136: Assemble, persist, delete, and create page type 4
status: done
source: rewrite-ledger/page4-view.md, rewrite-ledger/edit-character.md, rewrite-ledger/add-page-type-1.md, 2026-10-30
why: A type-4 page with no server case is a 404 on view and a silent no-op on Save. Create must insert the sheet the designer asked for, after the existing type-3 sheet.
scope: `backend/server/v2/view/assembleV2Character/assembleV2Character.ts` and new `utilities/pageType4/`; `backend/server/v2/edit/utilities/savePages.ts` and new `persistPageType4` / `pageType4/`; `backend/server/v2/edit/editV2CharacterController.ts`; `backend/server/v2/delete/utilities/deletePages.ts` and new `deletePagesUtilities/pageType4/`; `backend/server/v2/add/addV2CharacterController.ts` and new `add/pageType4/`. Copy the type-3 existence upsert (`pageID <= 0` always INSERT; fail closed when INSERT returns no `id > 0`). Do not add a route. Do not rewrite `query()`. Do not backfill existing characters. Do not change type-3 SQL.
steps:
1. Assemble `pageTypeID` 4 into `Page4`. Missing row yields `scene: ''`. `default` in the assemble switch stays `{ type: 404 }`.
2. `addPageType4` inserts one `v2Page4Notes` row for that `pageID`.
3. Create character inserts type 4 at index 3 after type 3 at index 2, then calls `addPageType4`. Leave the type-1, type-2, and type-3 inserts as they are.
4. `savePages` `case 4` updates `index` and upserts `scene` the way type 3 upserts its row. Check every type-4 `scene` before `savePages`: byte length `Buffer.byteLength(scene, 'utf8')` must be `<= NOTES_SCENE_MAX_BYTES`, and a non-empty string must be JSON with an `elements` array. On failure respond `{ message: 'Notes sheet is limited to 100 MB' }` with no `pages` key and do not call `savePages`.
5. After `savePages`, count `pageTypeID = 4` the same way as types 1, 2, and 3. A short stored count uses the existing `{ message: 'Could not save all sheets' }` with no `pages` key.
6. `deletePages` `case 4` deletes `v2Page4Notes` for that `pageID`. `default` stays success.
done when: `npx tsc --noEmit -p backend/server` exits 0, or the only errors are pre-existing. Grep `pageTypeID = 4` in `editV2CharacterController.ts` finds the count. Grep `case 4` finds a branch in assemble, `savePages`, and `deletePages`.
depends on: T-134, T-135
open questions: none
deviations from design: A scene larger than the live `10mb` JSON limit never reaches this check until T-139. The check is still required for a bypass under that limit.
result: Assemble, `savePages`, and `deletePages` each have `case 4`. Create inserts page type 4 at index 3 and calls `addPageType4`. The edit controller counts `pageTypeID = 4` and refuses an over-cap or unparseable scene with `Notes sheet is limited to 100 MB` before `savePages`. A direct check of that helper accepts `''` and `{elements}` and rejects bad JSON, a missing elements array, and a string past the cap.

### T-137: Thread type-4 updates and the + Notes gutter button
status: done
source: rewrite-ledger/page4-view.md, rewrite-ledger/add-page-type-1.md, 2026-10-30
why: The notes card and its add button have to land in the existing edit session. The rightmost add today is **+ NPCs & Equipment**.
scope: `app/src/pages/v2/hooks/updates/emptyPageType4.ts`; `pageType1Updates.ts` (`spliceBlankAfter` / `addPageType4After`); `getV2Updates.ts`; `hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/V2View.tsx`. Do not persist on click. Do not add a route or a dropdown. Do not put the button inside `PageType3.tsx` or the page-4 widget. Do not change the Gear Notes pane.
steps:
1. `emptyPageType4(pageID)` returns `{ type: 4, pageID, scene: '' }`. Temp `pageID` uses the existing min-over-all-pages helper (`pageID <= 0`).
2. Extend `spliceBlankAfter`’s blank union with `emptyPageType4`. `addPageType4After` splices that blank after `afterIndex`. Missing `afterIndex`: no-op.
3. `PageGutterUpdates` gains `addPageType4After`. `getV2Updates` returns it. `PageType4Updates` gains `updateNotesScene(pageID, scene)`, which replaces that page’s `scene` and returns a new character object. Thread it the way `PageType3Updates` is threaded.
4. `V2View` `case 4` renders the type-4 widget (T-138). Until that widget exists, the case may render an empty `.page.card.page-type-four` so the gutter still mounts. Do not use the `default` fragment for type 4.
5. Gutter, edit-only, on every card, right of **+ NPCs & Equipment**: `bottom-buttons add-page`, `fa-plus`, text `Notes`. Click calls `addPageType4After(index)`. No scroll. No tooltip. Do not set `margin-left: auto` on this button.
done when: `npm run build` in `app/` exits 0, or fails only on the pre-existing missing `frontend-config`. Grep `addPageType4After` finds the gutter handler and the update. In `V2View.tsx` the Notes button is after the NPCs & Equipment button.
depends on: T-134
open questions: none
deviations from design: none
result: `emptyPageType4` and `addPageType4After` splice `{ type: 4, pageID, scene: '' }` after the card. `updateNotesScene` is threaded beside the type-3 updates. In `V2View.tsx` the Notes button follows NPCs & Equipment. In the browser, Edit then + Notes raised the sheet count from 1 to 2.

### T-138: Mount Excalidraw on the notes card
status: done
source: rewrite-ledger/page4-view.md, 2026-10-30
why: The card has to enforce zoom, pan, the hover tool bar, view mode, and the 100 MB cap. Props on the published package do not do that alone.
scope: root `package.json` (dependency only); new `app/src/pages/v2/pageTypes/pageType4/` (`PageType4.tsx`, `PageType4.css`); `V2View.tsx` case 4; `characterHook.tsx` for a remount epoch only. Do not edit type-1, type-2, or type-3 widgets. Do not add `features/`. Do not add a scene route.
steps:
1. Install `@excalidraw/excalidraw@0.18.1`. Import its CSS from the package entry the install documents (`@excalidraw/excalidraw/index.css` if that file exists). If a direct import fails the app `tsc` because `window` is missing, load the component with `React.lazy` from the client only.
2. Root is `page card page-type-four`. The editor’s parent fills that box (`height: 100%`; the `.page` height is already 1036px). `theme="light"`. `aiEnabled={false}`. `viewModeEnabled={!isEditing}` from `EditingContext`. `UIOptions.canvasActions`: `loadScene: false`, `export: false`, `saveToActiveFile: false`, `saveAsImage: false`. No `WelcomeScreen` or `MainMenu` children.
3. `initialData` comes from `scene` once per mount (`''` means no elements and no files). App state on that load: `zoom.value` 1 and, for `''`, `scrollX` 0 and `scrollY` 0. Do not pass a new `initialData` on later renders.
4. Card `onWheelCapture` calls `preventDefault` and `stopPropagation`. `onScrollChange`: `updateScene` back to zoom 1 and the scroll captured at mount, with `captureUpdate` set so the snap-back is not an undo entry (0.18.1 `CaptureUpdateAction` if that export exists).
5. In `PageType4.css`, under `.page-type-four` only: hide `.zoom-actions`, `.main-menu-trigger`, and `.default-sidebar-trigger` always. Hide `.App-toolbar` and `.undo-redo-buttons` unless `.view-edit .page-type-four:hover`. Confirm those class names in the installed 0.18.1 CSS before using them. If a name is absent, stop and report. Do not hide `.App-toolbar` with the zoom rule.
6. Build the persisted JSON (drop `isDeleted`, drop unreferenced files). UTF-8 length via `TextEncoder`. If it would exceed `NOTES_SCENE_MAX_BYTES`, `toast.error('Notes sheet is limited to 100 MB')`, `updateScene` back to the last accepted elements and files, and do not call `updateNotesScene`. Measure when the gesture is finished (`newElement`, `resizingElement`, and `multiElement` are clear), not on every drag frame. `onPaste` returns false when the paste would exceed the cap. `onDuplicate` returns the previous elements in that case.
7. `characterHook` holds a number epoch. Increment it on load, on Revert, and after a successful full Save. Pass it to `PageType4` and set React `key` to `` `${pageID}:${epoch}` ``. Do not put the epoch in the saved scene.
done when: `npm run build` in `app/` exits 0, or fails only on the pre-existing missing `frontend-config`. Grep `@excalidraw/excalidraw` in root `package.json` shows `0.18.1`. Grep `zoom-actions` in `PageType4.css` finds a hide rule. Grep `NOTES_SCENE_MAX_BYTES` in `PageType4.tsx` finds the client check.
depends on: T-134, T-137
open questions: none
deviations from design: 0.18.1 has no `ui` or `setViewport`. Zoom and the tool bar are CSS. Pan and zoom snap back through `onScrollChange`. React 19's wheel listener is passive, so `onWheelCapture` cannot `preventDefault`; the card registers a non-passive capture listener. `updateScene` has no files field, so a rejected scene restores elements with `updateScene` (`CaptureUpdateAction.NEVER`) and files with `addFiles`. Measuring also waits until `selectedElementsAreBeingDragged` is clear, because a move does not set the three named gesture fields.
result: `@excalidraw/excalidraw` 0.18.1 fills `.page-type-four`. In Edit, the tool bar and undo are `display: none` until `.page-type-four` is hovered, then `display: block`. Zoom, the hamburger, and the library trigger stay hidden. View mode does not render the tool bar. A wheel over the card kept the zoom label at 100% and `scrollY` at 0.

### T-140: Index page-type-4 paths on existing L1 keys
status: done
source: rewrite-ledger/v2-page-type.md, rewrite-ledger/feature-index.md, 2026-10-30
why: New indexed files under view, edit, create, add-sheet, and delete have to land on the existing L1 keys in the same change. There is no “page type 4” objective.
scope: repository `00-START-HERE.yaml` `routing` adjacencies for view character sheet, edit character sheet, create character, add sheet page, and delete character. Do not add a user-objective key for page type 4 or notes sheet. Do not edit `unindexed`. Do not remove page-type-3 paths.
steps:
1. Add `app/src/pages/v2/pageTypes/pageType4/` beside the other view/edit adjacencies if that tree is not already covered by `app/src/pages/v2/`.
2. Add `backend/common/interfaces/v2/page4/`, `backend/server/v2/view/assembleV2Character/utilities/pageType4/`, `backend/server/v2/edit/utilities/pageType4/`, `backend/server/v2/add/pageType4/`, and `backend/server/v2/delete/utilities/deletePagesUtilities/pageType4/` on the same keys type 3 used.
3. Grep that file for a key line whose text is only `notes sheet` or `page type 4`. Expect zero.
done when: `00-START-HERE.yaml` lists each new tree above. That grep is zero.
depends on: T-136, T-137, T-138
open questions: none
deviations from design: none
result: `00-START-HERE.yaml` lists `page4/`, assemble `pageType4/`, edit `pageType4/`, add `pageType4/`, and delete `pageType4/` on the existing view, edit, create, add-sheet, and delete keys. `app/src/pages/v2/` already covers the widget. A key line whose text is only `notes sheet` or `page type 4` is absent.

### T-140: Make Quarter Mastering Size a printed S
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30. Designer answer: set all to S and show S.
why: `qm1`–`qm15` render a size input and default `size` to `''`. Carry’s printed-S slots render the stored size as text. Quarter Mastering joins that cell, and every one of those fifteen sizes is `'S'`.
scope: `PAGE3_DEFAULT_S_SLOTS` and a new `isQuarterMasteringSlot` in `backend/common/interfaces/v2/page3/page3Interfaces.ts`. `mapGear` in `backend/server/v2/view/assembleV2Character/utilities/pageType3/assemblePageType3.ts`. `savePageType3` in `backend/server/v2/edit/utilities/pageType3/savePageType3.ts`. `savePage3GearField` in `backend/server/v2/edit/utilities/pageType3/savePage3GearField.ts`. The page-3 boot function in unindexed `backend/server/db/ensureSchema.ts`. Owner: `rewrite-ledger/page3-view.md`. Boot patch pointer: `rewrite-ledger/schema-on-boot.md`. Leave `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` on the existing `isDefaultSSlot` branch. Leave `addPageType3.ts` on `isDefaultSSlot`. Do not edit `page3.sql`. Do not reorder `PAGE3_GEAR_SLOTS`. Do not change Tiny & Other, Carry, the container **S** rows, arrow rows, coinage, tracks, row height, or the textarea caps. Do not add `features/` or `shared/`.
steps:
1. Add `'qm1'` through `'qm15'` to `PAGE3_DEFAULT_S_SLOTS`. Add `isQuarterMasteringSlot(slot)` next to `isDefaultSSlot`. It is true only for those fifteen keys. Do not implement it as “every default-S slot”.
2. Leave `Gear.tsx` as it is. `isDefaultSSlot` already renders `<em className="page3-gear-label">{cell.size}</em>` and does not render a size input or call `persistPage3Gear` with `size`. Quarter Mastering rows are `{ slot, qm }` with no `arrow`. Do not hardcode the letter `S` in the JSX.
3. In `mapGear`, when `isQuarterMasteringSlot(slot)`, set `size` to `'S'`. A stored `''` or another string is not returned. Other slots keep `row.size ?? fallback.size`. A missing slot still comes from `emptyGearCell`, which follows `PAGE3_DEFAULT_S_SLOTS`.
4. In `savePageType3` and `savePage3GearField`, when `isQuarterMasteringSlot`, write `'S'`. A full-save `cell.size` and a field patch `size` are not stored for those slots. Item, flags, and **W** still save. Do not reject the `page3Gear` request. Leave the textarea cap checks in `savePageType3` as they are. Other slots, including Carry, still write the size they were given.
5. In `ensureSchema.ts`, after `v2Page3Gear` exists, run an idempotent update: `update v2Page3Gear set size = 'S' where slot in ('qm1','qm2','qm3','qm4','qm5','qm6','qm7','qm8','qm9','qm10','qm11','qm12','qm13','qm14','qm15') and size is distinct from 'S'`. Safe to re-run. Leave the `trimTextareaColumn` calls in place. Do not put that statement in `page3.sql`.
6. Leave the ledger edits from Order as they are.
done when: `PAGE3_DEFAULT_S_SLOTS` contains `qm1` and `qm15`, and `PAGE3_GEAR_SLOTS` still lists `qm15` before `tiny1`. `isQuarterMasteringSlot` is used by `assemblePageType3.ts`, `savePageType3.ts`, and `savePage3GearField.ts`. `Gear.tsx` still has one size `<input>`, inside the branch that is not `isDefaultSSlot`. `rg "qm1" backend/server/v2/backupTables/page3.sql` is 0. `rg "is distinct from 'S'" backend/server/db/ensureSchema.ts` is 1. `npm run build` in `app/`, `backend/common/`, and `backend/server/` each exits 0.
depends on: T-133 (done)
open questions: none
deviations from design: The design assumed a server allowlist that refuses a printed-S size POST. `page3Gear` accepts a `size` string up to 50 characters for every slot, and Carry still stores that string. These fifteen slots store `'S'` instead, so the rest of the gear patch still saves. Existing rows are updated from `ensureSchema.ts`, the same module as the contacts copy and the textarea trim. `page3.sql` is the table snapshot, not a data script. T-130’s rejected migration was about inserting new slot keys, which assemble already fills. T-134–T-139 are the textarea-cap work already on `main`, so this TODO is T-140. Step 2 left the size text as `cell.size`. The designer required the displayed letter S in that cell: `isQuarterMasteringSlot` draws `S` in the same `em`.
result: `qm1`–`qm15` are printed S. Assemble, full Save, and a gear field write store `'S'`. Boot sets existing rows to `'S'`. The Quarter Mastering size cell is Carry’s `em.page3-gear-label` and draws the letter S (`oldClaude`), including when the stored size is not S. Carry still draws `cell.size`. Tiny & Other keeps the size input. A rendered Gear has no Quarter Mastering size input (30 inputs: item and W), Carry has none (36), and Tiny & Other still has one (39). `npm run build` exits 0 in `app/`, `backend/common/`, and `backend/server/`.

### T-134: Put the textarea counter and known caps in @vault/common
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (Q3 default 1350, tighter caps stay, Contacts is the one replaced max, Q4 code points with newlines as 1, Q6 common area)
why: Front and server gates diverge if each counts UTF-16 or slices on its own. `@vault/common` is already imported by both.
scope: new `backend/common/textareaLimits.ts` (owner: `@vault/common`). No `app/src/shared/`. No `features/`. Do not change input caps (Current Emotions 25, description emotions 25, relationship `value` 500).
steps:
1. Export `TEXTAREA_DEFAULT_MAX = 1350`.
2. Export `textareaCharCount`: replace CRLF and lone CR with LF, then return the code-point length. Do not use `string.length`.
3. Export `trimTextarea(value, max)`: if `textareaCharCount(value) <= max`, return `value` unchanged; otherwise return the first `max` code points of the normalized string.
4. Export `holdTextareaScroll(element)`: set `scrollTop` and `scrollLeft` to 0.
5. Export named caps: attack notes 150, defense notes 150, `divineRelationship` 500, `generalSkillNotes` 1350, `combatSkillNotes` 1350, page-type-2 `abilities` 1350, page-type-2 `burdens` 1350, page-type-3 `contacts` 1350, page-type-3 `notes` 1350. Do not put v1 caps here (T-135). Do not set v1 `cvcharactermain.contacts` to 1350.
done when: `npx tsc -p backend/common` exits 0. A one-off node check of the built module (or `tsx`) shows `textareaCharCount('a\r\nb') === 3`, `textareaCharCount('😀') === 1`, `trimTextarea('abcd', 3) === 'abc'`, and `trimTextarea('ab', 3) === 'ab'`.
depends on: none
open questions: none
deviations from design: also exports `clampTextareaChange`, `isComposingInput`, and `TextareaLimitError` so the browser clamp and the server refusal share this file.
result:
`textareaLimits.ts` has `TEXTAREA_DEFAULT_MAX` 1350 and the named caps. `tsc -p backend/common` exits 0. tsx: `a\r\nb` counts 3, `😀` counts 1, `trimTextarea('abcd', 3)` is `abc`, `trimTextarea('ab', 3)` is `ab`.

### T-135: Read v1 textarea column caps; do not guess
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (Q3 specific limits override 1350)
why: v1 textarea columns are not in the repo. A guessed cap either rejects legal rows or writes past `varchar(n)`.
scope: `backend/common/textareaLimits.ts`. Columns: `cvcharactermain.contacts` (Allies, Contacts, & Assets — not the page-type-3 Contacts pane), `abilitiesone`, `abilitiestwo`, `abilitiesthree` (burdens), `generalnotes`; `cvarmor.armorbonus`; `cvshield.shieldbonus`; `weaponone`/`weapontwo`/`weaponthree`/`weaponfour` `bonus` and `traits`. Do not ALTER these columns.
steps:
1. Read `information_schema.columns.character_maximum_length` and `data_type` for each column. If Postgres is not reachable, stop this TODO and report that. Do not invent a number.
2. If `character_maximum_length` is set, add that named cap and leave the column type. If `data_type` is `text`, the cap is `TEXTAREA_DEFAULT_MAX` and the column stays `text`.
3. If weapon bonus or traits lengths differ by table, stop and report. Do not pick one.
done when: the new caps are exported from `textareaLimits.ts` and match the catalog query, or the TODO result says Postgres was unreachable and no v1 cap was added. `npx tsc -p backend/common` exits 0.
depends on: T-134
open questions: none unless the catalog cannot be read or weapon columns disagree
deviations from design: stopped at step 1. No column length was read and no v1 cap was added.
result:
No `server-config` and no reachable Postgres. No v1 cap was added. `tsc -p backend/common` exits 0.

### T-136: Trim stored textarea values to their caps
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (Q5 trim); rewrite-ledger/schema-on-boot.md
why: `text` columns can already hold more than 1350 characters, including page-type-3 Contacts after the row join. The boot script is the only migration path.
scope: unindexed `backend/server/db/ensureSchema.ts`. Use `trimTextarea` from `@vault/common/textareaLimits`. Do not add `node-pg-migrate`. Do not change column types. `v2Page3Basics.contacts` stays `text`.
steps:
1. For each known capped column (T-134 caps, plus T-135 caps when those exist), select rows whose `char_length` is over the cap, trim with `trimTextarea`, and update. Skip the statement when the table or column is absent. Re-running trims nothing.
2. Do not `ALTER` Contacts, notes, or the `varchar(150)` / `varchar(500)` columns.
done when: a second run of the new statements changes 0 rows. `npx tsc -p backend/server` exits 0. Grep of `ensureSchema.ts` shows no new `varchar(1350)`.
depends on: T-134. v1 columns also depend on T-135; if T-135 stopped because Postgres was unreachable, trim only the T-134 columns and say so in the result.
open questions: none
deviations from design: v1 columns were not trimmed because T-135 stopped. The second run was not executed; this environment has no Postgres.
result:
Boot trim selects `char_length` over the cap on the nine T-134 columns, writes `trimTextarea`, and skips a missing column. Grep of `ensureSchema.ts` for `varchar(1350)` is 0. `tsc -p backend/server` reports only the missing `server-config`.

### T-137: Refuse over-cap textarea writes
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (gates on the server; do not slice a new write)
why: `maxLength` is bypassable. `text` columns will store an over-cap string. Current Emotions already refuses an over-long field write.
scope: v2 `editV2FieldController.ts` for `generalSkillNotes`, `combatSkillNotes`, `page3Contacts`, and `page3Notes`; `saveAttacks.ts`; `saveDefenses.ts`; `saveFavor.ts`; `savePageType2.ts`; `savePageType3.ts` (`contacts`, `notes`). v1 `cultureNAssets.ts`; `abilityNBurdens.ts`; `pageThree/generalNotes.ts` (`generalnotes` only); `armorInfo.ts`; `shieldInfo.ts`; `weaponInfo.ts`; quick-edit `stringUpdates/assets.ts` and `stringUpdates/notes.ts`. Use `textareaCharCount` and the named caps. Do not change input writes. Do not slice the stored string in these handlers.
steps:
1. Before each of those writes, refuse when `textareaCharCount` is over that field’s cap.
2. Field POST and v1 quick-edit: `{ success: false }` and no write, same shape as an invalid `currentEmotions` write.
3. Full v2 Save: do not write the over-cap string. Respond with failure the same way a blocked Save already does (`message`, no success body).
4. v1 full edit: skip that textarea’s `UPDATE` and fail the edit response. Do not trim.
5. v1 checks wait until T-135 has their caps. Page-type-3 Contacts uses 1350 now.
done when: `npx tsc -p backend/server` exits 0. Grep shows `textareaCharCount` in each file in scope. A too-long `page3Contacts` field POST returns `{ success: false }` and does not change the row (manual or existing request path; say which).
depends on: T-134. v1 fields also depend on T-135.
open questions: none
deviations from design: v1 files in scope were not gated because T-135 stopped. `editV2CharacterController.ts` refuses before `savePages` and catches `TextareaLimitError`, because those saves run in parallel. `savePage3Contacts.ts` and `savePage3Notes.ts` throw the same error. The `page3Contacts` POST was not sent.
result:
`textareaCharCount` gates `editV2FieldController.ts`, `saveAttacks.ts`, `saveDefenses.ts`, `saveFavor.ts`, `savePageType2.ts`, and `savePageType3.ts`. Over-cap field POST returns `{ success: false, message: 'Text is too long' }` before the write. Full Save returns `{ message: 'Text is too long' }` before `savePages`. `tsc -p backend/server` reports only the missing `server-config`.

### T-138: Clamp textarea input to the field cap
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (front gate; same counter; after composition)
why: The browser `maxlength` count has disagreed across engines. The shared v1 control is used by fields whose caps are not all 1350.
scope: `app/src/components/textArea/TextArea.tsx` (add a `max` prop; do not hard-code 1350). Callers pass T-135 caps or omit `max` until T-135: `CharacteristicsDisplay.tsx`, `AbilitiesNBurdensDisplay.tsx`, `pageThree/components/GeneralInfo.tsx`. Raw textareas: v1 armor, shield, and weapon bonus/traits; v2 `Attacks.tsx`, `Defenses.tsx`, `Favor.tsx`, `GeneralSkills.tsx`, `CombatSkills.tsx`, `NotesPanes.tsx`, `pageType3/components/Contacts/Contacts.tsx`, `pageType3/components/Gear/Gear.tsx` Notes. Do not set `maxLength` on inputs.
steps:
1. Set `maxLength` to the field cap.
2. On change, if the event is composing, leave the value. When composition ends, or on a non-composing change, if `textareaCharCount` is over the cap, set the trimmed value from `trimTextarea`.
3. Page-type-3 Contacts and Gear Notes pass 1350. Attack and defense notes pass 150. `divineRelationship` passes 500. The four page-type-2 strings pass 1350. v1 textareas pass their T-135 cap; until that TODO lands they get no `maxLength`.
done when: the app package type-check exits 0. Grep shows `maxLength={1350}` on Contacts, Gear Notes, and the four page-type-2 textareas, `maxLength={150}` on attack and defense notes, `maxLength={500}` on Favor, and no new `maxLength` on an `<input>`.
depends on: T-134. v1 textareas also depend on T-135.
open questions: none
deviations from design: JSX uses `textareaCaps` (1350, 150, 500) instead of numeric `maxLength` literals, so the cap stays in one module. v1 callers omit `max`.
result:
Contacts, Gear Notes, and the four page-type-2 textareas use 1350. Attack and defense notes use 150. Favor uses 500. Shared v1 `TextArea` does not hard-code 1350. No new `maxLength` on an `<input>`. App `tsc` reports only the missing `frontend-config`. In the browser, Contacts keeps a composing 1351-code-point value, then trims to 1350 and keeps `😀`; attack notes clamp at 150.

### T-139: Clip every textarea at its box and do not scroll
status: done
source: rewrite-ledger/textarea-limits.md, 2026-10-30 (Q1 caret may enter hidden text; no scrolling; Q2 view clips; grow revised)
why: These controls either scroll inside a fixed box or grow with `field-sizing` / a wrapping view `p`. The box stays; the extra text stays; the viewport does not move.
scope: `app/src/components/textArea/TextArea.tsx` and `TextArea.css` (edit textarea and view `p.value`). v1 `ArmorWorkspace.css`, `ShieldWorkspace.css`, `WeaponWorkspace.css` (bonus/trait textarea and the view `p` in that shell). v2 `Attacks.css`, `Defenses.css`, `Favor.css` (notes `p` and textarea). `GeneralSkills.css` and `CombatSkills.css` (`.leftover-notes`). `NotesPanes.css` (view `p` and textarea). `pageType3/components/Contacts/Contacts.css`. `pageType3/components/Gear/Gear.css` (`.page3-notes` only). Do not change box heights, the 16-vs-19 or Contacts 18-vs-20 numbers, zebra, teal wash, Gear row overflow, or column types. Do not add `app/src/shared/`.
steps:
1. On every textarea in scope: `overflow: hidden`, `resize: none` if missing, and `onScroll` → `holdTextareaScroll`. Do not reject input when the text is taller than the box.
2. On the view `p` for the same string: `overflow: hidden` and `max-height` equal to that box so the `p` does not grow. Attack, defense, and Favor notes: `height` and `max-height` `calc(2 * 17.38px)`. Notes panes: `max-height` equal to the existing used min-height; do not edit the 16 or 19 numbers. Contacts: `max-height` equal to its existing min-height. Gear Notes: `max-height` equal to `calc(6 * 17.38px)`.
3. Delete `field-sizing: content` from both `.leftover-notes` rules. Keep `flex: 1` and `min-height: 0`.
done when: grep of `app/src` for `field-sizing` has 0 hits. Grep shows `holdTextareaScroll` on every textarea component listed in scope. The app package type-check exits 0.
depends on: T-134
open questions: none
deviations from design: none
result:
Grep of `app/src` for `field-sizing` is 0. `holdTextareaScroll` is on every textarea in scope. View `p` max-height matches the box. App `tsc` reports only the missing `frontend-config`. In the browser, those textareas stay at `scrollTop` 0 after a scroll event while the text is taller than the box, and the view `p` clips. Gear row overflow stays visible.

### T-133: Add a Carry row, a Tiny row, a Notes band, and calculated Coinage size
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Carry, Tiny & Other, and Notes each gain one row. The footnote leaves Notes for the bottom of the third column. The Coinage header does not sit on the cells under it, the coin rows are not striped, and Size is a typed string instead of the printed `100 coins = 1s` ratio.
scope: `rewrite-ledger/page3-view.md` (done in Order). `backend/common/interfaces/v2/page3/page3Interfaces.ts` (`PAGE3_GEAR_SLOTS`, `PAGE3_DEFAULT_S_SLOTS`). `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` and `Gear.css`. Do not edit Characteristics. Do not add `features/` or `shared/`. Do not reorder `PAGE3_GEAR_SLOTS`. Do not touch `page3.sql`, `ensureSchema.ts`, or the size columns. Do not POST Coinage Size. Do not write the ratio into a Carry slot.
steps:
1. Append `carry18` after `carry17` and `tiny13` after `tiny12` in `PAGE3_GEAR_SLOTS`. Add `carry18` to `PAGE3_DEFAULT_S_SLOTS`. Do not add `tiny13`.
2. Render `carry18` like `carry17` (item, printed **S**, both flags, **W**). Render `tiny13` like `tiny1` (item, size input, both flags, **W**).
3. Set the Notes textarea to `height: calc(6 * 17.38px)`. Leave `min-height: calc(2 * 17.38px)` and the zebra. Move `<p class="page3-footnote">` to the end of the third column, after `other4`.
4. Give `.page3-coinage-head` and each coin `span` one grid: `22px 28% 28% minmax(0, 1fr)`. **Coinage** `h2` spans the first two columns. **Size** and `100 coins = 1s` are `h2.minor-heading` (`oldClaude`, 10px, aligned to the bottom of the bar). Do not use an `h1` or `#323232`.
5. Stripe `.page3-coinage > span:nth-child(even)` `#f3f3f3`. Keep the count input transparent at rest. Leave the view-edit teal.
6. Replace each Size input with `<p class="character-value">`. Text is the row count divided by 100, from integer arithmetic: no space, lowercase `s`, drop a trailing `.0`, at most two decimals. `0` → `0s`, `1` → `0.01s`, `10` → `0.1s`, `99` → `0.99s`, `100` → `1s`, `150` → `1.5s`, `250` → `2.5s`. A negative count keeps the minus. Empty is `0`. Amount blur still sends the stored size strings unchanged.
done when: Carry has 18 printed-S rows ending at `carry18`. Tiny & Other has 13 rows ending at `tiny13`. Notes is six bands tall and has no footnote under it. The footnote is the last child of the third column. Coinage **Size** and `100 coins = 1s` sit on the size cell and the note. **cc** is gray, **sc** is white, **gc** is gray, **pc** is white. A count of 150 shows `1.5s` in `Kalam` and does not POST. `npm run build` in `app/` exits 0. `page3.sql` has no diff.
depends on: T-132
open questions: none
deviations: The size `p` margin is cleared and each coin row is a 17.38px track, so the paragraph does not grow the row. Notes is `border-box` with padding and border 0, so `calc(6 * 17.38px)` is the border box. Coinage `h2`s use that same 17.38px bar.
result: `carry18` is printed S. `tiny13` matches `tiny1`. Notes is 104.27px and the footnote is the last child of the third column. Coinage Size for 150 is `1.5s` in Kalam and is not an input. Size and `100 coins = 1s` share the size and note columns. cc and gc are `#f3f3f3`. `npm run build` exits 0. `page3.sql` has no diff.

### T-132: Move Notes under Carry and Coinage under Tiny & Other
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Notes renders at the bottom of the second column. Coinage renders in the third column, between the Held Bags and Other Containers. The designer moved Notes under Carry, and Coinage under Tiny & Other.
scope: the three `.page3-gear-col` stacks in `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` (the Notes heading, the Notes textarea, the footnote, and `.page3-coinage`). Owner: `rewrite-ledger/page3-view.md`. Do not edit `page3Interfaces.ts`, `page3.sql`, or `ensureSchema.ts`. Do not reorder `PAGE3_GEAR_SLOTS`. Do not rename a slot. Do not add or remove a row. Do not change tracks, row height, tooltips, Notes height, or coinage fields. Do not add `features/` or `shared/`.
steps:
1. In the first column, after `CARRY_ROWS`, render `<h2>Notes</h2>`, the Notes textarea, and the footnote. Leave the textarea class `character-value page3-notes` and its handlers.
2. In the second column, after `TINY_ROWS`, render the existing `.page3-coinage` block. Quarter Mastering and Tiny & Other stay above it. This column has no Notes heading, no Notes textarea, and no footnote.
3. In the third column, `OTHER_ROWS` follows `CONTAINER_ROWS`. No `.page3-coinage` between `midS6` and `other1`.
4. Leave Carry, the worn rows, the container rows, Quarter Mastering, and Tiny & Other where T-131 put them. Do not change a field inside Notes or Coinage.
done when: In `Gear.tsx`, the first `.page3-gear-col` contains `CARRY_ROWS` and then `page3-notes` and `page3-footnote`, and does not contain `page3-coinage`. The second `.page3-gear-col` contains `TINY_ROWS` and then `page3-coinage`, and does not contain `page3-notes`. The third `.page3-gear-col` contains `CONTAINER_ROWS` and then `OTHER_ROWS`, and does not contain `page3-coinage`. `PAGE3_GEAR_SLOTS` is unchanged. `rg "carry11|other4|qm15" backend/server/v2/backupTables/page3.sql` is 0. `npm run build` in `app/` exits 0.
depends on: T-131 (done)
open questions: none
deviations from design: none
result: Notes and the footnote follow Carry in the first column. Coinage follows Tiny & Other in the second column. Other Containers follows the Held Bags. Headless Chrome: the first column ends Notes and the footnote; the second ends Coinage; the third ends Other Containers and three arrows. A data row is 17.38px. Notes is 86.89px. `PAGE3_GEAR_SLOTS` and `page3.sql` are unchanged. `npm run build` in `app/` exits 0.

### T-131: Move Carry, the containers, and the right-hand sections
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Carry renders in the second column. Backpack, the Pouches, and the Held Bags render in the first. Quarter Mastering and Tiny & Other render in the third. The designer moved Carry under the worn rows, moved those container blocks to the third column, moved Quarter Mastering and Tiny & Other to the second, and put Other Containers at the bottom of the third column.
scope: the three `.page3-gear-col` stacks in `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` (`LEFT_ROWS`, `OTHER_ROWS`, `CARRY_ROWS`, `QM_ROWS`, `TINY_ROWS`, the Notes block, the footnote, and `.page3-coinage`). Owner: `rewrite-ledger/page3-view.md`. Do not edit `page3Interfaces.ts`, `page3.sql`, or `ensureSchema.ts`. Do not reorder `PAGE3_GEAR_SLOTS`. Do not rename a slot. Do not add or remove a row. Do not change tracks, row height, tooltips, Notes height, or coinage fields. Do not add `features/` or `shared/`.
steps:
1. First column, under `ColumnHead`: Head through R. Hand (`head`, `chest`, `coat`, `gloves`, `pants`, `shoes`, `armor`, `lHand`, `rHand`), then `<h2>Carry</h2>`, then `CARRY_ROWS` (`carryM4` through `carry17`, 17 printed-S rows). No backpack, pouch, held bag, Other Containers, Quarter Mastering, Tiny & Other, Notes, or Coinage in this column.
2. Second column, under `ColumnHead`: `<h2>Quarter Mastering</h2>`, `QM_ROWS` (`qm1`–`qm15`), `<h2>Tiny &amp; Other</h2>`, `TINY_ROWS` (`tiny1`–`tiny12`), `<h2>Notes</h2>`, the Notes textarea, then the footnote. No Carry. No Other Containers. No Coinage.
3. Third column, under `ColumnHead`: the container block in its current order (`backpack`, `leftS1`–`leftS9`, `pouch1`, `leftS10`, `leftS11`, `pouch2`, `leftS12`, `leftS13`, `pouch3`, `leftS14`, `leftS15`, `heldBag1`, `midS1`–`midS3`, `heldBag2`, `midS4`–`midS6`), then the existing `.page3-coinage` block, then `OTHER_ROWS` (`other1` bar **Other Containers**, `other2`, `other3`, `other4` arrows).
4. Leave each block’s fields as they are. Bars stay labels. Printed S stays text. Arrow rows stay the arrow only. Quarter Mastering numbers stay **1**–**15**. Do not split a block with `slice`.
done when: In `Gear.tsx`, the first `.page3-gear-col` contains `rHand` and then the Carry heading’s 17 rows, and does not contain `backpack`, `heldBag1`, `other1`, or `qm1`. The second `.page3-gear-col` contains `qm1` before `tiny1`, and the Notes heading after `tiny12`, and does not contain `carryM4` or `other1`. The third `.page3-gear-col` contains `backpack` before `page3-coinage`, and `other1` after `page3-coinage`. `PAGE3_GEAR_SLOTS` is unchanged. `rg "carry11|other4|qm15" backend/server/v2/backupTables/page3.sql` is 0. `npm run build` in `app/` exits 0.
depends on: T-130 (done)
open questions: none
deviations from design: The design notes put Other Containers at the top of the second column. The designer put it at the bottom of the third column. The container block still precedes Coinage, so Other Containers follows Coinage.
result: The first column is Head through R. Hand, then Carry’s 17 printed-S rows. The second column is Quarter Mastering, Tiny & Other, Notes, and the footnote. The third column is Backpack through the Held Bags, then Coinage, then Other Containers. Headless Chrome: those sections sit in that order; a data row is 17.38px; Notes is 86.89px. `PAGE3_GEAR_SLOTS` and `page3.sql` are unchanged. `npm run build` in `app/` exits 0.

### T-130: Move Held Bags, restack Carry, extend Quarter Mastering
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Held Bags render at the top of the middle column. Carry prints a strength label on ten rows. Quarter Mastering stops at `qm10`. The designer moved the bags to the first column, added one Other Containers row, set Carry to 17 printed-S rows with no strength label, and set Quarter Mastering to 15.
scope: `LEFT_ROWS`, the middle lists, and `RIGHT_ROWS` in `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx`; `PAGE3_GEAR_SLOTS` and `PAGE3_DEFAULT_S_SLOTS` in `backend/common/interfaces/v2/page3/page3Interfaces.ts`. Owner: `rewrite-ledger/page3-view.md`. Do not edit `page3.sql` or `ensureSchema.ts`. Do not add a migration. Do not rename `heldBag1`, `heldBag2`, `midS1`–`midS6`, or `carryM4`–`carryP5`. Do not move the **Carry**, **Notes**, **Quarter Mastering**, or **Tiny & Other** headings into another column. Do not change row height, tracks, or coinage. Do not add `features/` or `shared/`. Do not remove the `data-tooltip-id` / `data-tooltip-content` attributes on the arrow, the staff-snake head, the meditating head, or **W**.
steps:
1. Append the Held Bag block to `LEFT_ROWS` after `leftS15`, in this order: `heldBag1` (**Held Bag**, bar), `midS1`, `midS2`, `midS3`, `heldBag2` (**Held Bag**, bar), `midS4`, `midS5`, `midS6`. Leave those keys, the bars, and the printed **S** on `midS1`–`midS6`.
2. Above **Carry**, draw only `other1` (**Other Containers**, bar), `other2` (arrow), `other3` (arrow), and `other4` (arrow). `other4` matches `other2`: the arrow only, no size input, no size text, no size POST. It is not a bar and not printed **S**.
3. Do not set `carryStr` on any row. The strings **−4 Str** through **5 Str** must not render. Keep `carryM4`, `carryM3`, `carryM2`, `carryM1`, `carry0`, `carryP1`, `carryP2`, `carryP3`, `carryP4`, `carryP5` as printed **S**.
4. Under those ten, draw `carry11`–`carry17`. Add them to `PAGE3_GEAR_SLOTS` and to `PAGE3_DEFAULT_S_SLOTS`. Printed **S**. No strength label. Not an arrow. Not a bar.
5. Under **Quarter Mastering**, draw `qm1`–`qm15` with chrome numbers **1**–**15**, in order, before **Tiny & Other**. Add `qm11`–`qm15` to `PAGE3_GEAR_SLOTS`. Do not add them to `PAGE3_DEFAULT_S_SLOTS`. Same fields as `qm1`: number, item input, size input, both flags, **W**. **Tiny & Other** stays `tiny1`–`tiny12`.
6. Add `other4` to `PAGE3_GEAR_SLOTS`. Do not add it to `PAGE3_DEFAULT_S_SLOTS`. Do not insert rows by hand. Assemble, create, Save, and field POST already follow `PAGE3_GEAR_SLOTS`.
7. Do not split those groups with `slice(0, 11)` or `slice(0, 10)`. The **Carry** heading’s list is the 17 carry slots. The **Quarter Mastering** heading’s list is the 15 `qm` slots. Leave the existing tooltip attributes on the arrow and on the column-head snake, meditating image, and **W**.
done when: In `Gear.tsx`, `heldBag1` is after `leftS15`, and `Str` does not appear. `other4` is an arrow row and is not inside the first column. `carry11`–`carry17` and `qm11`–`qm15` are in `PAGE3_GEAR_SLOTS`. `carry11`–`carry17` are in `PAGE3_DEFAULT_S_SLOTS`. `other4`, `qm11`, `qm12`, `qm13`, `qm14`, and `qm15` are not. `rg "carry11|carry17|other4|qm15" backend/server/v2/backupTables/page3.sql` is 0. `npm run build` in `app/` exits 0.
depends on: T-125 (done), T-126 (done), T-128 (done)
open questions: none
deviations from design: The designer said to add a row to Other Containers and did not name its fields. It is an arrow row, `other4`, like `other2` and `other3`.
result: Both Held Bag bars and `midS1`–`midS6` follow `leftS15`. Above Carry the middle column is Other Containers plus `other2`, `other3`, and `other4` (arrow). Carry is 17 printed-S rows and has no strength label. Quarter Mastering is `qm1`–`qm15`. The arrow, snake, meditating, and W tooltips stay. The letters Str remain only inside the meditating tooltip “Does this item heal Stress?”. `page3.sql` is unchanged. `npm run build` in `app/` exits 0.

### T-129: Match Gear row height to the sheet band
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Gear data rows paint about 21.38px and the column head about 22px. A Relationships row and a Gear bar header are 17.38px. `min-height: 17.38px` does not cap a cell that also has `padding: 2px 1px` and an input `height: 17.38px`.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` only. Owner: `rewrite-ledger/page3-view.md`. Do not edit `Gear.tsx`, `Relationships.css`, `Contacts.css`, `View.css`, `index.css`, Notes height, coinage, or section `h2` text. Do not add `features/` or `shared/`. Do not remove the column head’s `background: #bdbdbd` or its `border-bottom: 1px solid whitesmoke`. Do not put a rest `background` back on `.page3-flag-box`. Leave its `border-radius: 3px` and its hover wash.
steps:
1. Set `.page3-gear-head` and `.page3-gear-row` to `box-sizing: border-box`, `height: 17.38px`, `min-height: 17.38px`, and `max-height: 17.38px`. The `min-height` must be that length, not `auto`, so the content size cannot raise the row. This includes bar headers. Do not set `grid-auto-rows` on `.page3-gear-col`. Do not set `overflow: hidden` on the head or the row.
2. Keep `padding: 2px 1px` on the cells that already have it, inside that box. Give the track cells and the item cell `height: 100%` and `min-height: 0` so they fill the row and do not grow it. Size, snake, meditating, and **W** stay centered on both axes. Type (Item) stays top-aligned. The left rules stay `border-left: 1px solid #bdbdbd` on those four tracks and still stop at a bar header and at Carry, Notes, Quarter Mastering, and Tiny & Other.
3. Inputs in the item cell, the Size cell, and **W** fill the cell: `height: 100%` and `min-height: 0`. Remove `height: 17.38px` from those inputs. The rule must beat `View.css` `.v2 :where(input.character-value:not(.border))` (`height: 1.2em`) and `.v2 :where(input.character-value:not(.border):placeholder-shown)` (`height: 17.38px`). `:where()` adds no specificity.
4. `.page3-gear-label` and `.page3-gear-chrome` inside the item cell and the Size cell must not keep `line-height: 17.38px`. Keep `font-size: 12px`. The line box must fit in the content box left by `padding: 2px 1px` inside 17.38px. Leave the bar label able to fill its 17.38px band.
5. Leave the meditating `img` at `width: 18px` and `height: 18px`. It may paint outside the head. Leave the check at `font-size: 20px`, `position: absolute`, `top: -4px`, `left: -4px`. Neither grows the row. `.page3-flag-box` stays 12×12, borderless, and centered in the track.
6. Do not change `.page3-notes` (`height: calc(5 * 17.38px)`), `.page3-coinage`, or `.page3-gear-col > h2` (margin only; no min-height). Do not remove `.page3-gear-head`’s `background` or `border-bottom`, and do not edit the flag box’s `border-radius` or hover rule.
done when: `Gear.css` sets `height: 17.38px` on `.page3-gear-head` and `.page3-gear-row`. `rg "grid-auto-rows" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` is 0. `rg "overflow: hidden" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` is 0. The item, Size, and **W** inputs do not set `height: 17.38px`. `.page3-notes` still has `height: calc(5 * 17.38px)`. The meditating `img` rule is still `width: 18px` and `height: 18px`. `.page3-flag-box` has no `border` declaration. `npm run build` in `app/` exits 0. Headless Chrome: a Gear data row and the column head are 17.38px border-box; a bar header is 17.38px; Notes is about `5 * 17.38` px; the image is 18×18; the flag box is 12×12 with no border.
depends on: T-127 (done)
open questions: none
deviations from design: none
result: The column head and each data row, including bar headers, are a 17.38px border-box. Inputs fill the cell and no longer set `height: 17.38px`. Item and Size labels use a 13.38px line box so they fit inside the padding. The meditating image stays 18×18 and paints outside the head. Headless Chrome: head, data row, empty row, and Backpack are 17.38px; a Relationships row is 17.38px; Notes is 86.89px; the flag box is 12×12 with no border.

### T-128: Add two Tiny & Other rows
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Tiny & Other is `tiny1`–`tiny10`. The designer asked for two more rows.
scope: `PAGE3_GEAR_SLOTS` in `backend/common/interfaces/v2/page3/page3Interfaces.ts`; `RIGHT_ROWS` in `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx`. Owner: `rewrite-ledger/page3-view.md`. Do not edit `page3.sql` or `ensureSchema.ts`. Do not add a migration. Do not mark the new slots printed **S**, arrow, or bar. Do not add `features/` or `shared/`.
steps:
1. Append `'tiny11'` and `'tiny12'` to `PAGE3_GEAR_SLOTS` after `'tiny10'`. Leave `PAGE3_DEFAULT_S_SLOTS` unchanged.
2. Append `{ slot: 'tiny11' }` and `{ slot: 'tiny12' }` to `RIGHT_ROWS` after `tiny10`, so they render under **Tiny & Other** with the same fields as `tiny1`: item input, size input, both flags, **W**.
3. Do not insert rows by hand. `emptyPage3Gear` and assemble already fill a slot that has no database row. `addPageType3` inserts every `PAGE3_GEAR_SLOTS` entry. Save and field POST already upsert by that list.
done when: `PAGE3_GEAR_SLOTS` and `RIGHT_ROWS` both contain `tiny11` and `tiny12`. `PAGE3_DEFAULT_S_SLOTS` does not. `rg "tiny11|tiny12" backend/server/v2/backupTables/page3.sql` is 0. `npm run build` in `app/` exits 0.
depends on: none
open questions: none
deviations from design: The column design did not include new rows. The designer added two Tiny & Other rows in the same reply.
result: `tiny11` and `tiny12` follow `tiny10` in `PAGE3_GEAR_SLOTS` and `RIGHT_ROWS`. They are not printed **S**. `page3.sql` has no match. They render under Tiny & Other with an item input, a size input, both flags, and **W**.

### T-127: Set Gear track width, centering, and left rules
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Size is 64px. Size, snake, meditating, and **W** sit on the top edge. Those four tracks have no `#bdbdbd` left rule.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css`. `GearFlag`’s caller in `Gear.tsx` only if the 12×12 box cannot both fill the track for the rule and stay a centered borderless box. Owner: `rewrite-ledger/page3-view.md`. Do not edit coinage, Notes height, the stack divider `#323232`, bar-header markup, or section `h2` text. Do not add `features/` or `shared/`.
steps:
1. Set `.page3-gear-col` tracks to `minmax(0, 1fr) 30px 18px 18px 28px`.
2. Center the contents of Size, snake, meditating, and **W** on both axes in the column head and in each data row. Leave Type (Item) top-aligned. The 12×12 flag box stays borderless and stays 12×12, centered in its track. The meditating image stays 18×18. The arrow gets no new size rule. Size and **W** text stay `text-align: center`.
3. `border-left: 1px solid #bdbdbd` on those four track cells in the column head and in each data row, inside the track (`border-box`). The rule is the track edge. Do not put it on the 12×12 box. Do not paint it on a bar row or on Carry, Notes, Quarter Mastering, or Tiny & Other.
done when: `Gear.css` has `30px 18px 18px 28px` and does not have `64px` in `.page3-gear-col`. `border-left: 1px solid #bdbdbd` applies to the Size cell, both flag tracks, and **W**, and to the matching head cells. `.page3-flag-box` has no `border` declaration. A bar row and `.page3-gear-col > h2` do not receive that rule. `npm run build` in `app/` exits 0.
depends on: T-125 (done), T-126 (done)
open questions: none
deviations from design: The design ran the four rules through bar headers and section `h2`s. The designer said to stop at the header.
result: Tracks are `minmax(0, 1fr) 30px 18px 18px 28px`. Size, snake, meditating, and **W** center on both axes in the column head and in each data row. Those cells have `border-left: 1px solid #bdbdbd`. Each flag sits in a track span because the 12×12 box stays borderless. Bar rows and section `h2`s do not get the rule. Headless Chrome: the tracks measure 30px, 18px, 18px, and 28px; the flag box is 12×12 with no border; Backpack, Carry, and Tiny & Other have no rule; the meditating image is 18×18.

### T-126: Drop the Size input on arrow rows
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Head through R. Hand, `other2`, and `other3` already draw the arrow in Size and still draw a size input after it.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` (the Size cell when `spec.arrow`). Owner: `rewrite-ledger/page3-view.md`. Do not edit schema, coinage, printed-S slots, bar headers, the Size track width, or rows without `arrow`. Do not add `features/` or `shared/`.
steps:
1. When `spec.arrow` is set, the Size cell is only `<i class="fa-solid fa-arrow-right-from-line">` inside `.page3-gear-size`. Slots: `head`, `chest`, `coat`, `gloves`, `pants`, `shoes`, `armor`, `lHand`, `rHand`, `other2`, `other3`. No size `input`, no `readOnly`, no `disabled`, no `character-value`, and no `cell.size` text. Do not call `updateGearCell` or `persistPage3Gear` for `size` from that cell.
2. Leave item, both flags, and **W** on those rows. Leave printed **S** as text. Leave coinage Size inputs. Leave every non-arrow size input. Leave the stored size column. Do not add a migration. Do not change the Size track width. Do not add a size rule for the arrow.
done when: In `Gear.tsx`, an `arrow` Size cell contains `fa-arrow-right-from-line` and does not contain `input` or `cell.size`. A non-arrow size path still has a size `input`. `isDefaultSSlot` still renders `cell.size` as text. `rg "fa-arrow-right-from-line" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` is at least 1, and that element is not inside `page3-gear-item`. `npm run build` in `app/` exits 0.
depends on: T-121 (done), T-125 (done)
open questions: none
deviations from design: none
result: The eleven arrow rows render only `fa-arrow-right-from-line` in Size. No size input, no size text, and no size POST. Printed S stays text. A non-arrow size input stays. The Size track stays 64px. Headless Chrome: the arrow cell has the icon and no input; a printed-S cell shows S; another row still has a size input; flags and W remain.

### T-125: Draw Gear bar headers as labels only
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: **Backpack**, **Pouch**, **held bag**, and **Other Containers** are gray bars and still render an item input, a size input, both flag boxes, and **W**.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` (`GearRow` when `spec.bar`); `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` (the bar label spans the five tracks). Owner: `rewrite-ledger/page3-view.md`. Do not edit schema, coinage, Notes, `ColumnHead`, the `h2` bars, or any row with `bar` unset. Do not add `features/` or `shared/`.
steps:
1. When `spec.bar` is set, render one row whose only content is `spec.label` (**Backpack**, **Pouch**, **held bag**, **Other Containers**). Slots: `backpack`, `pouch1`, `pouch2`, `pouch3`, `heldBag1`, `heldBag2`, `other1`. The label spans `grid-column: 1 / -1`. Keep `page3-gear-bar-row` (`#bdbdbd`) and the oldClaude 13px label. No `input`, no `textarea`, no `GearFlag`, no **W**, no arrow, no `character-value`. Do not render `cell.item`, `cell.size`, `cell.staffSnake`, `cell.meditating`, or `cell.w`.
2. Do not call `updateGearCell` or `persistPage3Gear` from that row. Leave the slot keys and any stored rows. Do not add a migration.
3. Leave every non-bar `GearRow` as it is, including Head through R. Hand, the Carry strength lines, the QM numbers, printed **S**, `other2`, and `other3`.
done when: In `Gear.tsx`, the `spec.bar` branch contains `spec.label` and does not contain `input`, `GearFlag`, or `cell.`. The non-bar path still has an item `input`. `backpack`, `pouch1`, `heldBag1`, and `other1` are still slot keys in `Gear.tsx`. `Gear.css` sets `grid-column: 1 / -1` on the bar label (or the bar row’s only child). `npm run build` in `app/` exits 0.
depends on: T-121 (done)
open questions: none
deviations from design: none
result: The seven bar rows render only `spec.label` across all five tracks. No item, size, flag, or W control, and no POST from that row. Headless Chrome: the Backpack bar is one oldClaude 13px label on `#bdbdbd` with `grid-column: 1 / -1` and no inputs; a Head row still has its fields and a printed-S row still shows S.

### T-124: Nest kit icons so unchecking a check does not throw
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Kit `db12ee03d1` replaces `<i class="fa-solid">` with `<svg class="svg-inline--fa">`. `GearFlag` and v2 Anointed render `fa-check` only while checked. Uncheck asks React to `removeChild` that `<i>`, which is no longer in the tree, and the router error page replaces the sheet.
scope: `app/index.html` (kit script). Owners of the checks: `rewrite-ledger/page3-view.md` (`GearFlag` in `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx`, placement in `Gear.css`) and `rewrite-ledger/edit-character.md` (Anointed in `app/src/pages/v2/pageTypes/pageType1/components/Favor/Favor.tsx`, placement in `Favor.css`). Do not add an icon package. Do not add `features/` or `shared/`. Do not edit kit `db12ee03d1` on fontawesome.com.
steps:
1. In `app/index.html`, before `https://kit.fontawesome.com/db12ee03d1.js`, set `window.FontAwesomeConfig = { autoReplaceSvg: 'nest' }` in a classic script (not `type="module"`). Leave the kit URL. Do not add `async` or `defer`.
2. Leave both conditionals: Gear `{checked && <i className="fa-solid fa-check">}` and Anointed `{anointed && <i className="fa-solid fa-check">}`. Do not add `checked` to Anointed’s class. Do not change Gear click-persist or Anointed’s edit-only click. Staff-snake, the arrow, and the meditating `<img>` stay as they are.
3. Leave the Gear rules that size `.page3-gear-head > strong i` and `.page3-gear-head > strong > svg.svg-inline--fa.fa-staff-snake`, and that place `.page3-flag-box i` and `.page3-flag-box > svg.svg-inline--fa.fa-check`. Leave `.favor-v2 .anointed-box i` (`font-size: 20px`, `position: absolute`, `top: -4px`). Do not add `left`. Do not add a selector that is only `svg` or only `.svg-inline--fa`. Do not set width or height on those svgs.
4. If headless Chrome shows the kit still replaces the `<i>` (no `<i>` left, svg is the child) or `parent.removeChild` on that `<i>` throws: nest did not fix it. Then always render the check `<i>` in `GearFlag` and in Anointed. Hide it unless the box is on. Gear hides with the existing `.checked` class. Anointed hides with a class that is not `checked`, so the black fill stays unused. `visibility: hidden` on both the `i` and `> svg.svg-inline--fa.fa-check`. Say so in the result.
done when: `app/index.html` sets `autoReplaceSvg` to `nest` before the kit script. `rg "fa-person-meditating" app/src/pages/v2/pageTypes/pageType3` is 0. `Gear.tsx` and `Favor.tsx` still contain `fa-solid fa-check`. Anointed’s class string does not contain `checked` unless step 4 ran and the result says so. `Gear.css` has no width or height on a selector that is only `svg` or only `.svg-inline--fa`. `npm run build` in `app/` exits 0. Headless Chrome with that config and kit `db12ee03d1`: a `fa-check` `<i>` remains an `i` with an svg inside; removing it does not throw; the Gear check’s positioned node is font-size 20px, position absolute, top -4px; the staff-snake `<i>` is font-size 12px; the meditating img is 18×18.
depends on: T-123 (done)
open questions: none
deviations from design: The design’s first proposal was to keep the check mounted and hide it, and to leave the kit replacing the `<i>`. The designer said to use whatever fixes the error, and to include Anointed. Nest lets the existing unmount succeed on both checkboxes. Step 4 is the keep-mounted fallback only if nest still throws.
result: `app/index.html` sets `autoReplaceSvg: 'nest'` before kit `db12ee03d1`. Headless Chrome: the check and staff-snake stay an `<i>` with an svg inside; removing the Gear check `<i>` and the Anointed `<i>` does not throw. Gear check `<i>` is 20px, absolute, top -4px; staff-snake `<i>` is 12px; meditating img is 18×18. Step 4 was not used.



### T-123: Keep staff-snake, the arrow, and the check as kit icons
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: The meditating head is an `<img>` of the Gear SVG. Staff-snake, the Size arrow, and the check are still `<i class="fa-solid">`. Kit `db12ee03d1` has `"method":"js"` and loads `pro.min.js`, so those `<i>` tags are replaced with `<svg class="svg-inline--fa">`. Gear.css sizes the head with `strong i` and places the check with `.page3-flag-box i`. Those selectors do not match the replacement, so the three kit icons lose the box the img still has.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css`. Owner: `rewrite-ledger/page3-view.md`. Do not edit `Gear.tsx` icon tags, `app/index.html`, `Favor.css`, or `index.css`. Do not add an img or an inlined svg for staff-snake, the arrow, or the check.
steps:
1. Leave `Gear.tsx` as it is: one `<img>` whose src is `person-meditating-solid-full.svg`; `<i class="fa-solid fa-staff-snake">`; `<i class="fa-solid fa-arrow-right-from-line">`; `<i class="fa-solid fa-check">`.
2. Make `.page3-gear-head > strong i { font-size: 12px }` also match `.page3-gear-head > strong > svg.svg-inline--fa.fa-staff-snake`. Same `font-size: 12px` only. Do not set width or height on that svg. Do not let this rule match the meditating img.
3. Make `.page3-flag-box i` (`font-size: 20px`, `position: absolute`, `top: -4px`, `left: -4px`) also match `.page3-flag-box > svg.svg-inline--fa.fa-check` with those same four declarations.
4. Do not add a size rule for the arrow. Do not add a selector that is only `svg` or only `.svg-inline--fa`. The meditating rule stays on `img`, 18×18. Do not change the five-track grid, printed S, arrow placement, or Notes zebra.
done when: `Gear.tsx` still has one `img` and still has `fa-staff-snake`, `fa-arrow-right-from-line`, and `fa-check`. `rg "fa-person-meditating" app/src/pages/v2/pageTypes/pageType3` is 0. `Gear.css` has `svg.svg-inline--fa.fa-staff-snake` and `svg.svg-inline--fa.fa-check`. `Gear.css` has no width or height on a selector that is only `svg` or only `.svg-inline--fa`. `npm run build` in `app/` exits 0.
depends on: T-121 (done)
open questions: none
deviations from design: none
result: Gear.css also matches the kit’s `svg.svg-inline--fa` for staff-snake (font-size 12px) and the check (font-size 20px, absolute, top -4px, left -4px). Gear.tsx tags are unchanged; the meditating head stays the 18×18 img. Headless Chrome with kit `db12ee03d1`: those three icons become svg; the arrow inherits 12px from `.page3-gear-chrome` and has no new size rule.

### T-121: Align Gear tracks, use the meditating SVG, and lock printed S
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: The three Gear stacks and the five cells in each row do not share a top edge. The two flag boxes are 12px flex items with `margin: 2px auto`, and the header icon tracks are 18px, so the boxes read as one checkbox column. The meditating head is `fa-person-meditating`, which the kit subset does not define. The arrow is inside the item cell. Printed S is a size input.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` (`ColumnHead`, `GearRow`, `LEFT_ROWS`, `MIDDLE_ROWS`); `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css`; existing `app/src/pages/v2/pageTypes/pageType3/components/Gear/assets/person-meditating-solid-full.svg`. Owner: `rewrite-ledger/page3-view.md`. Do not edit kit `db12ee03d1`, `app/index.html`, coinage inputs, slot order, or Notes height.
steps:
1. Set `.page3-gear-columns` to `align-items: start`. Each column’s first child stays `ColumnHead`. Leave **Quarter Mastering** after that head and before `qm1`. Do not move **Carry**, **Tiny & Other**, or **Notes**. Set `margin: 0` on the gear section `h2`.
2. Give each gear column one grid whose head and rows share five tracks: flexible Type (Item), Size, snake, meditating, **W**. `align-items: start` on those rows. Section `h2`, Notes, the footnote, and coinage span all five tracks. Snake and meditating tracks are equal. Each `GearFlag` is the only control in its track, top-aligned, centered across the track. Remove `margin: 2px auto` from `.page3-flag-box`. Keep the 12×12 borderless box, both flags on every row, and the existing click persist.
3. Replace the meditating `<i class="fa-solid fa-person-meditating">` with `<img alt="" src>` of `person-meditating-solid-full.svg`, filling that header track. Keep `fa-solid fa-staff-snake` centered in the snake track. Do not inline the SVG path. Do not add a second copy of the file.
4. On rows with `arrow: true` (`head` through `rHand`, `other2`, `other3`), render `fa-solid fa-arrow-right-from-line` inside the Size cell, not inside `.page3-gear-item`. Keep the size `<input>` in that cell after the arrow. One Size track width for the column, wide enough that the arrow is not clipped.
5. For `leftS1`–`leftS15`, `midS1`–`midS6`, and `carryM4`–`carryP5`, render `cell.size` as text. No `<input>`, no `readOnly`, no `disabled`, no `character-value`. Do not POST size from those cells. Leave the stored default `'S'`. Every other gear size input, and all four coinage Size inputs, stay.
done when: `rg "fa-person-meditating" app/src/pages/v2/pageTypes/pageType3` is 0 hits. `rg "person-meditating-solid-full" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` is at least 1. `rg "2px auto" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` is 0. `rg "readOnly|disabled" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.tsx` is 0. In `Gear.tsx` the `fa-arrow-right-from-line` element is not inside `page3-gear-item`. `npm run build` in `app/` exits 0.
depends on: none
open questions: none
deviations from design: none
result: Each gear column is a five-track grid and the three stacks use `align-items: start`. Snake and meditating are separate 18px tracks with 12px boxes. The meditating head is the Gear SVG. The arrow is in the Size cell. Printed-S slots render `cell.size` as text through `isDefaultSSlot`.

### T-122: Stripe Gear Notes and teal-hover Contacts and Notes
status: done
source: rewrite-ledger/page3-view.md, 2026-10-30
why: Gear Notes are a flat textarea. Contacts stripes do not turn teal on hover in plain view, because the zebra rule beats `index.css` `textarea:hover`. Edit and quick-edit solid fills would hide a new zebra.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` (`.page3-notes`); `app/src/pages/v2/pageTypes/pageType3/components/Contacts/Contacts.css` (the textarea). Owner: `rewrite-ledger/page3-view.md`. Do not change Contacts min-height, Gear Notes height, or `app/src/index.css`.
steps:
1. Paint `.page3-notes` with the Contacts zebra: `#fff` / `#f3f3f3`, 17.38px bands, `background-attachment: local`. Text stays 15px / line-height 1.2. Do not set the band to `1lh`. Do not change `min-height` or `height` on `.page3-notes`.
2. Plain view, both `.page3-contacts > textarea` and `.page3-notes`: rest is the unwashed zebra; `:hover` stacks `rgba(145, 181, 194, 0.35)` on the zebra.
3. `.view-edit` and `.view-quick-edit`, both textareas: rest wash `rgba(173, 216, 230, 0.35)` and hover `rgba(145, 181, 194, 0.35)`, each stacked on the zebra. These rules beat `index.css` solid `textarea:hover`, `.view-edit textarea`, and `.view-quick-edit textarea`. Stripes stay visible.
done when: `rg "repeating-linear-gradient" app/src/pages/v2/pageTypes/pageType3/components/Gear/Gear.css` matches `.page3-notes`. `Contacts.css` has a `:hover` wash that applies when `.view-edit` and `.view-quick-edit` are absent. `rg "1lh" app/src/pages/v2/pageTypes/pageType3` is 0. The Contacts `min-height` value is unchanged. `npm run build` in `app/` exits 0.
depends on: T-121
open questions: none
deviations from design: none
result: Gear Notes use the Contacts 17.38px zebra. Plain-view hover on Contacts and Notes stacks `rgba(145, 181, 194, 0.35)` on that zebra. Edit and quick-edit rest and hover washes stack on it. Contacts min-height and Notes height are unchanged.

### T-120: Add person-meditating to the Font Awesome kit subset
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design answer: Add)
why: The Gear meditating head is `fa-person-meditating`. Kit `db12ee03d1` loads a By Icon subset that defines `.fa-staff-snake` and does not define `.fa-person-meditating`.
scope: Font Awesome kit `db12ee03d1`, referenced by `app/index.html`. Owner of the icon name: `rewrite-ledger/page3-view.md`.
steps:
1. Add classic solid `person-meditating` to the kit’s By Icon subset and publish the kit.
2. Leave `Gear.tsx` `ColumnHead` on `fa-solid fa-person-meditating`.
done when: not executed.
depends on: T-108 (done)
open questions: none
deviations from design: superseded 2026-10-30 before execution. The meditating head is the Gear SVG (T-121).
result: Not executed. `page3-view.md` revised 2026-10-30: the head is `Gear/assets/person-meditating-solid-full.svg`. The kit was not changed.

### T-119: Wash the Contacts textarea when quick-edit locations are shown
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design answer: the stripes should still be visible)
why: Show Quick Edit puts `view-quick-edit` on `page-shell`. `index.css` paints `.view-quick-edit textarea` solid teal, and `.v2 .page3-contacts > textarea` paints the zebra with `!important` at higher specificity, so the Contacts box stays unhighlighted.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Contacts/Contacts.css` only. Owner: `rewrite-ledger/page3-view.md`. Do not change `index.css`, `NotesPanes.css`, `Contacts.tsx`, `V2View.tsx`, or relationship styles. Do not change min-height, zebra pitch, or the text line. Do not add a wrapper. Do not put `view-edit` on the view.
steps:
1. Copy the existing `.v2 .view-edit .page3-contacts > textarea` rest rule and its `:hover` rule, with `.view-quick-edit` in place of `.view-edit`. Rest wash `rgba(173, 216, 230, 0.35)` stacked on the same `repeating-linear-gradient` zebra (`#fff` / `#f3f3f3` at 17.38px). Hover wash `rgba(145, 181, 194, 0.35)` on that zebra. `background-color: transparent`, `background-attachment: local`, and the same `!important` as the edit rules.
2. Leave the toggle-off zebra (`.v2 .page3-contacts > textarea` with no teal layer) and the `.view-edit` rules in place.
done when: `Contacts.css` has `.v2 .view-quick-edit .page3-contacts > textarea` containing `rgba(173, 216, 230, 0.35)` and `repeating-linear-gradient`, and a `:hover` rule containing `rgba(145, 181, 194, 0.35)`. `.v2 .view-edit .page3-contacts > textarea` is still present. The toggle-off `.v2 .page3-contacts > textarea` rule has no `173, 216, 230`. `git diff` is empty for `index.css`, `NotesPanes.css`, `Contacts.tsx`, and `V2View.tsx`.
depends on: T-115 (done)
open questions: none
deviations from design: none
result: The Edit wash is copied onto `.v2 .view-quick-edit .page3-contacts > textarea` and its hover. Headless Chrome: toggle off is zebra only. With `view-quick-edit`, the background is the 0.35 teal gradient plus the zebra. Pixels: white band 226,241,246 and gray band 219,234,239.

### T-118: Run the R-column gray rules the full row
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design: no gaps in the gray borders for the R column)
why: The **R** cell paints `border-left` and `border-right` `1px solid #bdbdbd`, and that cell is `height: 100%` of a span with `padding: 2px 1px`. The rules stop at the padding, so each row shows a white or `#f3f3f3` gap.
scope: `app/src/pages/v2/pageTypes/pageType3/components/Relationships/Relationships.css` only. Owner: `rewrite-ledger/page3-view.md`. Do not change `Relationships.tsx`, `Contacts.css`, `PageType3.css`, `pageType3Updates.ts`, Gear, `DoubleColumn.css`, `NotesPanes.css`, `View.css`, or `index.css`. Do not change `PAGE3_RELATIONSHIP_CAP`. Do not add a border on the name cell, the **P** cell, or the header. Do not set `line-height: 17.38px`. Do not add `features/`.
steps:
1. Remove padding from `.page3-relationships-list>span`. Keep that span at `box-sizing: border-box`, `height: 17.38px`, and `min-height: 17.38px`.
2. Put `padding: 2px 1px` on `.page3-relationships-list>span>*`. That rule already sets `box-sizing: border-box`, `height: 100%`, and `min-height: 0`. With the span’s padding gone, `height: 100%` is the 17.38px border-box, so the existing `border-left` and `border-right` on `.page3-relationships-list>span>*:nth-child(2)` run the full row (stored, insert, and leftover). Keep those two declarations. Do not add `border-left` on `:nth-child(3)`.
3. Keep the `input.character-value` restatement (`height: 100%`, `min-height: 0`) so `View.css` filled `height: 1.2em` and placeholder `height: 17.38px` cannot change the row. Keep `background-clip: content-box` on the edit inputs so the teal stays off the rule.
done when: `.page3-relationships-list>span>*:nth-child(2)` still sets `border-left: 1px solid #bdbdbd` and `border-right: 1px solid #bdbdbd`. `padding: 2px 1px` appears on `span>*` and not on a `span` rule. The list `span` still has `height: 17.38px` and `min-height: 17.38px`, and `span>*` still has `min-height: 0`. No `border` declaration on `:nth-child(3)` or on `.page3-relationships-headers`. `git diff` for `Contacts.css`, `PageType3.css`, `Relationships.tsx`, and `pageType3Updates.ts` is empty.
depends on: T-114 (done)
open questions: none
deviations from design: Both rules stay on the **R** cell (`border-left` and `border-right` on `:nth-child(2)`), which is what `d64787b` already paints. The design snippet put `border-left` on children 2 and 3; a left border on **P** next to **R**’s `border-right` would be 2px. `height: 100%` stays. It is the full row once the span has no padding, and it still beats `View.css` `height: 1.2em`.
result: Span padding is gone. `padding: 2px 1px` is on `span>*`. Headless Chrome: row and **R** cell are both 17.38px, edge delta 0. Both `#bdbdbd` rules are continuous through four view rows (including a leftover `p`) and two edit rows. **P** `border-left` is 0.

### T-115: Make Contacts a play-time textarea
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design answer: Contacts yes)
why: Contacts is a view `p` until Edit, then a Save. The designer wants the textarea on the view, with blur saving the string. Edit stays local until Save.
scope: `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/edit/editV2FieldController.ts`; new `backend/server/v2/edit/utilities/pageType3/savePage3Contacts.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveViewField.ts` (the `Exclude` only); `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/pageTypes/pageType3/components/Contacts/Contacts.tsx`. Do not change `Contacts.css` metrics (T-114). Do not import `NotesPanes`. Do not add `features/`. Do not recreate `v2Page3Contacts`. Do not persist while `isEditing`. Do not add `/quickEdit`.
steps:
1. Allowlist `'page3Contacts'`. Value is `string`. The controller writes it before `saveViewField` and adds the attribute to that function's `Exclude`. `savePage3Contacts` upserts `v2Page3Basics.contacts` only: `insert into v2Page3Basics (pageID, contacts) values ($1, $2) on conflict (pageID) do update set contacts = excluded.contacts`. Do not set `notes` in that statement. `String(value ?? '')`. Success `{ success: true }`. Unknown attribute still refuses.
2. `persistPage3Contacts` copies `persistPage3Notes`: skip when editing, when the viewer does not own the character, or when the snapshot string matches. Patch `revertedCharacter` with `updateContacts`. Do not replace live `character` from the response. Toast on failure. In-flight spinner stays the existing one.
3. `Contacts.tsx`: always the `textarea.character-value` (`placeholder=" "`, `value`, `onChange` → `updateContacts`, `onBlur` → `persistPage3Contacts`). Remove the view `p` and the `EditingContext` branch. Zebra, min-height, and the `.view-edit` wash stay in CSS. Location highlight is `index.css` `.view-quick-edit textarea`. Do not add a highlight rule.
done when: `./node_modules/.bin/tsc --noEmit -p backend/common` succeeds. `./node_modules/.bin/tsc --noEmit -p app` reports only the missing `frontend-config`. `Contacts.tsx` has no `<p` and no `EditingContext`. `savePage3Contacts` sets `contacts` and does not set `notes`. Grep `page3Contacts` in `viewPersist.ts` and `editV2FieldController.ts` is present. Grep `/quickEdit` under `pageType3/` is 0.
depends on: T-113 (done). Independent of T-114.
open questions: none
deviations from design: none
result: Contacts is always a `textarea`. Blur POSTs `'page3Contacts'`. `savePage3Contacts` upserts `contacts` only. Edit skips the POST.

### T-116: Make the relationship name and R play-time
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design answers: **R** and **P**; then the name too)
why: **P** already blur-saves on the view. The name and **R** are inputs only while editing. The designer named all three.
scope: `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/edit/editV2FieldController.ts`; new `backend/server/v2/edit/utilities/pageType3/savePage3RelationshipValue.ts`; new `savePage3RelationshipR.ts`; `saveViewField.ts` (`Exclude` only); `app/src/pages/v2/hooks/characterHook.tsx`; `getV2Updates.ts`; `UpdateInterfaces.ts`; `app/src/pages/v2/pageTypes/pageType3/components/Relationships/Relationships.tsx`. Do not change `Relationships.css` metrics (T-114). Do not change insert visibility (T-117). Do not add a delete attribute here. Do not persist while `isEditing`. Do not add `/quickEdit`. Do not add `features/`.
steps:
1. `'page3RelationshipValue'` is `{ id: number, value: string }`. Refuse unless `id > 0`, `value` is a string, and `value.length <= 500`. `update v2Page3Relationships set value = $1 where id = $2 and pageID = $3`. `'page3RelationshipR'` is `{ id: number, r: SkillNumber }`. Refuse unless `id > 0` and `r` is a SkillNumber. `update ... set r = $1` with `''` stored as null. Copy `savePage3RelationshipP`. Both return `{ success: true }`. Add both attributes to the `saveViewField` `Exclude`. Handle them in the controller before `saveViewField`.
2. `persistPage3RelationshipValue` and `persistPage3RelationshipR` copy `persistPage3RelationshipP`: skip when editing, when not owner, when the snapshot row is missing, or when that cell already matches. Patch that cell on the snapshot only. Do not replace live `character` from the response.
3. `Relationships.tsx`: the name and **R** are `input.character-value` on the view and in Edit (same mount as **P**). `onChange` stays `updateRelationship`. `onBlur` persists when `row.id` is set. **P**'s handlers stay. `showInsert` stays `isEditing && leftover > -1`.
done when: `./node_modules/.bin/tsc --noEmit -p backend/common` succeeds. App `tsc` reports only the missing `frontend-config`. The name input and the **R** input in `Relationships.tsx` are outside an `isEditing` ternary. `showInsert` still requires `isEditing`. Grep `page3RelationshipValue` and `page3RelationshipR` in the controller is present. Grep `/quickEdit` under `pageType3/` is 0.
depends on: T-113 (done). Independent of T-114 and T-115.
open questions: none
deviations from design: `showInsert` no longer reads `isEditing`. T-117 changed that in the same Execute.
result: Name and **R** are inputs on the view. Blur POSTs `'page3RelationshipValue'` and `'page3RelationshipR'` when `id > 0`. **P** is unchanged.

### T-117: Insert and clear a relationship on the view
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (Design answer: view insert and clear-to-remove; name is a view input)
why: The insert row is edit-only, so the view cannot add a relationship. Clearing the last stored field removes the row locally, and the input unmounts before a blur POST. A new row's `id` is 0, so the next full Save would drop the persisted row and insert a duplicate.
scope: `viewPersist.ts`; `editV2FieldController.ts`; new `savePage3RelationshipInsert.ts`; new `savePage3RelationshipDelete.ts`; `saveViewField.ts` (`Exclude` only); `characterHook.tsx`; `getV2Updates.ts`; `UpdateInterfaces.ts`; `pageType3Updates.ts` only if a helper is required to set an `id` by `key`; `Relationships.tsx`. Do not replace the whole relationship list on a cell blur. Do not change row metrics (T-114). Do not persist while `isEditing`. Do not add `/quickEdit`. Do not add `features/`.
steps:
1. `'page3RelationshipInsert'` value is `{ value: string, r: SkillNumber, p: SkillNumber }`. Refuse when `value`, `r`, and `p` are all empty, when `value` is not a string or `value.length > 500`, or when `r` or `p` is not a SkillNumber. `insert into v2Page3Relationships (pageID, value, r, p, index) values (...) returning id`. `index` is the current row count for that `pageID`. `''` numbers store as null. Success `{ success: true, id }` with `id > 0`. No id → `{ success: false }`.
2. `'page3RelationshipDelete'` value is `{ id: number }`. Refuse unless `id > 0`. `delete from v2Page3Relationships where id = $1 and pageID = $2`. Success `{ success: true }`.
3. `persistPage3RelationshipInsert(pageID, row)` skips when editing, when not owner, or when `value`, `r`, and `p` are all empty. On success, set `id` on the live row with that client `key` and on the snapshot copy of that row. Keep `key`. Write the snapshot cell values from the posted payload. If the live row's `value` / `r` / `p` then differ, POST `'page3RelationshipValue'` / `'page3RelationshipR'` / `'page3RelationshipP'` for the cells that differ. If the live row with that `key` is already gone, POST `'page3RelationshipDelete'` for the returned `id`.
4. `persistPage3RelationshipDelete` skips when editing, when not owner, or when `id` is missing. On success, drop that `id` from the snapshot. Live state is already updated by `updateRelationship`.
5. `Relationships.tsx`: `showInsert` is `rows.length < 18` in both modes. `leftover` is `18 - length - (showInsert ? 1 : 0)`. The insert row's name, **R**, and **P** are inputs. Blur of any of them, when any stored field is non-empty, calls `insertRelationship` and `persistPage3RelationshipInsert`. When `updateRelationship` removes a row with `id > 0`, call `persistPage3RelationshipDelete` from that change, not from blur.
done when: `./node_modules/.bin/tsc --noEmit -p backend/common` succeeds. App `tsc` reports only the missing `frontend-config`. `Relationships.tsx` `showInsert` does not read `isEditing`. Insert SQL contains `returning id`. Delete SQL names `v2Page3Relationships`. Grep `/quickEdit` under `pageType3/` is 0.
depends on: T-116
open questions: none
deviations from design: none
result: The insert row shows while `length < 18`. Insert SQL `returning id` merges onto the live row and the snapshot. Clearing the last stored field POSTs `'page3RelationshipDelete'`.

### T-114: Align Contacts and Relationships to the Abilities row; 15px above Gear
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (band matches band; text line matches text line; 15px above the Gear heading)
why: Contacts bands are 17.38px and the text line is already 15px / 1.2. Each Relationships row is that 17.38px content plus `padding: 2px 1px`, so the columns do not line up. The double column sits flush on the Gear heading.
scope: view/edit adjacency `app/src/pages/v2/pageTypes/pageType3/PageType3.css`; `app/src/pages/v2/pageTypes/pageType3/components/Contacts/Contacts.css`; `app/src/pages/v2/pageTypes/pageType3/components/Relationships/Relationships.css`. Do not change `DoubleColumn.css`, `NotesPanes.css`, `View.css`, `index.css`, Gear, stores, or JSX unless a selector cannot reach the row. Do not add `features/`. Do not set `line-height: 17.38px` on the Contacts pane or on relationship value text. Do not add `field-sizing`.
steps:
1. Relationships list row (`span`): `box-sizing: border-box`, `height` and `min-height` `17.38px`. Keep `padding: 2px 1px` inside that box so the painted row is 17.38px, not 17.38px plus padding. `p` and `input` in the row keep `font-size: 15px` and `line-height: 1.2`. Override `span > *` `min-height: 17.38px` and the `index.css` `p` `min-height: 17.38px` on these rows (`min-height: 0` is enough) so the child cannot grow the span. Do not edit `index.css`. Restate height on `input.character-value` so `View.css` filled `height: 1.2em` and placeholder `17.38px` cannot change the row. Same row border-box in view and in edit, including leftover and insert rows.
2. Contacts pane: keep the 17.38px zebra (white first) and `min-height: calc(18 * 17.38px)` on the mounted control. T-115 removes the view `p`; the zebra and min-height then apply to the `textarea`. Leave the text line at `font-size: 15px` and `line-height: 1.2`. Do not add a `line-height` that equals the band.
3. One shared border-box on `.page3-contacts > h1` and on `.page3-relationships-headers > h1`: `box-sizing: border-box`, `height` and `min-height` `calc(16px + 8px)` (`.v2 h1` content `min-height: 16px` plus its `padding: 4px` top and bottom; that padding stays and sits inside the box). `line-height: 16px` on those `h1`s. `.page3-relationships-headers` is that same height so the flex row does not add a second bar. Contacts keeps `font-size: 13px` and `white-space: nowrap` inside that bar. Row 1 of each column then starts on the same line, and 18 relationship rows cover the same vertical span as the Contacts pane.
4. `.page-type-three .double-column { margin-bottom: 15px; }`. That space is above the Gear `h1`. Do not set `gap` or `margin` on shared `DoubleColumn.css`. Do not change Gear row heights.
done when: `Relationships.css` sets the list `span` to `height: 17.38px` and `min-height: 17.38px`, and sets `span > *` `min-height: 0`. A page-type-3 stylesheet sets `.page3-contacts > h1` and `.page3-relationships-headers > h1` to `height: calc(16px + 8px)`. `Contacts.css` still has pitch `17.38px` and does not set `line-height: 17.38px`. `PageType3.css` sets `.page-type-three .double-column` `margin-bottom: 15px`. `DoubleColumn.css` has no `15px`. `NotesPanes.css` is unchanged (`git diff` empty for that file). No new store or attribute.
depends on: T-113 (done)
open questions: none
deviations from design: Header bar is `calc(16px + 8px)`, taken from `.v2 h1` `min-height: 16px` and `padding: 4px`. The designer named row alignment, not a new header pixel.
result: Relationship rows are a 17.38px border-box with padding inside. Header bars share `calc(16px + 8px)`. `.page-type-three .double-column` has `margin-bottom: 15px`.

### T-113: Replace the Contacts list with one Abilities-style text box
status: done
source: rewrite-ledger/page3-view.md, 2026-10-28 (follow Abilities; height 18 × 17.38; join existing rows)
why: Contacts, Allies, Mentors, & Enemies is an 18-row play-time list. The designer wants one Save-only text box, the same family as Abilities, as tall as the Relationships line count, with existing rows joined into that string.
scope: page-type-3 owner `rewrite-ledger/page3-view.md` (already revised). Store: `backend/common/interfaces/v2/pageTypes.ts` (`Page3.contacts`); `backend/common/interfaces/v2/page3/page3Interfaces.ts` (drop `Page3Contact`); `backend/common/interfaces/v2/page1/viewPersist.ts` (drop `'page3Contacts'` and `Page3Contact[]`). Boot: unindexed `backend/server/db/ensureSchema.ts`; `backend/server/v2/backupTables/page3.sql`. View: `backend/server/v2/view/assembleV2Character/utilities/pageType3/assemblePageType3.ts`. Edit: `backend/server/v2/edit/utilities/pageType3/savePageType3.ts`; delete `savePage3Contacts.ts`; `backend/server/v2/edit/editV2FieldController.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveViewField.ts` (drop `page3Contacts` from the `Exclude`). Delete: `backend/server/v2/delete/utilities/deletePagesUtilities/pageType3/deletePageType3.ts`. App: `app/src/pages/v2/hooks/updates/emptyPageType3.ts`; `pageType3Updates.ts`; `getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/pageTypes/pageType3/components/Contacts/Contacts.tsx` and `Contacts.css`. Do not change Relationships, Gear, `addPageType3.ts` (basics INSERT lists `pageID` only; column default `''` covers it), gutter, page type 1, or page type 2. Do not import `NotesPanes`. Do not add `features/`. Do not add a field-POST attribute for this string.
steps:
1. `v2Page3Basics.contacts text` default `''`. In `ensureSchema`, `ADD COLUMN IF NOT EXISTS` after the basics table exists. If `v2page3contacts` exists: insert a basics row for any `pageID` that has contact rows and no basics row; `UPDATE` `contacts` from `string_agg(value, E'\n' ORDER BY index, id)` of rows where `value` is not null and `value <> ''`, only where `contacts` is null or `''`; then `DROP TABLE v2page3contacts`. Skip the copy when the table is already gone. Fail closed if the `contacts` column is missing. Remove `v2Page3Contacts` from `createPageType3Tables` and from the fail-closed table list. Do not recreate the table. Match `backupTables/page3.sql` to that end state (basics has `contacts text`; no contacts table).
2. `Page3.contacts` is `string`. Delete `Page3Contact`. Assemble reads `basics.contacts` (empty → `''`) and stops querying `v2Page3Contacts`. `emptyPageType3` uses `contacts: ''`. `savePageType3` writes `contacts` on the basics upsert and does not call `savePage3Contacts`. Delete `savePage3Contacts.ts`. `deletePageType3` no longer deletes that table.
3. Remove `'page3Contacts'` from `ViewPersistAttribute`, `ViewPersistValue`, the field-controller allowlist, `isPage3ContactsPayload`, and the `saveViewField` `Exclude`. Delete `persistPage3Contacts` and its `characterHook` / `getV2Updates` wiring (`insertContact` / `updateContact` blur and empty-row posts, the `page3Contacts` switch arms). Unknown attribute still refuses.
4. Replace `insertContact` / `updateContact` / `applyPage3ContactIds` / `PAGE3_CONTACT_CAP` with `updateContacts(character, pageID, value: string)` (same shape as `updateNotes`). `PageType3Updates.updateContacts(pageID, value)`. No persist call from that writer.
5. `Contacts.tsx`: keep the `h1`. Under it, `EditingContext` — `textarea.character-value` while editing (`placeholder=" "`, `value`, `onChange` → `updateContacts`), `p.character-value` on the view. No `onBlur` POST. No `DisplaySingleArray`. CSS in `Contacts.css`: `min-height: calc(18 * 17.38px)` on the `p` and the `textarea`; `white-space: pre-wrap`; width 100%; box-sizing border-box. Zebra and edit wash copy the `NotesPanes.css` rules (white then `#f3f3f3` at 17.38px, first band white, `background-attachment: local`; rest wash `rgba(173, 216, 230, 0.35)`; hover wash `rgba(145, 181, 194, 0.35)`; `!important` so `.view-edit textarea` solid teal loses). Do not copy that file’s `height: calc(16 * 17.38px)` or `min-height: calc(19 * 17.38px)`. Do not add `field-sizing`. Drop the even-row input teal rules.
done when: `npx tsc --noEmit -p backend/common` succeeds. `npx tsc --noEmit -p app` reports only the pre-existing missing `frontend-config`. Grep under `app/` and `backend/` for `page3Contacts`, `v2Page3Contacts`, `Page3Contact`, `PAGE3_CONTACT_CAP`, `savePage3Contacts`, `insertContact`, `updateContact`, `persistPage3Contacts` is 0. Grep `DisplaySingleArray` under `app/src/pages/v2/pageTypes/pageType3/` is 0. `ensureSchema.ts` contains `string_agg` into `contacts` and `drop table` of the old contacts table. No database is required for the join check.
depends on: T-100–T-112 (done)
open questions: none
deviations from design: Copy-then-drop of `v2Page3Contacts` follows the currentEmotions patch (`schema-on-boot.md`): one store after the join. The 18 × 17.38 box is the line count from the design answer. Relationship spans also have `padding: 2px 1px`, so this box is not the padded span’s border-box. No `field-sizing`; `edit-character.md` reserves that for the two page-type-2 discount notes. The boot SQL names the old table `v2page3contacts` (Postgres folds unquoted names). A case-sensitive grep for `v2Page3Contacts` is 0.
result: `Page3.contacts` is a string on `v2Page3Basics.contacts`. Boot copies non-empty child rows with newlines, then drops `v2page3contacts`. The pane is edit `textarea` / view `p`, min-height `calc(18 * 17.38px)`, zebra, and the Abilities wash. `'page3Contacts'` is gone. `savePage3Contacts.ts` is deleted.


### T-100: Add Page3 contract and union member
status: done
source: rewrite-ledger/page3-view.md, 2026-10-04
why: Assemble, persist, and the view switch need a `type: 3` payload. `PageV2` is `Page404Error | Page1 | Page2`.
scope: contracts `backend/common/interfaces/v2/pageTypes.ts`; new `backend/common/interfaces/v2/page3/` (Page3 stores, contact/relationship rows, gear slot keys and `PAGE3_GEAR_SLOTS`, coinage, notes). Do not change page-1 or page-2 interfaces. Do not add `features/`.
result: `Page3` is `type: 3` with contacts, relationships, keyed gear, coinage, notes. `PAGE3_GEAR_SLOTS` and `PAGE3_DEFAULT_S_SLOTS` export from `page3Interfaces.ts`. `PageV2` includes `Page3`. `tsc --noEmit -p backend/common` succeeds.
depends on: none
deviations from design: none

### T-101: Create page-type-3 tables on boot
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/schema-on-boot.md, 2026-10-04
why: Live postgres has no type-3 stores. Snapshot and `ensureSchema` must match.
scope: unindexed `backend/server/db/ensureSchema.ts`; new `backend/server/v2/backupTables/page3.sql`. Do not change `page1.sql` or `page2.sql`. Do not insert `v2CharacterPages` type-3 rows.
result: `page3.sql` and `createPageType3Tables` create `v2Page3Basics`, `v2Page3Contacts`, `v2Page3Relationships`, `v2Page3Gear`. Fail closed if any table is missing. `grep pageTypeID = 3` in `ensureSchema.ts` is 0.
depends on: T-100
deviations from design: none

### T-102: Assemble page type 3 and empty defaults
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/v2-page-type.md, 2026-10-04
why: `assembleV2Character` `default` returns `{ type: 404 }`. `getCharacterPages` already loads every `v2CharacterPages` row.
scope: view primary `backend/server/v2/view/assembleV2Character/assembleV2Character.ts` (`switch` only); new `backend/server/v2/view/assembleV2Character/utilities/pageType3/`; view adjacency `app/src/pages/v2/hooks/updates/emptyPageType3.ts`. Copy structure from `assemblePageType2` / `emptyPageType2`. Do not change `getCharacterName` (still first type-1).
result: `assemblePageType3` pads all `PAGE3_GEAR_SLOTS`. `assembleV2Character` has `case 3`. `emptyPageType3` matches that skeleton. `getCharacterName` still `pageTypeID = 1`.
depends on: T-100, T-101
deviations from design: none

### T-103: Insert one page-type-3 on Create character
status: done
source: rewrite-ledger/page3-view.md (Q1 type 3 at index 2), 2026-10-04
why: `addV2CharacterController` inserts type 1 at 0 and type 2 at 1. The “Add page type 3” comment is not approval; this TODO is.
scope: create primary `backend/server/v2/add/addV2CharacterController.ts`; new `backend/server/v2/add/pageType3/` (mirror `addPageType2`: insert default basics + one gear row per `PAGE3_GEAR_SLOTS`). Do not backfill existing characters. Do not change home slot limits.
result: Create inserts type 1 index 0, type 2 index 1, type 3 index 2. `addPageType3` writes basics + every gear slot with the default size set. `grep Add page type 3` in the controller is 0. No type-3 insert in `ensureSchema.ts`.
depends on: T-101
deviations from design: none

### T-104: Persist and delete page type 3; gate Save on type-3 count
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/add-page-type-1.md, 2026-10-04
why: `savePages` `default` is a no-op. `deletePages` `default` is true. The Save gate counts type 1 and type 2 only.
scope: edit primary `backend/server/v2/edit/utilities/savePages.ts`; new `backend/server/v2/edit/utilities/persistPageType3.ts` and `backend/server/v2/edit/utilities/pageType3/`; `backend/server/v2/edit/editV2CharacterController.ts` (count gate only); delete `backend/server/v2/delete/utilities/deletePages.ts`; new `backend/server/v2/delete/utilities/deletePagesUtilities/pageType3/`. Copy `persistPageType2` / `savePageType2` / `deletePageType2`. Reuse `backend/server/v2/add/pageType3/`. Do not rewrite `query()`. Do not change `/v2/edit/:characterID/field`.
result: `savePages` / `deletePages` have `case 3`. Basics and gear upsert. Contacts/relationships delete-not-in. Save refuses if stored type-1 or type-2 or type-3 count is short. `persistPageType3` throws if INSERT yields no `id > 0`.
depends on: T-100, T-101, T-103
deviations from design: none

### T-105: Thread pageType3Updates through the v2 hook
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/v2-page-type.md, 2026-10-04
why: `getV2Updates` returns type-1, type-2, and gutter. Type-3 cells have no local writers.
scope: view/edit adjacency `app/src/pages/v2/hooks/updates/pageType3Updates.ts`; `getV2Updates.ts`; `UpdateInterfaces.ts`; `characterHook.tsx`. Do not import v1. Do not add play-time persist attributes here (T-110).
result: `PageType3Updates` is on `V2UpdateFunctions`. `mapPage3` / find-by-`pageID` copy `mapPage2`. Caps 18 / 18. App tsc reports only the pre-existing missing `frontend-config`.
depends on: T-100
deviations from design: none

### T-106: Draw Contacts | Relationships
status: done
source: rewrite-ledger/page3-view.md, 2026-10-04
why: Type 3 has no widgets. Official blank page 3 starts with that pair.
scope: new `app/src/pages/v2/pageTypes/pageType3/` (`PageType3.tsx`, `PageType3.css`, Contacts / Relationships widgets). View adjacency `app/src/pages/v2/V2View.tsx` (`case 3` mount only; gutter is T-111). Reuse `doubleColumn` for this pair only. Do not add `features/`. Do not mount the wordmark.
result: `V2View` `case 3` mounts `PageType3`. Contacts `DisplaySingleArray` cap 18, `showInsert={true}`. Relationships page-local three-field rows. `grep bonfire-wordmark` / `19.38` / `DisplayTripleArray` under `pageType3/` are 0.
depends on: T-100, T-105
deviations from design: none

### T-107: Draw Gear three columns
status: done
source: rewrite-ledger/page3-view.md, 2026-10-04
why: Gear is the rest of official blank page 3. Fixed slots, not a v1 list.
scope: `app/src/pages/v2/pageTypes/pageType3/` Gear widgets. Do not change page type 1 or 2. Do not add `TripleColumn` under `pageTypes/components/`. Flag box look is T-108.
result: Left 28 / middle 21 / right 20 slots render. Chrome labels, `->`, `*`, Carry Str, QM numbers, coinage, Notes wrap/grow. `grep TripleColumn` and `Gear & Loot` under `pageType3/` are 0.
depends on: T-106
deviations from design: none

### T-108: Draw staff-snake and person-meditating flags without a border
status: done
source: rewrite-ledger/page3-view.md (Anointed minus border), 2026-10-04
why: Official blank uses bandage / heart columns. Designer named the FA icons and Anointed-without-border.
scope: `app/src/pages/v2/pageTypes/pageType3/` Gear flag cells and Gear header icons. Anointed analog is `Favor.tsx` / `Favor.css` (do not import Favor; do not reuse `.anointed-box`).
result: Header icons `fa-staff-snake` and `fa-person-meditating`. `.page3-flag-box` is 12×12, `fa-check` when true, teal / hover / checked-black. No `border` on that class. `grep anointed-box` under `pageType3/` is 0.
depends on: T-107
deviations from design: none

### T-109: Swap page-type-3 edit-only cells to controls
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/edit-character.md, 2026-10-04
why: Relationship name and **R** stay `p` on the view. Edit session must swap them without moving boxes.
scope: `app/src/pages/v2/pageTypes/pageType3/` Relationships (and any other edit-only stored cell). Do not change sidebar or Save POST. Play-time cells already inputs (T-106–T-107).
result: Relationship `value` and `r` swap to `character-value` inputs in `.view-edit`. Insert-on-blur / clear-to-remove, cap 18. P / Contacts / Gear stay inputs when `!isEditing`.
depends on: T-106
deviations from design: none

### T-110: Persist page-type-3 play-time fields
status: done
source: rewrite-ledger/page3-view.md; rewrite-ledger/quick-view-inputs.md, 2026-10-04
why: Named type-3 cells are view controls. Field POST must allowlist them in the same change. Contacts need id-merge like Current Emotions.
scope: `backend/common/interfaces/v2/page1/viewPersist.ts` (existing home of the allowlist); `backend/server/v2/edit/editV2FieldController.ts`; new writes under `backend/server/v2/edit/utilities/pageType3/`; `app/src/pages/v2/hooks/characterHook.tsx`; `getV2Updates.ts`; `UpdateInterfaces.ts`; `pageType3Updates.ts`; `pageType3` widgets. Same `inFlight` / `isViewSaving` / toast path as `persistViewField`. Do not persist while `isEditing`. Do not add `/quickEdit`. Do not add `features/`.
result: Allowlist `page3Contacts` (replace-all + `RETURNING id`, merge ids), `page3RelationshipP`, `page3Gear`, `page3Coinage`, `page3Notes`. Unknown attribute still `{ success: false }`. Flag click POSTs while `!isEditing`. `grep /quickEdit` under `pageType3/` is 0.
depends on: T-104, T-106, T-107, T-108
deviations from design: attributes live in `page1/viewPersist.ts` because type-2 notes already do.

### T-111: Add + NPCs & Equipment on every card gutter
status: done
source: rewrite-ledger/add-page-type-1.md; rewrite-ledger/page3-view.md (Q2 analog, Q3 multiples, Q14 exact label), 2026-10-04
why: Gutter has Main Info and Skills only. Type 3 needs the playbook labeled add to the right of the last add.
scope: `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (`spliceBlankAfter` / `addPageType3After`); `getV2Updates.ts`; `UpdateInterfaces.ts` (`PageGutterUpdates`). Do not persist on click. No tooltip. No dropdown.
result: Third add is `<i class="fa-solid fa-plus"></i> NPCs & Equipment` on every gutter. `addPageType3After` splices `emptyPageType3`. No `data-tooltip` on that button.
depends on: T-102, T-104, T-105
deviations from design: `fa-plus` prefix matches Main Info / Skills; Q14 forbids a tooltip, not the plus icon.

### T-112: Index page-type-3 paths on existing L1 keys
status: done
source: rewrite-ledger/v2-page-type.md; rewrite-ledger/feature-index.md, 2026-10-04
why: Indexed files added under view/edit/create/delete must update root YAML in the same body of work. No new user-objective key for “page type 3.”
scope: repository `00-START-HERE.yaml` `routing` adjacencies for view / edit / create / delete / add sheet page only. Do not add a `page type 3` L1 key.
result: Root YAML `adjacent` lists `pageType3` / `page3` trees on view, edit, create, add sheet, and delete. `grep "page type 3"` under `00-START-HERE.yaml` `routing` keys is 0.
depends on: T-100–T-111
deviations from design: none

### T-097: Allowlist currentEmotions on the field POST
status: done
source: rewrite-ledger/quick-view-inputs.md, rewrite-ledger/page1-view.md, 2026-10-04 (design Q2 A, Q4 max 9, Q6 RETURNING id, Q8 both)
why: Current Emotions is a child table. Today’s field POST coerces `value` with `+value`. `Number([])` is `0`. Full Save already has `saveCurrentEmotions`.
scope: edit primary `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/edit/editV2FieldController.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveCharacteristics/utilities/saveCurrentEmotions.ts`. Do not change `saveViewField` number/text UPDATEs. Do not ALTER `v2currentEmotions.value` (stays `varchar(500)`). Do not add `/quickEdit`. Do not add `features/`.
result: `'currentEmotions'` is allowlisted. Invalid array / >9 / `value` longer than 25 refuses with no write. Insert `RETURNING id`. Success `{ success: true, currentEmotions }`. Number/text path still `Number.isFinite(+value)`.
depends on: none
deviations from design: none. Column stays 500.

### T-098: Draw Current Emotions as view inputs with the Edit insert row
status: done
source: rewrite-ledger/quick-view-inputs.md, rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-04 (Q1 A, Q3 default teal, Q4 max 9, Q8 both)
why: View still renders `p`. `DisplaySingleArray` shows insert only while `isEditing`. Cap in code is already 9.
scope: view adjacency `app/src/pages/v2/components/displayArray/DisplaySingleArray.tsx`; `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.tsx`. Do not change `Flaws.tsx`. Do not change `Characteristics.css` (`.view-edit` even-cell mid teal stays edit-only). Do not add `features/`.
result: `showInsert` defaults to `isEditing`. Characteristics passes `showInsert={true}`, always-visible `input` `maxLength={25}`, leftover `p`. Flaws omits `showInsert`. No `isEditing ?` swap in `Characteristics.tsx`.
depends on: none
deviations from design: `showInsert` prop so Flaws stay edit-gated.

### T-099: Persist Current Emotions on blur and merge returned ids
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-04 (Q5 blurred cell only, Q6 merge ids, Q7 persist clear)
why: View inputs stay local until a field POST. `id: 0` after insert would make the next full Save delete the persisted row and insert a duplicate.
scope: edit adjacency `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (reuse `insertEmotion` / `updateEmotion` / `mapPage1` only); `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.tsx` (blur / empty / insert wiring). Same `inFlight` / `isViewSaving` / toast path as `persistViewField`. Do not persist while `isEditing`. Do not change number/text `persistViewField`.
result: `persistCurrentEmotions` POSTs the next array on insert, row blur, and empty-row remove. Skip is the blurred cell vs snapshot. Success merges returned ids onto live + snapshot + cache; keeps `key`.
depends on: T-097, T-098
deviations from design: persist the empty-row removal from the `onChange` that unmounts the input, not only `onBlur`.


### T-094: Store generalSkillNotes and combatSkillNotes
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (Q1 no label; Q2 grow; Q3 stretch leftover; Q4 always textarea)
why: Two unlabeled leftover notes under the discounts. No store exists.
scope: `backend/common/interfaces/v2/pageTypes.ts` (`Page2`); `backend/server/v2/backupTables/page2.sql`; unindexed `backend/server/db/ensureSchema.ts`; `backend/server/v2/view/assembleV2Character/utilities/pageType2/assemblePageType2.ts`; `backend/server/v2/edit/utilities/pageType2/savePageType2.ts`; `app/src/pages/v2/hooks/updates/emptyPageType2.ts`. Do not add a table. Do not add `features/`.
result: Two `text` columns on `v2Page2Basics`. Assemble / empty / Save carry `generalSkillNotes` and `combatSkillNotes`. Existing rows stay `''`.
depends on: T-077, T-078, T-080 (done)
deviations from design: none. Payload keys are `generalSkillNotes` / `combatSkillNotes`.

### T-095: Draw leftover notes textareas under both discounts
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (Q1 none; Q2 grow; Q3 stretch; Q4 always textarea)
why: The blank under Gen. Skill Discount and Combat Skill Discount is unused.
scope: view/edit adjacency `app/src/pages/v2/pageTypes/pageType2/components/GeneralSkills/` and `.../CombatSkills/` (tsx + css). `PageType2Updates` + `pageType2Updates.ts` + `getV2Updates.ts` for the two writers. Do not change NotesPanes, Favor, Adv Skills wrap, or `index.css`. Do not add `features/`.
result: One unlabeled `textarea.character-value` under each Discount. `suites-col` column flex + `flex: 1` fills leftover. `field-sizing: content` on these two only. No zebra.
depends on: T-094
deviations from design: `field-sizing: content` on these two only so wrap+grow works without JS.

### T-096: Persist leftover notes on view blur
status: done
source: rewrite-ledger/quick-view-inputs.md / page2-view.md, 2026-10-04
why: These panes are play-time. View persist is number-only today.
scope: `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/edit/editV2FieldController.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveViewField.ts` (or a page-2 sibling UPDATE, not a new route); `app/src/pages/v2/hooks/characterHook.tsx`; `UpdateInterfaces.ts` / `getV2Updates.ts`; the two skill widgets (blur only). Do not add `/quickEdit`. Do not persist while `isEditing`.
result: Field POST allowlists the two strings. Text attributes write the string; numbers still coerce. Widgets persist on blur. Location highlight uses existing `.view-quick-edit textarea`.
depends on: T-094, T-095
deviations from design: none. Extends the existing field POST; no new route.


### T-093: Put gutter add on the sheet playbook vertical slice
status: done
source: rewrite-ledger/v2-page-type.md, 2026-10-04 (Q1 Save-gate type N; Q2 label on pageN-view.md)
why: The playbook lists surfaces every new type must add. Instance add is only today’s two buttons, so a type-N Order can skip the labeled gutter insert and Save count-gate.
scope: ledger `rewrite-ledger/v2-page-type.md` (playbook). Pointer only on `rewrite-ledger/add-page-type-1.md`. Do not change app or backend. Do not name a type-3 label. Do not add `features/` or a button registry.
result: Vertical-slice **Gutter add** row plus proceed step 3 now require `emptyPageTypeN` / `addPageTypeNAfter`, a label on `pageN-view.md`, and a type-N Save count-gate. Pointer on `add-page-type-1.md`.
depends on: T-092 (done)
deviations from design: none


### T-092: Add + Skills & Abilities; make + Main Info always type 1
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-04 (Q1 every card; Q2 insert after this card; Q3 Main Info always type 1; Q4 no scroll; Q5 same chrome)
why: Existing type-1-only characters cannot add a type-2 sheet because `addPageAfter` copies the card’s type. The designer wants two labeled inserts in the gutter.
scope: view/edit adjacency `app/src/pages/v2/V2View.tsx` (gutter only), `app/src/pages/v2/hooks/updates/pageType1Updates.ts`, `app/src/pages/v2/hooks/updates/getV2Updates.ts`, `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`. Do not change persist, Create, `PageType1.tsx`, `PageType2.tsx`, or `index.css`. Do not add `features/`. Do not add a route or persist-on-click.
result: `addPageAfter` always inserts type 1. `addPageType2After` inserts type 2. Skills button sits to the right of Main Info on every card. Sibling CSS keeps `margin-left: auto` on Main Info only.
depends on: T-080, T-082 (done)
deviations from design: none. Two labeled buttons, not a dropdown. Chrome matches live Main Info (whitesmoke / orange hover), not the older ledger `#bdbdbd` + bare `+`.


### T-091: Wash default teal over note textareas while edit is on
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (Q1 default teal; Q2 darker hover; Q3 view `p` zebra; Q4 wash)
why: T-089 hid edit teal so only hover showed a wash. Designer wants the rest state teal too, without a solid fill that hides the leftover zebra.
scope: view/edit adjacency `app/src/pages/v2/pageTypes/pageType2/components/NotesPanes/NotesPanes.css`. Do not change `index.css`, `View.css`, Favor, page-1 notes, skill tables, or JSX. Do not add `features/`.
result: `.view-edit` textareas stack `rgba(173, 216, 230, 0.35)` over leftover zebra at rest and `rgba(145, 181, 194, 0.35)` on hover. View `p` stays zebra. Dropped leftover `.view-quick-edit` selectors.
depends on: T-089 (done)
deviations from design: none. Rest/hover wash alpha is the existing T-089 hover `0.35`; only the rest color is new.


### T-090: Make each suites-col row the same height in view and edit
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (screenshot clarify: one row height in both modes; Q1 every first-column row; Q2 empty-edit 17.38)
why: View Athletics→Weirdcraft and Armor→Unarmed are taller than the same rows in edit. `suites-col` has `min-height` only. View `p` keeps island padding and `line-height: 1.2`; edit `input` uses View.css `padding: 0` and filled `height: 1.2em`. Native Language wrapping the name under the label already matches across modes — that is not the bug.
scope: view/edit adjacency `app/src/pages/v2/pageTypes/pageType2/components/GeneralSkills/GeneralSkills.css` and `.../CombatSkills/CombatSkills.css` (`suites-col` cells only). Do not change `View.css`, `index.css`, Adv Skills wrap heights, NotesPanes, page type 1, or JSX unless a selector cannot reach the cell. Do not add `features/`. Do not set `--mapped-row-min-height` on `.page-type-two`.
result: Locked `em`/`p`/`input`/discount `h2` in both suites-cols to `height` + `min-height` 17.38. Suites-col `input.character-value` restates island padding so View.css `padding: 0` / filled `1.2em` cannot shrink or grow the row. Header `h2` and Adv Skills wrap left as-is.
depends on: T-083, T-084, T-086 (done)
deviations from design: none. Tightened after screenshots: the done-check is same row height, not “17.38 somewhere.”


### T-089: Paint leftover zebra behind the note panes
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (Q1 zebra; Q2 17.38; Q3 white first; Q4 visible in edit; Q5 tile on grow)
why: Official blank is lined. These panes are textareas, so leftover `nth-child` zebra does not apply. The designer wants `#f3f3f3` / white bands behind the text.
scope: view/edit adjacency `app/src/pages/v2/pageTypes/pageType2/components/NotesPanes/NotesPanes.css` (and `NotesPanes.tsx` only if a wrapper is required). Do not change `index.css`. Do not change Favor or page-1 notes. Do not convert to leftover list rows. Do not add a shared widget.
result: `repeating-linear-gradient` white then `#f3f3f3` at 17.38px on view `p` and textarea. Vertical padding dropped so the first white band is a full 17.38. Widget `!important` beats edit teal; hover is a 0.35 teal wash over the same zebra.
deviations from design: none
open questions: none

### T-088: Put 15px between Abilities and Burdens & Injuries
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04 (note gap; Design Q answered)
why: The two note panes sit in `DoubleColumn` at 50% / 50% with no space between them. The designer named 15px between the stacks.
scope: view adjacency `app/src/pages/v2/pageTypes/pageType2/PageType2.css` (column widths / `.page-type-two .double-column` only). Do not change `app/src/pages/v2/pageTypes/components/doubleColumn/DoubleColumn.css` or `DoubleColumn.tsx`. Do not change page type 1. Do not add `features/`.
result: `.page-type-two .double-column` `gap: 15px`. Columns `calc(50% - 7.5px)`. Shared `DoubleColumn` unchanged.
deviations from design: none
open questions: none


### T-087: Index page-type-2 paths on existing L1 keys
status: done
source: rewrite-ledger/v2-page-type.md; rewrite-ledger/feature-index.md, 2026-10-04
why: Indexed files added under view/edit/create/delete must update root YAML in the same body of work. No new user-objective key for “page type 2.”
scope: repository `00-START-HERE.yaml` `routing` adjacencies for view / edit / create / delete / add sheet page only. Do not add a `page type 2` L1 key.
result: New trees listed on create / view / edit / add-sheet / delete `adjacent`. No `page type 2` L1 key. `v2-page-type.md` verification updated after Execute.
deviations from design: none
open questions: none

### T-086: Swap page-type-2 stored cells to edit controls
status: done
source: rewrite-ledger/page2-view.md; rewrite-ledger/edit-character.md, 2026-10-04
why: Type-2 view cells must become inputs in the existing `isEditing` session without moving boxes.
scope: `app/src/pages/v2/pageTypes/pageType2/` widgets from T-083–T-085. Do not change sidebar, Save POST, or page-1 widgets. No view persist.
result: Stored cells swap to controlled `character-value` inputs / textareas in the same widgets. Leftover + insert on blur. `persistViewField` 0 hits under pageType2.
deviations from design: none
open questions: none

### T-085: Draw Abilities | Burdens & Injuries textareas
status: done
source: rewrite-ledger/page2-view.md (Q6 textarea; Q7 Injuries), 2026-10-04
why: Bottom pair on the official blank is two lined panes, not leftover lists.
scope: `app/src/pages/v2/pageTypes/pageType2/` Abilities / Burdens widgets; reuse `app/src/pages/v2/pageTypes/components/doubleColumn/`. Favor notes are the textarea analog (`Favor.tsx` / `Favor.css`), not a copy-import of Favor.
result: `NotesPanes` in `DoubleColumn` under Combat Skills. Headings Abilities and Burdens & Injuries. `Injures` 0 hits.
deviations from design: none
open questions: none

### T-084: Draw Combat Skills
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04
why: Combat Skills is the second stacked block on the official blank.
scope: `app/src/pages/v2/pageTypes/pageType2/` Combat Skills widgets. Do not change page type 1.
result: Five chrome suites + Combat Skill Discount. Adv combat uses v2 `DisplayPairArray` (`name` as `value`), cap 20, wrap height `calc(10 * 17.38px)`.
deviations from design: none
open questions: none

### T-083: Draw General Skills
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04
why: Type 2 has no widgets. Official blank page 2 starts with the General Skills block.
scope: new `app/src/pages/v2/pageTypes/pageType2/` (`PageType2.tsx`, `PageType2.css`, General Skills widgets). View adjacency `app/src/pages/v2/V2View.tsx` (`case 2` mount only; gutter is T-082). Reuse `doubleColumn` only later (T-085). Do not add `features/`. Do not mount the wordmark.
result: `PageType2` root `.page.card.page-type-two`. Seven suites + Native Language + two discounts. Adv general local 3-field leftover/insert, cap 36, wrap height `calc(18 * 17.38px)`. No wordmark. `V2View` case 2.
deviations from design: none
open questions: none

### T-082: Make the page gutter generic
status: done
source: rewrite-ledger/add-page-type-1.md; rewrite-ledger/page-reorder.md; Design Q12, 2026-10-04
why: Gutter JSX and `addPageType1After` live only on type 1. Type 2 needs the same `+` / reorder. `+` must insert the **clicked card’s type**. Temp ids must consider every page.
scope: `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/V2View.css`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (`addPageType1After` / reorder only); `getV2Updates.ts`; `UpdateInterfaces.ts`; `characterHook.tsx`. Do not change `PageType1.tsx`. Do not persist on click.
result: Gutter after every page. `addPageAfter` copies type 1 or 2. Temp id from all pages that have `pageID` (404 has none). Helpers on `pageGutterUpdates`. CSS `.add-page`. Old class 0 hits in `app/src/pages/v2/`.
deviations from design: none
open questions: none

### T-081: Thread pageType2Updates through the v2 hook
status: done
source: rewrite-ledger/page2-view.md; rewrite-ledger/v2-page-type.md, 2026-10-04
why: `getV2Updates` returns only `PageType1Updates`. Type-2 cells have no local writers.
scope: view/edit adjacency `app/src/pages/v2/hooks/updates/pageType2Updates.ts`; `getV2Updates.ts`; `UpdateInterfaces.ts`; `characterHook.tsx`. Do not import v1. Do not add play-time persist attributes.
result: `PageType2Updates` + `mapPage2` writers (caps 36/20). `getV2Updates` returns type-1, type-2, and gutter. `characterHook` exposes `pageType2Updates`.
deviations from design: none
open questions: none

### T-080: Persist and delete page type 2; gate Save on type-2 count
status: done
source: rewrite-ledger/page2-view.md; rewrite-ledger/add-page-type-1.md, 2026-10-04
why: `savePages` `default` is a no-op. `deletePages` `default` is true. The Save gate counts type 1 only.
scope: edit primary `backend/server/v2/edit/utilities/savePages.ts`; new `backend/server/v2/edit/utilities/persistPageType2.ts` and `backend/server/v2/edit/utilities/pageType2/`; `backend/server/v2/edit/editV2CharacterController.ts` (count gate only); delete `backend/server/v2/delete/utilities/deletePages.ts`; new `backend/server/v2/delete/utilities/deletePagesUtilities/pageType2/`. Copy `persistPageType1` / `savePageType1` / `deletePageType1`. Reuse `backend/server/v2/add/pageType2/`. Do not rewrite `query()`. Do not change `/v2/edit/:characterID/field`.
result: `savePages` / `deletePages` case 2. Basics upsert on unique `pageID`; suites SELECT then UPDATE/INSERT (`query()` hides rowCount). Adv lists delete-not-in + update/insert. Save refuses if stored type-1 or type-2 count is short.
deviations from design: done-when `grep case 2` on `editV2CharacterController.ts` is 0; the gate is a type-2 count SQL as the steps named, not a switch.
open questions: none

### T-079: Insert one page-type-2 on Create character
status: done
source: rewrite-ledger/page2-view.md (Q2 yes), 2026-10-04
why: `addV2CharacterController` inserts `pageTypeID` 1 only. Comments about type 2 are not approval; this TODO is.
scope: create primary `backend/server/v2/add/addV2CharacterController.ts`; new `backend/server/v2/add/pageType2/` (mirror `addPageType1`: insert default basics + seven general suite rows + five combat suite rows). Do not backfill existing characters. Do not change home slot limits.
result: Create inserts type 1 at index 0 then type 2 at index 1. `addPageType2` writes basics + suites 1–7 and 1–5. Stale “Add page type 2” comment removed. Type-3 comment left.
deviations from design: none
open questions: none

### T-078: Assemble page type 2 and empty defaults
status: done
source: rewrite-ledger/page2-view.md; rewrite-ledger/v2-page-type.md, 2026-10-04
why: `assembleV2Character` `default` returns `{ type: 404 }`. `getCharacterPages` already loads every `v2CharacterPages` row.
scope: view primary `backend/server/v2/view/assembleV2Character/assembleV2Character.ts` (`switch` only); new `backend/server/v2/view/assembleV2Character/utilities/pageType2/`; view adjacency `app/src/pages/v2/hooks/updates/emptyPageType2.ts`. Copy structure from `assemblePageType1` / `emptyPageType1`. Do not change `getCharacterName` (still first type-1).
result: `assemblePageType2` fills a full `Page2` from the five tables. `assembleV2Character` case 2. `emptyPageType2` matches the skeleton. `getCharacterName` still first type-1.
deviations from design: none
open questions: none

### T-077: Create page-type-2 tables on boot
status: done
source: rewrite-ledger/page2-view.md; rewrite-ledger/schema-on-boot.md, 2026-10-04
why: Live postgres has no type-2 stores. Snapshot and `ensureSchema` must match.
scope: unindexed `backend/server/db/ensureSchema.ts`; new `backend/server/v2/backupTables/page2.sql`. Do not change `page1.sql`. Do not insert `v2CharacterPages` type-2 rows.
result: Five tables in `page2.sql` and `ensureSchema`. Unique on `v2Page2Basics.pageID`. Fail closed if any table is missing. No type-2 page backfill (`pageTypeID = 2` 0 hits in `ensureSchema`).
deviations from design: none
open questions: none

### T-076: Add Page2 contract and union member
status: done
source: rewrite-ledger/page2-view.md, 2026-10-04
why: Assemble, persist, and the view switch need a `type: 2` payload. `PageV2` is only `Page404Error | Page1`.
scope: contracts `backend/common/interfaces/v2/pageTypes.ts`; new `backend/common/interfaces/v2/page2/` (basics, general suites, combat suites, adv-skill rows). Do not change page-1 interfaces. Do not add `features/`.
result: `Page2` with the `page2-view.md` stores. `PageV2` is `Page404Error | Page1 | Page2`. `npx tsc --noEmit -p backend/common` succeeds.
deviations from design: none
open questions: none

### T-075: Refuse full Save unless `request.user` is the owner
status: done
source: rewrite-ledger/page-reorder.md, 2026-10-03 (Q4 API-direct saves); rewrite-ledger/edit-character.md (owner check revised)
why: `editV2Character` compares `ownerID` to `body.userInfo.userID`. Field POST already uses `request.user?.id`. A forged body can persist a reorder (and the rest of the sheet).
scope: edit character primary `backend/server/v2/edit/editV2CharacterController.ts` (`editV2Character` owner `if` only). Do not change `savePages`, `persistPageType1`, the type-1 count gate, or `/v2/edit/:characterID/field`. Do not change v1 edit.
result: Owner `if` is `ownerID === request.user?.id`. Posted `userInfo.userID` is unused. Refuse message unchanged.
deviations from design: none
open questions: none

### T-074: Add edit-only swap / top / bottom left of `+`
status: done
source: rewrite-ledger/page-reorder.md, 2026-10-03 (Q1 reorder; Q2 first has swap; Q3 local until Save; Q4 isEditing; Q5 no empty slots; Q6 tooltip drafts; Q7 swap | top | bottom | add)
why: Extra page-type-1 sheets can be added but not reordered. Save already writes `v2CharacterPages.index` from array order. The designer wants the three controls on the existing gutter row.
scope: view/edit adjacency `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/V2View.css`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`. Do not change `PageType1.tsx`. Do not change `persistPageType1` / `savePages` / `getCharacterPages`. Do not implement add-page. Do not import v1. Do not add `features/`.
result: Gutter row is swap | top | bottom | `+`. Helpers no-op at the ends. First-type-1 change updates `character.name` and catalog extras. Scroll uses `sheet-${pageID}`.
deviations from design: 8px gap between gutter buttons so shadows do not stack.
open questions: none

### T-073: Keep extra names on catalog cache; write them on Save
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (Q8 confirm)
why: Home uses redux and skips GET when the cache exists. `updateCatalogInfo` replaces the whole `CharacterHomeInfo`, so a first-page name patch drops extras and hides the icon.
scope: unindexed `app/src/redux/slices/usersCharactersSlice.tsx` (`updateCatalogInfo`); edit adjacency `app/src/pages/v2/hooks/characterHook.tsx` (`saveCharacterToBackend` success only). Optional helper next to `firstPage1` in `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (export; do not invent a new owner). Do not change `dispatchCatalog` / `restoreCatalogFromSnapshot` payloads beyond what the reducer merge covers. Do not write extras on keystroke or Revert. Do not refetch `/allOfUsersCharacter` on Save. Do not add `features/`.
result: `updateCatalogInfo` keeps extras when the key is omitted. Successful Save writes `otherPageType1Names` from type-1s after the first. `otherPageType1Names()` exported next to `firstPage1`.
deviations from design: none
open questions: none

### T-072: Catalog `fa-user` slot and extra-name tooltip
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (Q2 separate slot; Q3 inherit; Q4 empty → New Character; Q5 one line; Q6 reuse `my-tooltip`; Q7 row click)
why: Extra names are on the payload. The row still shows only the first name.
scope: list adjacency `app/src/pages/home/components/charactersRowDisplay/component/CharacterRow.tsx`; `.../charactersRowDisplay/CharacterRowsDisplay.css`. Unindexed `app/src/App.tsx` only if the shared `Tooltip` needs `white-space: pre-line` so `\n` breaks. Do not add a tooltip package. Do not add a Font Awesome kit. Do not change v1 display except that shared `CharacterRow` stays quiet when the array is missing/empty. Do not add `features/`.
result: Name+icon share the 25% name column. `fa-user` only when extras exist. `my-tooltip` lists extras, `\n` + `pre-line` on the shared Tooltip. Empty → `New Character`.
deviations from design: none beyond Order (shared 25% column).
open questions: none

### T-071: Put extra type-1 names on the v2 home list payload
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (catalog icon; Q1 fold)
why: Home SQL returns only the first type-1. The catalog icon needs the other names without a sheet GET.
scope: list-characters primary `backend/server/controllers/home/v2/getCharacters.ts`; list adjacency `backend/common/interfaces/characterInterfaces.ts` (`CharacterHomeInfo`). Do not change v1 `getCharacters` or `HomeController` assembly. Do not add a route. Do not add `features/`.
result: `CharacterHomeInfo.otherPageType1Names` optional. v2 SQL `array_agg` of later type-1 names, quoted alias, `'{}'` when none. v1 SQL unchanged.
deviations from design: none
open questions: none


### T-070: Refuse Save 200 when stored type-1 count is short
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (persist miss; do not 200 a shorter list)
why: Client `captureLoaded`s any 200 that has `pages`. A silent missed INSERT looks like a successful Save and drops the extra cards.
scope: edit character primary `backend/server/v2/edit/editV2CharacterController.ts` (`editV2Character` after `savePages`). Existing `checkForContentTypeBeforeSending`. Do not change `getV2Character` / `assembleV2Character` to return-without-send. Do not change `characterHook` or add a frontend count check.
result: After `savePages`, stored type-1 count vs posted type-1 count. Short → `{ message: 'Could not save all sheets' }` with no `pages`. Else `getV2Character`.
deviations from design: stored row count, not a split reassemble (Order).
open questions: none

### T-069: Persist page-type-1 by row existence; fail closed on mint
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (persist miss; Q1 extras gone, Q2 no server errors)
why: `persistPageType1` UPDATEs whenever `pageID > 0`. UPDATE of a missing id writes nothing. `query()` hides `rowCount`. Save then 200s the old one-page assemble.
scope: edit character primary `backend/server/v2/edit/utilities/persistPageType1.ts`. Same T-055 pattern as `saveBasicCharacteristics` (SELECT then UPDATE or INSERT). Do not change `savePages` switch, `addV2CharacterController`, `/v2/edit/:characterID/field`, or `query()`.
result: SELECT `id`+`characterID` before UPDATE. No row or `pageID <= 0` → INSERT. Throw if minted id is not a number `> 0`.
deviations from design: none
open questions: none

### T-068: Allow several v2CharacterPages rows per character
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (persist miss; Q1+Q2 landmine, not the live miss)
why: A unique on `v2CharacterPages.characterid` alone would block a second sheet. Snapshot `basicData.sql` has `id` PK only. Live postgres is not in this repo.
scope: unindexed `backend/server/db/ensureSchema.ts`. Verify `backend/server/v2/backupTables/basicData.sql` (`v2characterpages` only). Do not change `page1.sql`. Do not unique `(characterid, index)`. Do not rewrite `query()`.
result: `ensureSchema` drops characterid-only uniques/indexes on `v2characterpages` and throws if one remains. `basicData.sql` left unchanged (no unique `characterid`). Restart to apply.
deviations from design: none
open questions: none


### T-067: Insert new page-type-1 rows on Save
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (design Q1: persist on character Save)
why: `savePages` / `savePageType1` / `saveGeneralInfo` only UPDATE by `pageID`. A temp `pageID <= 0` writes nothing. There is no `v2CharacterPages` insert on edit.
scope: edit character primary `backend/server/v2/edit/editV2CharacterController.ts`; `backend/server/v2/edit/utilities/savePages.ts`; new helper under `backend/server/v2/edit/utilities/` (name as needed). Reuse `backend/server/v2/add/pageType1/addPageType1.ts`. Do not add a route. Do not change `addV2CharacterController` or `/v2/edit/:characterID/field`.
result: `savePages(characterID, pages)` walks array order. Existing type-1: update `index` then `savePageType1`. `pageID <= 0`: INSERT `v2CharacterPages`, `addPageType1`, then save. No new route.
deviations from design: none
open questions: none

### T-066: Assemble v2 pages in stored index order
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (design Q8: page order is stored)
why: `v2CharacterPages.index` exists and create writes `0`. `getCharacterPages` is `select *` with no `ORDER BY`, so insert-after cannot round-trip.
scope: view character primary `backend/server/v2/view/viewV2CharacterController.ts` (`getCharacterPages`). Do not change assemble mapping or `CharacterPageReturns` unless a new column is read.
result: `getCharacterPages` is `select * from v2CharacterPages where characterID = $1 order by index`.
deviations from design: none
open questions: none

### T-065: Keep catalog identity on the first page-type-1
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (design Q4 first page only)
why: `getV2Characters` joins every `v2GeneralInfo` row. A second page-type-1 would list the same character twice. `updateGeneralInfoField` also writes `character.name` and `dispatchCatalog` from any page.
scope: list-characters primary `backend/server/controllers/home/v2/getCharacters.ts`; edit adjacency `app/src/pages/v2/hooks/updates/getV2Updates.ts` (`dispatchCatalog`); `app/src/pages/v2/hooks/updates/pageType1Updates.ts` (`updateGeneralInfoField` `character.name` write). Do not change `restoreCatalogFromSnapshot` / `sheetName` (already `firstPage1`). Do not change create-character slot limit.
result: Home SQL keeps one row per character (lowest type-1 `index`). `dispatchCatalog` and `character.name` only follow the first type-1 in `pages`.
deviations from design: none beyond Order (home SQL).
open questions: none

### T-064: Insert a blank page-type-1 locally from an edit-only +
status: done
source: rewrite-ledger/add-page-type-1.md, 2026-10-03 (design Q1 local-until-Save; Q3 edit-only; Q5 `+` quieter; Q6 unbounded; Q7 no scroll)
why: V2View already maps every page. There is no control to add another type-1 instance. The add must stay local so Revert and leave-warn match the edit session.
scope: view/edit adjacency `app/src/pages/v2/V2View.tsx`; new `app/src/pages/v2/V2View.css` (or equivalent view-slice chrome CSS — not `PageType1.css`, not `index.css`); `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`. New helper on the v2 slice for the empty `Page1` skeleton and `addPageType1After` (e.g. next to `pageType1Updates.ts`). Do not change `PageType1.tsx`. Do not import v1. Do not add `features/`. Same change: root `00-START-HERE.yaml` routing key for this objective (primary `backend/server/v2/edit/`; adjacent `app/src/pages/v2/`, `backend/server/v2/add/pageType1/`, `backend/common/interfaces/v2/`, `backend/server/controllers/home/v2/getCharacters.ts`).
result: Edit-only `+` under each type-1 card. `addPageType1After` splices `emptyPageType1` with a unique `pageID <= 0`. L1 key added. Revert still drops unsaved pages.
deviations from design: none
open questions: none



### T-063: Reveal view-input locations (v1 eye button)
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-03 (design: location highlight; Q1 exact v1 copy; Q2 as v1 who-sees; Q3 no blank gate; Q4 default off; Q5 highlight; Q6 face hover off only while shown; Q7 die cell teal fills; Q8 session-only; Q9 selected flame stays)
why: Phase-1 inputs are always on the view and transparent. v1 shows where they are with a sidebar eye button and `view-quick-edit`. The designer wants that working on v2, under Edit.
scope: edit adjacency `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/components/sidebar/Sidebar.tsx`; `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.css`.
result: Session `viewQuickEdit` default off. Sidebar eye button under Edit, exact v1 copy, not owner-gated. `view-quick-edit` on `page-shell` when on and not editing. Die cells get Edit teal fills; unselected hover face filter is none. T-059 rule and selected flame unchanged.
deviations from design: `view-quick-edit` is applied only when `!isEditing` (v1 can set both classes). Local state is named `viewQuickEdit` to match v1; that is not a `/quickEdit` route.
open questions: none



### T-062: Persist Doom / Damage / Stress dieIndex on click
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-03 (design: selected dice must persist; Q1 persist clear-to-0; Q2 Edit session unchanged)
why: T-061 persists view inputs on blur. Die cells are `<p>` clicks, so `dieIndex` stays local. The designer wants the selected die written too.
scope: edit primary `backend/common/interfaces/v2/page1/viewPersist.ts`; `backend/server/v2/edit/editV2FieldController.ts`; `.../utilities/pageType1/utilities/saveViewField.ts`; edit adjacency `app/src/pages/v2/hooks/characterHook.tsx` (`viewFieldValue`, `patchViewField` only); `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.tsx` (the three `DieRow` `onSelect`s).
result: Allowlist adds `selfDoubtDieIndex` / `damageDieIndex` / `stressDieIndex`. One-column `dieIndex` UPDATEs. DieRow `onSelect` calls `persistViewField` with the next index including `0`. Edit session still skips POST. No DieRow markup or CSS change.
deviations from design: Attribute names locked at Order so they do not collide with current-total `'damage'` / `'stress'`.
open questions: none



### T-061: Blur view inputs to persist; spinner on the sidebar
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-03 (design phase 2; Q1–Q8)
why: Persist is on blur of view inputs, owner-only. v1 replaces sidebar buttons with `LoadingIndicator` `secondary` while that POST is in flight. Full `saveCharacterToBackend` nulls the sheet.
scope: edit adjacency `app/src/pages/v2/hooks/characterHook.tsx`; `.../hooks/interfaces/UpdateInterfaces.ts`; `.../V2View.tsx`; `.../components/sidebar/Sidebar.tsx`; view widgets `.../pageType1/components/GeneralInfo/GeneralInfo.tsx` (Unspent only); `.../Favor/Favor.tsx` (Current Favor only); `.../Vitals/Vitals.tsx` (Die Penalty, Current Damage, Current Stress). Unindexed `app/src/components/loading/components/LoadingIndicator.tsx` (reuse).
result: `persistViewField` on the five view-input `onBlur`s. No-op when editing, non-owner, or snapshot already matches. In-flight count drives `isViewSaving`; sidebar shows `LoadingIndicator` `secondary`. Success patches snapshot + cache. Failure toasts. `setCharacter(null)` still only on full Save. Die click unchanged.
deviations from design: Die rows are not inputs; no persist (Q7). Skip POST when the blurred value equals the snapshot. Overlapping blurs patch through `revertedRef` so the second success does not wipe the first.
open questions: none

### T-060: Persist one view-input column under `/v2/edit/:characterID/field`
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-03 (design phase 2; Q1 onBlur; Q2 field-only; Q3 skip non-owner POST; Q4 toast on client)
why: View play-time inputs are local only. A full-character POST would rewrite sibling columns. v1 `/quickEdit` is rejected as a v2 route.
scope: edit character primary `backend/server/v2/edit/editV2CharacterRoutes.ts`; new `backend/server/v2/edit/editV2FieldController.ts`; new `.../utilities/pageType1/utilities/saveViewField.ts`; new `backend/common/interfaces/v2/page1/viewPersist.ts`.
result: `POST /:characterID/field` on the existing router. Owner is `request.user?.id`. One-column UPDATEs for `unspent` / `currentFavor` / `diePenalty` / `damage` / `stress`. Unknown attribute and non-owner refuse with no write. Existing full-row savers unchanged. No `/quickEdit`.
deviations from design: none
open questions: none


### T-059: Teal-tint unselected die faces on hover
status: done
source: rewrite-ledger/quick-view-inputs.md, rewrite-ledger/page1-view.md, 2026-10-03 (design: hover teal + cursor; Q1 default teal on the white face)
why: T-058 made die cells clickable on the view. Hover teal and `cursor: pointer` exist only under `.view-edit`, and that paints the **cell**. The designer wants the **white face** tinted default teal and the cursor changed.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.css` (`.die-row p` and `img` only). Do not change `Vitals.tsx`, die PNGs, `dieIndex` click, Anointed, `index.css`, selected T-057 filter, or `.view-edit` cell fills / hover.
result: View `.die-row p` is `cursor: pointer`. Unselected hover `img` uses `invert(1) invert(30%) sepia(1) saturate(0.8) hue-rotate(165deg) brightness(2.2) contrast(1)` (face near `#ADD8E6`, ink near-white). Selected hover stays the T-057 flame string. View cell hover background stays transparent. Edit even/odd fills and `rgb(145, 181, 194)` hover unchanged. No `mix-blend-mode`. No TSX change.
deviations from design: Face is near `#ADD8E6` (sampled ~`#b1d2ec`); exact hex not required. Chrome serializes `invert(25%)` as `invert(0.25)`.
open questions: none


### T-058: Show page-type-1 quick view inputs
status: done
source: rewrite-ledger/quick-view-inputs.md, 2026-10-03 (design: phase 1 inputs only; named set)
why: Those play-time cells already swap behind `isEditing`. The view (`isEditing` false) still shows `p`, and die clicks are gated. Phase 1 is the view controls. No persist, no Edit toggle.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/GeneralInfo/GeneralInfo.tsx` (Unspent CrP only); `.../Favor/Favor.tsx` (Current Favor only); `.../Vitals/Vitals.tsx` (`DieRow` click, Die Penalty, Current Damage, Current Stress); `app/src/pages/v2/V2View.tsx` (`beforeunload` / `useBlocker` gate only). Do not change `characterHook` `isDirty`. Do not change CSS, sidebar, backend, or any other widget. Do not import v1. Do not add `features/`.
result: Unspent, Current Favor, Die Penalty, Current Damage, and Current Stress are always the existing number inputs. DieRow click is ungated and no longer reads `isEditing`. `V2View` leave-warn is `isDirty && isEditing`. Spent / max / thresholds stay gated. No POST.
deviations from design: none beyond Order (Q4/Q5 readings already on the TODO).
open questions: none

### T-057: Recolor selected die face to flame; ink white
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-03 (design: drop outline; Q1 white face → orange, black → white)
why: Selected is `outline: 2px solid black` on the cell. Designer wants CSS-only glyph recolor: face `#b45f06` (vault flame / `index.css`), ink white. Cell grey / edit teal stay.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.css` (`.die-row p.selected` and `img`). Do not change `Vitals.tsx`, die PNGs, `dieIndex` click, Anointed, `index.css`, or unselected dice.
result: Outline removed. `.die-row p.selected img` uses `invert(1) invert(25%) sepia(1) saturate(2) hue-rotate(-10deg) brightness(1.6) contrast(1.3)`. Cell fills unchanged.
deviations from design: Black-to-`#b45f06` after `invert(1)` needs a partial second invert; without it the face stays black. Face is near-flame, ink near-white.
open questions: none

### T-056: Replace v2 sheet cache after successful Save
status: done
source: rewrite-ledger/edit-character.md, 2026-10-03 (design Q2: other fields persist; Redux cache must update)
why: `characterCache[2][id]` keeps the first view GET. Save only `captureLoaded`s. Home hover skips GET when the slot exists, so a revisit shows the pre-Save sheet.
scope: edit adjacency `app/src/pages/v2/hooks/characterHook.tsx` (`saveCharacterToBackend`). Existing `cacheCharacterV2` in `app/src/redux/slices/characterCacheSlice.tsx`. Do not add a reducer. Do not write the cache on keystroke. Do not change `updateCatalogInfo`. Do not import v1 hooks. Do not change v1 cache.
result: T-051 already dispatches `cacheCharacterV2` with `Promise.resolve(data)` after successful Save. Empty-name and failed POST do not. No second dispatch added.
deviations from design: none (step 2 skip).
open questions: none

### T-055: Upsert v2BasicCharacteristics by pageID
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/schema-on-boot.md, 2026-10-03 (design: Yb / Cultural Strength / Discount not saving; Q3 upsert only)
why: Those three drawn fields live only on `v2BasicCharacteristics`. Add/get/save/delete use `pageID`. The snapshot still has `characterid`. `ensureSchema` never adds `pageID`. Save is UPDATE only. `query()` swallows errors and hides `rowCount`, so a missing column or row looks like success and assemble returns `0` / `''` / `0`.
scope: unindexed `backend/server/db/ensureSchema.ts`; unindexed `backend/server/v2/backupTables/page1.sql` (`v2BasicCharacteristics` only); edit primary `backend/server/v2/edit/utilities/pageType1/utilities/saveCharacteristics/utilities/saveBasicCharacteristics.ts`. Do not change `query()`. Do not change frontend updates, Capacity, StrengthNDiscount, or other tables’ `characterid` snapshot columns. Do not fail Save on a missed write.
result: `ensureSchema` adds `pageID`, backfills from `characterid`, unique index, inserts missing page-type-1 rows, fail-closed. Save SELECTs then UPDATE or INSERT. `page1.sql` `v2BasicCharacteristics` uses `pageID`.
deviations from design: none
open questions: none

### T-054: Set attack notes to 12px
status: done
source: rewrite-ledger/page1-view.md, 2026-10-03 (design: Attack Info same size as name input; Q3 font only; Q4 keep box)
why: Notes use the global 15px `character-value`. The attack-name input is 12px. Designer wants Info text at that size only.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Attacks/Attacks.css` (`.attack-notes p` and `textarea`). Do not change `Attacks.tsx`, name input letter-spacing/padding, notes `min-height`/`height` `calc(2 * 17.38px)`, Defenses notes, or `View.css`.
result: `.attacks-v2 .attack-notes p` and `textarea` `font-size: 12px`. Two-line box kept.
deviations from design: none
open questions: none

### T-053: Move attack Damage value onto the Type/Rec row
status: done
source: rewrite-ledger/page1-view.md, 2026-10-03 (design: Damage value down; Q1 label stays; Q2 leftover on Type/Rec row)
why: Row 1 is Meas/Atk/Damage. Row 2 is Type/Rec plus an empty 33%. The designer wants only the Damage value on that leftover. The **Damage** `em` stays on row 1. Meas/Atk stay 33%.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Attacks/Attacks.tsx` and `Attacks.css`. Do not change hooks, payload, `varchar`, notes (T-054), name, Defenses, or `index.css` / `View.css`.
result: First `.attack-row` Damage is `<em>` only. Value `p`/`input` sit in `.attack-damage-value` on the Type/Rec row (`flex: 1; min-width: 0`).
deviations from design: none
open questions: none

### T-052: Warn before leaving unsaved edits
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design Q3)
why: Catalog already updates on general-info keystroke. Leaving without Save would keep that draft name in redux while the DB is old. Warn, then restore catalog from the snapshot if they still leave.
scope: edit adjacency `app/src/pages/v2/V2View.tsx` and/or `app/src/pages/v2/hooks/characterHook.tsx`. Catalog reducer already exists (`updateCatalogInfo`, `index: 1`). Do not add a custom modal. Do not warn on Revert.
result: Dirty is `character !== revertedCharacter`. `beforeunload` while dirty. `useBlocker` + `window.confirm`; confirm restores catalog from the revert snapshot (`index: 1`) then proceeds. Revert does not warn.
deviations from design: `app/src/main.tsx` uses `createBrowserRouter` (`path: '*'`) instead of `BrowserRouter` so `useBlocker` has a data router. Nested `AllRoutes` unchanged.
open questions: none

### T-051: Toast failed or blocked Save; restore draft
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design Q2, Q5)
why: Save click currently sets `isEditing` false and `character` null before POST. Empty name still posts. A thrown axios error leaves the sheet on loading. Failed save is a toast.
scope: root `package.json` (`react-toastify`, same slot as `react-tooltip`); unindexed `app/src/App.tsx` (and `main.tsx` only if CSS import belongs there); edit adjacency `app/src/pages/v2/hooks/characterHook.tsx`; `app/src/pages/v2/V2View.tsx`. Do not change the sidebar button enablement (Q4: v1 — Save stays clickable while editing). Do not add `features/`.
result: `react-toastify` ^11.1.0; `ToastContainer` in `App.tsx`. Empty/whitespace name: no POST, `Name cannot be empty`, stay in edit. POST `data.message` without `pages`, or throw: restore draft, toast, stay in edit. Success: `captureLoaded`, replace v2 `characterCache`, exit edit.
deviations from design: none beyond Order (await success before exiting edit).
open questions: none

### T-050: Coerce empty name to New Character on persist
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design Q2)
why: Empty name is blocked on the client. If a request still arrives with missing or whitespace name, persist `'New Character'` (same string as `v2GeneralInfo.name` default).
scope: edit character primary `backend/server/v2/edit/utilities/pageType1/utilities/saveGeneralInfo.ts` (`saveGeneralInfo`).
result: `name?.trim() ? name : 'New Character'` before the existing `pageID` UPDATE. Ancestry/class/subclass unchanged.
deviations from design: none
open questions: none

### T-049: Lock attack-row view p to empty-edit 17.38
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/page1-view.md, 2026-10-02 (design: shrink view Meas/RI and Type rows to edit; Q1 all five values; Q2 empty-edit 17.38; Q3 keep island; Q4 name and notes stay)
why: T-045 island on `.attack-row p` is `min-height: 17.38` only. Filled 15px `p` line-height 1.2 (18px) plus `padding: 2px` grows the box to ~22px. Empty edit input is `:placeholder-shown { height: 17.38px }`. Designer wants the view row to match that empty-edit box. Do not change the input (filled stays `1.2em` / 18).
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Attacks/Attacks.css` (`.attack-row p` only). Do not change TSX, `View.css`, `index.css`, attack **name**, notes, `.attack-row input`, Defenses, mapped lists.
result: `.attack-row p { height: 17.38px }` only. Island kept. Inputs have no widget height. Browser: view p 17.375; empty edit input 17.375 (delta 0); filled edit 18; name `padding: 2px 4px 0`; notes 34.75. `.page-type-one` offsetHeight and scrollHeight 1068 view and edit.
deviations from design: none beyond Order.
open questions: none


### T-048: Mapped leftover p/input min-height 19.38 via custom property
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/page1-view.md, 2026-10-02 (design: a little height on mapped p/input; Q1 +2px → 19.38; Q2 lists only; Q3 custom property; Q4 stop if 1068 exceeded; Q5 suite-title em matches; revision: attack inputs stay T-045)
why: T-045 locked leftover `p`/`input` at 17.38 border-box. Designer wants +2px on list leftover controls. Attack Meas/Atk/Damage/Type/Rec stay 17.38. View.css `:placeholder-shown { height: 17.38px }` keeps empty insert short unless the widget restates height.
scope: `PageType1.css` (define `--mapped-row-min-height`); `Descriptions.css`; `Flaws.css`; `ReputationDisplay.css`; `Characteristics.css` (emotions); `SocialSuites.css` (`p`/`input`/`em`, not header `h2`). Do not change TSX, `View.css`, `index.css`, Stats, dice, `Attacks.css`, Capacity.
result: `--mapped-row-min-height: 19.38px` on `.page-type-one`. List leftover `p`/`input` and suite-title `em` compute 19.375 (island kept). Leftover p vs insert input delta 0. Header h2 still padding 4px / 21px. `Attacks.css` unchanged (row min 17.38, notes 34.75, name `padding: 2px 4px 0`). Browser: `.page-type-one` offsetHeight 1068 view and edit. View scrollHeight 1084 (16px into card padding); edit scroll 1068.
deviations from design: none beyond Order. 1068 stop is offsetHeight; it stayed 1068 so the bump was kept.
open questions: none



### T-047: Current Emotions cells fill the heading; restore grid lines
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-02 (design: gaps look terrible; Q1 Current Emotions only; Q3 drop -8px and restore `#bdbdbd` lines; Q4 keep inset)
why: Emotion cells are `width: calc(33.33% - 8px)` in a column-wrap flex with no borders. The heading is full width; leftover cells are invisible white; the T-045 island sits as a short teal chip. T-023 was `repeat(3, 1fr)` with `#bdbdbd` 1px lines.
scope: view character adjacency `Characteristics.css` only. Do not change TSX. Do not change Social Suites, Descriptions, Flaws, Reputation, Attacks, Capacity, `index.css`, `View.css`.
result: `repeat(3, 1fr)` and `#bdbdbd` on cell spans. Island kept on `p`/`input`. Browser view and edit: three cells match Current Emotions `h2` within 1px; leftover borders `rgb(189, 189, 189)` 1px; insert input padding 2px 1px and `content-box` clip; `.page-type-one` 1068.
deviations from design: none beyond Order.
open questions: none



### T-046: Social Suites Stat/Rank tracks and solid header bar
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-02 (design: Stat/Rank headers misaligned; heading gap not solid; Q1 both header-to-values and left-pane-to-right-pane; Q2 no island on header h2s; Q3 restore h2 padding 4px; Q4 suite-title em keep island; Q5 widen Rank a bit)
why: Header Stat/Rank use `span *` `min-width: 15%` with no `width`, so “Rank” grows and misses the 15% value cells. Left pane `width: 50%` + `border-right: 1px` is content-box, so left/right 15% tracks miss. T-045 `span *` `padding: 2px 1px` + `background-clip: content-box` punches the `#bdbdbd` header bar.
scope: view character adjacency `SocialSuites.css` only. Do not change TSX. Do not change Descriptions, Capacity, Flaws, Reputation, Emotions, Attacks, `index.css`, `View.css`. Do not add a class or shared heading widget.
result: Panes 50% border-box. Tracks 67/15/18 (description 82/18). Header h2 padding 4px, background-clip border-box. Browser view and edit: header Stat/Rank vs title and description Rank within 1px; left Stat/Rank widths match right within 1px; header cells abut; leftover island kept; `.page-type-one` 1068.
deviations from design: none beyond Order (`min-width: 0` on `span *` so 18% Rank is not a floor of 15%).
open questions: none



### T-045: Flush suite borders; island on the control; slim leftover p
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/page1-view.md, 2026-10-02 (design: remove T-044 overflow; Q1 everywhere T-044 applied; Q2 gap between input fill and zebra, no gaps between borders; Q3 keep gap between inputs; Q4/Q5 slim leftover p bloat, Descriptions inner padding consistent)
why: T-044 put `padding: 2px 1px` and `gap: 1px` on the **wrapper**. Suite leftover rows show holes in `#bdbdbd` verticals (padding/gap sit outside the bordered children). Wrapper padding plus child `padding: 4px 4px 0` / Descriptions `padding: 4px` adds to `min-height: 17.38px` (content-box) and overflows `.page-type-one` 1068.
scope: view character adjacency `Characteristics.css` (emotions); `Descriptions.css`; `Flaws.css`; `ReputationDisplay.css`; `SocialSuites.css`; `Attacks.css`. Do not change TSX. Do not change Stats, dice, attack **name**, Capacity, `index.css`, `View.css`. Do not add a shared class.
result: Wrapper padding removed. Island is `padding: 2px 1px` + `background-clip: content-box` (restated `!important` next to mid-teal `background`) on leftover `p`/`input`/`textarea`. Suite `gap` gone; Descriptions/Reputation keep `gap: 1px`. Browser: leftover desc p/input width 168.58, height 17.38 vs 18; suite cells abut; odd-suite clip content-box; attack name `padding: 2px 4px 0` / 326.31 (`calc(100% - 8px)`); `.page-type-one` 1068 view and edit.
deviations from design: none beyond Order (`background-clip: content-box !important` on restated teal so the fill shorthand does not reset clip).
open questions: none



### T-044: Inset mapped and attack non-name controls 2px / 1px
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/page1-view.md, 2026-10-02 (design: Stats-style island; Q1 2px top/bottom 1px sides; Q2 wrapper in view and edit so p and input match; Q3 attack notes inset; Q4 wrap emotions; Q5 suite title inset; Q6 keep suite grid lines; Q7 leftover p too)
why: Mapped list inputs and attack Meas/Atk/Damage/Type/Rec fill the zebra so teal abuts and hides the stripe. Stats already frames the control with wrapper padding. Emotions paint the stripe on the control itself.
scope: view character adjacency `Characteristics.tsx`/`Characteristics.css` (emotion wrap); `Descriptions.css`; `Flaws.css`; `ReputationDisplay.css`; `SocialSuites.css`; `Attacks.tsx`/`Attacks.css` (notes wrap). Stats, dice, attack name unchanged.
result: Wrapper `padding: 2px 1px` and multi-cell `gap: 1px` on maps, leftover `p`, suite title, attack-row, and notes wrap. Emotions cells wrapped in `span`; even-span mid teal. Attack name still `calc(100% - 8px)`. Browser: 2px/1px computed on all listed wrappers; description sibling gaps 1px; leftover desc p/input width 167.80; `.page-type-one` 1068. Superseded for wrapper vs control island and suite `gap` by T-045.
deviations from design: none beyond Order.
open questions: none



### T-043: Descriptions heading as Capacity-at-h2 with matching column widths
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-02 (design: Descriptions heading like Characteristics but h2; inputs match heading widths; Q1 Descriptions `h2` + Attack/Defense/Rank `h2.minor-heading`; Q2 10px; Q3 first 38%, remaining split equally; Q4 center minors; Q5 copy Capacity flex + % widths; Q6 keep h2 padding 4px and match it on value cells)
why: T-042 header is `h2` Descriptions plus `em` Attack/Defense/Rank with `flex: 1` / `6em` / `28px`. Grey bar eats the Label slot; column labels are not heading cells; value `p`/`input` do not share those tracks (UA input min-width and `width: auto` on the first data cell).
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/descriptions/Descriptions.tsx`; `.../descriptions/Descriptions.css`. Do not change hooks, payload, cap, insert/remove, leftover count, or zebra selector. Do not import `Capacity.css` or Capacity classes. Do not add a global `h2.minor-heading`. Do not change `index.css` or `View.css`. Do not change Flaws, Reputation, Social Suites, Current Emotions, Attacks, or Capacity.
result: Header is `h2` Descriptions plus `h2.minor-heading` Attack/Defense/Rank (10px, centered grey bars). Flex tracks 38/20.6/20.6/20.6; heading vs first leftover/data cell widths match within 0px in view and edit. Odd-span inputs mid teal; `.page-type-one` 1068.
deviations from design: none beyond Order (value-cell padding 4px + border-box; written 20.6%; no row padding).
open questions: none



### T-042: Draw and edit four-field Description rows
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/edit-character.md, 2026-10-02 (design: Q5 header Descriptions | Attack | Defense | Rank; Q6 one line; Q7 insert on any field; Q9 cap 5; Q10 record overflow)
why: Descriptions is one `value` cell via `DisplaySingleArray`. That widget cannot draft four fields. Header is a lone `h2`.
scope: `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/descriptions/Descriptions.tsx`; `.../descriptions/Descriptions.css`. Do not change `DisplaySingleArray` / `DisplayPairArray`. Do not add a new shared array widget. Do not import v1 `displayArray`. Do not change Flaws, Current Emotions, Reputation, or social-suite rows. Do not change `index.css`.
result: Header Descriptions | Attack | Defense | Rank. One line of four cells; leftover + insert in `Descriptions.tsx`. Insert from any field; clear all four removes the row. Odd-span inputs mid teal; even default. Browser: empty 5 leftovers; insert label and attack; Revert restores; `.page-type-one` 1068.
deviations from design: none
open questions: none

### T-041: Persist Description label, emotions, and player rank
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/schema-on-boot.md, rewrite-ledger/edit-character.md, 2026-10-02 (design: Descriptions four fields; Q1 names `label` / `attackEmotion` / `defenseEmotion` / `rank`; Q2 copy `value` → `label`; Q3 player-facing rank; Q4/Q8 emotions varchar(25) free text; label varchar(500))
why: `Description` is `{ id, value }`. `saveDescriptions` writes the array index into `rank`. The row is four stored fields; `rank` is the drawn number.
scope: `backend/common/interfaces/v2/page1/characteristicsInfo.ts` (`Description`); `backend/server/db/ensureSchema.ts`; `backend/server/v2/backupTables/page1.sql`; `backend/server/v2/view/assembleV2Character/utilities/pageType1/utilities/getCharacteristics/utilities/getDescriptions.ts`; `backend/server/v2/edit/utilities/pageType1/utilities/saveCharacteristics/utilities/saveDescriptions.ts`. Do not change `addCharacteristics` (no description rows on create). Do not change delete. Do not change Current Emotions, suite description tables, Flaws, or v1 `cvdescriptions`. Path sits under existing YAML view/edit adjacent `backend/common/interfaces/v2/` and unindexed `ensureSchema` / `backupTables`; no new routing key.
result: `Description` is `label` / `attackEmotion` / `defenseEmotion` / `rank`. `ensureSchema` copies `value` → `label` then drops `value`; emotions varchar(25). get maps pg lowercase; save writes player rank (empty → NULL), never the array index.
deviations from design: Drop `value` after copy (same pattern as `currentEmotions` on basic characteristics). Empty rank persists as NULL, not 0.
open questions: none

### T-040: Stripe odd die cells with the darker teal
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: Q6 stripe die color, do not touch Anointed)
why: T-035 filled every edit die `<p>` with the same teal. Odd dice should use the darker mid teal; even dice stay default.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.css` (existing `.v2 .view-edit .vitals-v2 .die-row p`). Do not change `Vitals.tsx`, die PNGs, `dieIndex` click, selected outline. Do not change `Favor.css` / Anointed. Do not add selectors to `index.css`.
result: Odd die `p:nth-of-type(odd)` rest `rgb(159, 199, 212)`; even keep default teal; hover on all `rgb(145, 181, 194)`. Anointed CSS unchanged. Browser: 9/9 odd/even split; hover both `rgb(145, 181, 194)`; Anointed default teal; view dice untinted; die-row tops unchanged.
deviations from design: `nth-of-type(odd)` instead of `nth-child(odd)` because the Die h2 is the first child.
open questions: none

### T-039: Darker teal on attack name and striped map inputs
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: darker attack-name and odd-row fills; Q1 mid teal `rgb(159, 199, 212)`; Q2 all maps; Q3 include emotions even; Q4 attack name only; Q5 even-row default teal stays)
why: Global `.view-edit input` teal `rgba(173, 216, 230)` is too light on the attack-name slot and on `#f3f3f3` zebra rows.
scope: view character adjacency, widget CSS only: `app/src/pages/v2/pageTypes/pageType1/components/Attacks/Attacks.css`; `.../descriptions/Descriptions.css`; `.../flaws/Flaws.css`; `.../reputation/ReputationDisplay.css`; `.../socialSuites/SocialSuites.css`; `.../Stats/Stats.css`; `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.css` (emotions). Do not change TSX. Do not change `index.css`. Do not change view `#f3f3f3` / `#bdbdbd`. Do not restyle attack Meas/Atk/Damage/Type/Rec/notes. Do not touch Anointed or die CSS (T-040).
result: Attack name and `#f3f3f3` map-slot inputs rest `rgb(159, 199, 212)` with hover restated `rgb(145, 181, 194)`. Even/white-row inputs stay default teal. Attack non-name fields untouched. Browser: four attack names mid; 20 attack-row inputs default; descriptions/stats/emotions grey slots mid; name hover `rgb(145, 181, 194)`; view `#f3f3f3` unchanged.
deviations from design: none (parity follows live `#f3f3f3` selectors, including h2 offset).
open questions: none


### T-038: Edit Emotional Capacity through the Yb cell
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: edit Yb; Q1 value only; Q2 `≤` stays chrome; Q3 empty → 0)
why: Yb is `≤${capacity}` — the stored number. Bands were all text; there is no `updateCapacity`.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/capacity/Capacity.tsx`; `Capacity.css`; `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.tsx` (pass `pageID` / `updates`); `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `getV2Updates.ts`; `hooks/interfaces/UpdateInterfaces.ts`. Do not change `saveBasicCharacteristics.ts` (already writes `capacity`). Do not swap Na / N / Nb / Y / Ya. Do not add a raw capacity label. Do not edit Trauma or CrP `toLvl`.
result: `updateCapacity` writes `characteristicsInfo.capacity`. Edit Yb is `≤` chrome plus a number input; view stays one `p` `≤${capacity}`. Empty/invalid → 0. Na/N/Nb/Y/Ya stay text. Browser: 8→10 updates Nb/Y/Ya (≤5 / ≤15 / >15), Na stays `<0`; clear → 0; Revert restores ≤8; capacity row height unchanged.
deviations from design: none
open questions: none

### T-037: Draw defense name in the empty header h2 slot
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/page1-view.md, 2026-10-02 (design: name under Input; Q7 replace empty h2; Q8 keep header height)
why: `Defense.name` is assembled and saved (`saveDefenses` already `set name = $1`) but `Defenses.tsx` omits it. The left header span is `<h1>Defenses</h1><h2></h2>`.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Defenses/Defenses.tsx`; `Defenses.css`. Do not change `saveDefenses.ts`. Do not add a third header row or a visible **Input** `em`. Do not change notes.
result: Empty `<h2>` replaced with name `p`/`input`. Initiative 23px/border rules narrowed to `span:last-child`. Name 15px Kalam, 17.38px, no extra border. `saveDefenses` unchanged. Browser: name under **Defenses**; header height 43.59 view and edit; Initiative 23px; Revert restores `''`.
deviations from design: the word **Input** is not drawn as a caption (Q7+Q8: name fills the existing slot, no extra line).
open questions: none

### T-036: Persist and draw Favor divineRelationship
status: done
source: rewrite-ledger/edit-character.md, rewrite-ledger/schema-on-boot.md, 2026-10-02 (design: string under Divine prompt; Q4 `divineRelationship`; Q5 varchar 500; Q6 like notes)
why: The prompt is chrome. There is no stored answer. Favor is `{ anointed, current, max }` only.
scope: `backend/common/interfaces/v2/page1/favor.ts`; `backend/server/db/ensureSchema.ts`; `backend/server/v2/backupTables/page1.sql`; `backend/server/v2/view/assembleV2Character/utilities/pageType1/utilities/getFavor.ts`; `backend/server/v2/view/assembleV2Character/utilities/pageType1/assemblePageType1.ts` (skeleton default); `backend/server/v2/edit/utilities/pageType1/utilities/saveFavor.ts`; `app/src/pages/v2/pageTypes/pageType1/components/Favor/` (`Favor.tsx`, `Favor.css`). `updateFavor` already takes `Partial<Favor>` — no new hook function. Do not change `addFavor` insert beyond table default. Do not reuse relationships / descriptions / notes. Path sits under existing YAML adjacent `app/src/pages/v2/` and unindexed `ensureSchema` / `backupTables`; no new routing key.
result: `Favor.divineRelationship` string; `ensureSchema` `ADD COLUMN IF NOT EXISTS` varchar(500) fail-closed on `divinerelationship`; `getFavor` maps pg lowercase; `saveFavor` writes it. Left column: italic prompt plus notes-style `p`/`textarea`. Browser: empty cell is two lines (34.76px); typed text wraps; Revert restores `''`. `.page-type-one` stayed 1068.
deviations from design: none
open questions: none

### T-035: Teal-tint die cells and Anointed in edit
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: edit teal; Q1 all dice; Q2 darker hover; Q3 Anointed same teal)
why: `.view-edit` fills `input` / `textarea` / `button` / `.fake-button` with `rgba(173, 216, 230)` and hover `rgb(145, 181, 194)`. Die cells are `<p>` and Anointed is a `<span>`, so they stay grey.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.css` (existing `.v2 .view-edit .vitals-v2 .die-row p`); `.../Favor/Favor.css` (existing `.v2 .view-edit .favor-v2 .anointed-box`). Do not change `Vitals.tsx` / `Favor.tsx` structure, die PNGs, `dieIndex` click, or Anointed click. Do not add `fake-button`. Do not wrap dice in `<input>` or `<button>`. Do not `filter` the PNGs. Do not add selectors to `index.css`.
result: `.view-edit` die `<p>` and unchecked Anointed use teal `rgba(173, 216, 230)` and hover `rgb(145, 181, 194)` with `!important`. Checked Anointed stays black including hover. No `fake-button`. Cursor rules kept. Browser: 18 die cells teal in edit, transparent in view; selected outline `2px solid black`; die-row tops unchanged on toggle.
deviations from design: none
open questions: none

### T-034: Insert, update, and clear list rows; wire the widgets
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: v1 array edit; Q1–Q6)
why: `padTo` + `[...Array(max)]` writes empty `{ id: 0 }` rows. v1 keeps only real rows, inserts on blur, removes a row whose fields are cleared.
scope: `backend/common/interfaces/v2/page1/characteristicsInfo.ts` (`Emotion`, `Description`, `Flaw`, `CharacteristicPair`); `backend/common/interfaces/v2/pairInterfaces.ts` (`SkillPair`); `app/src/pages/v2/hooks/updates/pageType1Updates.ts`; `app/src/pages/v2/hooks/updates/getV2Updates.ts`; `app/src/pages/v2/hooks/interfaces/UpdateInterfaces.ts`; `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.tsx` (emotions); `.../descriptions/Descriptions.tsx`; `.../flaws/Flaws.tsx`; `.../reputation/ReputationDisplay.tsx`; `.../socialSuites/components/SocialSuite.tsx`. Do not change Attacks. Do not change backend save SQL (already delete-not-in-ids / update-if-id / insert-if-falsy-id). Caps: emotions 6, descriptions 5, flaws 3, reputations 3, suite description rows 6.
result: `padTo` gone. Five `insert*` append `{ id: 0, key }`. `update*` maps by index and filters empty rows. Call sites pass stored arrays into T-033 widgets. Attacks still four indexed slots. Caps 6/5/3/3/6.
deviations from design: `SkillPair.rank` is `number | ''` so an empty number input is not stored as `0`. Pair `updateReputation` / `updateSocialSuiteDescription` take the full next row (one `apply` per keystroke) instead of `(index, field, value)`.
open questions: none

### T-033: Add v2 DisplaySingleArray and DisplayPairArray
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: v1 array edit; Q1 everything but attacks; Q7 shared widget)
why: v1 list edit is leftover pads plus one extra insert row. v2 always maps `[...Array(max)]`. The shared widgets belong on the v2 view slice, not a new feature folder and not an import of v1.
scope: new `app/src/pages/v2/components/displayArray/` (`DisplaySingleArray.tsx`, `DisplayPairArray.tsx`; optional small CSS only if a class the call site does not already own is required). Do not add files under `app/src/pages/v1/` or `app/src/features/`. Do not import `app/src/pages/v1/components/displayArray`. Path sits under existing YAML adjacent `app/src/pages/v2/`; no new routing key.
result: Widgets on the v2 slice copy leftover + insert-row mechanics, read v2 `EditingContext`, use `makeTempID` for insert keys, and return a fragment. Call sites supply chrome via render props. Wired in the same Execute as T-034.
deviations from design: leftover cells are call-site chrome (empty `span` / `p` / `span.description-row`), not v1’s bare leftover `<p>`, so suite grid lines and emotion 3×2 cells stay. Pair insert remounts via `insertReset` so both uncontrolled fields clear.
open questions: none


### T-032: Restore view boxes; size edit controls only
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: revert T-031 display-side metrics; Q1 empty/filled match via `:placeholder-shown`)
why: T-031 changed view `p`/`h2` and column wrappers (min-height 18px, rank width 28px, suite `p` width 15%, Discount width 42%) so inputs would match. Display must stay at T-029/T-020. Only the control is adjusted. Empty 15px `p` is 17.38px and filled is 18px; a single input `height` cannot match both.
scope: view character adjacency `app/src/pages/View.css`; page-type-1 widget CSS under `app/src/pages/v2/pageTypes/pageType1/` (Attacks, Defenses, Vitals, Favor, GeneralInfo, Stats, Characteristics, SocialSuites, Reputation, Descriptions, Flaws, StrengthNDiscount); swapped `input`/`textarea` in those widgets’ TSX (`placeholder=" "` only). Do not change `index.css` `p` / `p.border`. View-mode baseline for widget CSS is commit `b86b4c6` (T-029, before T-031).
result: Display CSS restored to T-029. `:where` keeps UA reset; filled 15px inputs `height: 1.2em`, empty `:placeholder-shown` `17.38px`, `placeholder=" "` on swapped controls. Input-only copies for attack-name, notes, rank, suites, Flaws, Strength/Discount. `.page-type-one` 1068 both sides. Attack-name input Kalam 12px, not `#bdbdbd`.
deviations from design: Strength/Discount inputs use `width: 0` plus the existing pair `min-width` (not `min-width: 0` / `flex: 1`) so the number cannot grow the row. Discount number is ~4px left / 1px narrower than the overflowing view `p`. Flaws `p` stays shrink-to-content; input is `width: 100%` (step 3) so width cannot match. `:where` also sets `font-size: 15px` / `line-height: 1.2` so `1.2em` is 18px.
open questions: none

### T-031: Match edit inputs to display-tag boxes
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02 (design: inputs match display tags; Q1 everything / no move on toggle; Q2 attack name Kalam; Q3 strip number UA padding)
why: T-029 swapped stored cells to inputs. Global `.v2 input.character-value` `font-size: 15px`, `width: 100%`, `min-height: 17.38px` plus UA input padding reflow the sheet on Edit.
scope: view character adjacency `app/src/pages/View.css`; page-type-1 widget CSS under `app/src/pages/v2/pageTypes/pageType1/` that sizes swapped `p`/`h2` (Attacks, Defenses, Vitals, Favor, GeneralInfo, Stats, Characteristics, SocialSuites, Reputation, Descriptions, Flaws, StrengthNDiscount). Do not change TSX structure, computed cells, or `index.css` `p` / `p.border` display metrics.
result: View.css input UA reset via `:where` (no global 15px/100%/17.38px). Widget pairs copy display boxes. Attack name Kalam 12px, not grey fill. 144 `.character-value` rects match within 1px on Edit; `.page-type-one` height 1068 both sides.
deviations from design: Empty 15px pads use min-height 18px (line-height 1.2) so empty `p` matches the input line box. Notes textarea sets `height: calc(2 * 17.38px)` to crush UA `rows`. Discount column width 42% so number min-content cannot grow the row.
open questions: none

### T-027: Add v2 edit-mode chrome
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02
why: v1 session starts with a side Edit button, `EditingContext`, and `view-edit`. v2 has a sidebar stub and no mode.
scope: view character adjacency `app/src/pages/v2/` (`V2View.tsx`; new `contexts/EditingContext.tsx`; new `components/sidebar/Sidebar.tsx` + `Sidebar.css`).
result: v2 `EditingContext`, `.version-two-shell` flex sidebar, Edit gated on `ownsThisCharacter`, Save/Revert while editing, `view-edit` on the page shell. No Download/Pregen/Quick Edit.
deviations from design: none
open questions: none

### T-028: Local v2 updates, revert snapshot, and save POST
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02
why: v1 keeps a character in the hook, mutates it while editing, POSTs the whole object, and Reverts to a snapshot. v2 hook only loads.
scope: `app/src/pages/v2/hooks/characterHook.tsx`; new helpers under `app/src/pages/v2/hooks/`. Gitignored `frontend-config.ts` (`editV2URL`).
result: Snapshot set only in `captureLoaded` (load + after save). Field helpers call `setCharacter` only. POST `editV2URL + id`. Catalog `index: 1` on general-info change. New list rows use `id: 0`.
deviations from design: `frontend-config.ts` was absent here. A local gitignored stub with `editV2URL` was created so tsc could run. The real config still needs `export const editV2URL` beside `viewV2URL`.
open questions: none

### T-029: Swap page-type-1 stored cells to inputs
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02
why: Edit must toggle every stored drawn cell. Computed and static chrome stay display.
scope: view character adjacency under `app/src/pages/v2/pageTypes/pageType1/`.
result: Stored drawn cells swap to controlled `character-value` inputs (notes: textarea). Anointed click-toggles. Die click sets `dieIndex` to `index+1` or `0`. `toLvl`, Trauma, capacity bands stay text. Defense `name` undrawn.
deviations from design: none
open questions: none

### T-030: Add backend v2 edit owner and persist page type 1
status: done
source: rewrite-ledger/edit-character.md, 2026-10-02
why: v1 POSTs the full character to `/edit/:id`, checks owner, writes, reassembles. v2 has no edit owner. New files only.
scope: new `backend/server/v2/edit/`; `backend/server/vault.ts`; `00-START-HERE.yaml`.
result: POST `/v2/edit/:characterID`. Owner check via `getCharacterOwnerID`. Page-type-1 save tree keyed by `pageID`. L1 route added. Reassemble through existing `getV2Character`.
deviations from design: none
open questions: none

### T-025: Load Kalam Regular and define `.character-value`
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (design: Kalam for character values)
why: Character-object fill-ins must use Kalam 400. Form chrome stays HamletOrNot / oldClaude / Source Sans 3.
scope: unindexed `app/src/index.css`; view character adjacency `app/src/pages/View.css`.
result: Google `@import` includes `family=Kalam:wght@400`. `.v2 .character-value` sets `'Kalam', cursive`. No 300/700, no Fontsource.
deviations from design: selector is `.v2 .character-value` (Order) so attack-name `h2` is not kept on oldClaude.
open questions: none

### T-026: Mark interpolated v2 sheet values with `character-value`
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (design: Kalam for character values)
why: Q4-B: a class on each interpolated node, not all `p`. Q1-B: every v2 sheet page, including existing off-page-1 interpolations.
scope: view character adjacency under `app/src/pages/v2/pageTypes/pageType1/`.
result: `character-value` on listed interpolations (including Temperaments, Movement speeds, Relationships). Positions, die `<img>` cells, `p.slash`, slash spans, Anointed, v1, home unmarked. GeneralInfo has 8 fields (name through toLvl). Browser: name/stat/attackName/notes `Kalam, cursive`; labels `oldClaude`; slash/Positions/dieCell Source Sans 3; `kalamLoaded=true`. `.page-type-one` height=1068 scroll=1073 `overflow=true` (5px). No compression.
deviations from design: none. Order done-check counted GeneralInfo as 7; steps listed 8 interpolations — implemented 8.
open questions: none

### T-024: Draw unlabeled two-line notes under Defense and each Attack
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (design: attack and defense special info)
why: `notes` is already on the payload. The view omits it. Design: unlabeled string below each block’s stats, two value-cell lines minimum, wrap and grow.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Defenses/` (`Defenses.tsx`, `Defenses.css`) and `.../Attacks/` (`Attacks.tsx`, `Attacks.css`).
result: Unlabeled `notes` under Defense and each of four Attacks. `min-height: calc(2 * 17.38px)` (browser 34.76px). Wrap and grow. Defense `name` still hidden. Empty sheet `.page-type-one` 1068px, `overflow=false`.
deviations from design: none
open questions: none

### T-022: Store Current Emotions as a six-slot child table
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/schema-on-boot.md, 2026-10-01 (design: Current Emotions six-cell grid)
why: T-013 stored one varchar on `v2BasicCharacteristics`. Design: child table of `{ id, value }` rows, old string in rank 0.
scope: view character `backend/common/interfaces/v2/page1/characteristicsInfo.ts`; `getCharacteristicsInfo.ts`; `getBasicCharacteristics.ts`; `assemblePageType1.ts` skeleton; new `getCurrentEmotions.ts` beside `getDescriptions.ts`; delete character `deleteCharacteristics.ts` + new `deleteCurrentEmotions.ts`; boot `backend/server/db/ensureSchema.ts`; unindexed `backupTables/page1.sql`.
result: Payload is `Emotion[]`. Table `v2currentEmotions`. Assemble via `getCurrentEmotions` ordered by rank. Old varchar copied to rank 0 then dropped. Delete path added. Live postgres still needs a server restart for `ensureSchema`.
deviations from design: none beyond Order (`rank` as slot; empty varchars not inserted; `pageID` not `characterid`).
open questions: none

### T-023: Draw Current Emotions as a 3×2 Social Suite–style grid
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (design: Current Emotions six-cell grid)
why: The view still paints one string in `.line-shell`. Design: six unlabeled cells, 3 columns × 2 rows, Social Suite grid lines.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/` (`Characteristics.tsx`, `Characteristics.css`).
result: Heading Current Emotions. Six unlabeled `p`s in `repeat(3, 1fr)`, padded from `currentEmotions ?? []`. `#bdbdbd` 1px borders, min-height 17.38px. `.line-shell` removed. Browser: empty and filled 3×2 grids; `.page-type-one` 1068px, `overflow=false`; Favor stays on the card.
deviations from design: none
open questions: none

### T-021: Replace Vitals Die labels with polyhedral PNGs
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (design: vitals die glyphs)
why: Doom, Damage, and Stress still paint `d4`…`d20` text. Design: those six cells show the attached die PNGs.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Vitals/` (`Vitals.tsx` `DieRow`; `Vitals.css`); unindexed `app/src/assets/images/` (same slot as `bonfire-wordmark.png`). Do not change `dieIndex` storage, assemble, or v1 Integrity `d4!` copy.
result: Die cells are `d4.png`…`d20.png` with `alt` d4–d20. Grey boxes kept. Selected is Positions outline, not fill. `dieIndex` 0 still draws all six. v1 `d4!` untouched. Browser: `.page-type-one` 1068px (1036 + card padding), `overflow=false`; Attacks stay on the card.
deviations from design: none beyond Order (Positions 2px outline; no glyph shrink).
open questions: none

### T-019: Remove extra Favor boxes and Attack/Defense underlines
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Those decorations are not on the blank sheet.
scope: `Attacks.css`, `Defenses.css`, `Favor.css`
result: Attack and Defense value underlines removed. Favor number and anointed outline boxes removed. Anointed checked fill and Favor left divider kept.
deviations from design: none
open questions: none

### T-020: Give page-type-1 value cells a one-line min-height
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Empty value cells collapse. Height must come from min-height, not from T-019 chrome.
scope: page-type-1 component CSS value cells
result: Value `p`s and empty attack `h2` names use `min-height: 17.38px`. Capacity slash unset. `PageType1.css` heading `h1` still 14px.
deviations from design: unused `Relationships.css` still has `min-height: 14px` (Relationships is not on this page).
open questions: none


### T-016: Treat missing descriptions as an empty list
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01 (view crash)
why: `DescriptionsDisplay` calls `descriptions.map`. A viewed character can omit the key.
scope: `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/descriptions/Descriptions.tsx`
result: Maps and pads from `const rows = descriptions ?? []`. No convictions fallback.
deviations from design: none
open questions: none

### T-017: Apply schema on boot and rename convictions to descriptions
status: done
source: rewrite-ledger/schema-on-boot.md, rewrite-ledger/page1-view.md, 2026-10-01
why: Live DB never received T-013/T-014 DDL. Descriptions is the convictions store renamed.
scope: `backend/server/db/ensureSchema.ts`; `vault.ts`; `backupTables/page1.sql`; v2 characteristics assemble/delete; `characteristicsInfo.ts`.
result: `start()` awaits `ensureSchema` before listen. `currentEmotions` added if missing. `v2convictions` renamed to `v2descriptions` (drop empty T-014 table if both exist). v2 payload has `descriptions` only. `getConvictions` / `deleteConvictions` removed.
deviations from design: `query()` swallows errors; script verifies `information_schema` and throws if a patch did not land.
open questions: none

### T-018: Rename v2 social-suite keys and description tables
status: done
source: rewrite-ledger/page1-view.md, rewrite-ledger/schema-on-boot.md, 2026-10-01
why: Labels already changed (T-012). Storage keys and description tables were still empathize / lecture / tempt.
scope: `ensureSchema.ts`; `getSocialSuites.ts`; `deleteSocialSuites.ts`; `SocialSuites.tsx`; assemble skeletons; `backupTables/page1.sql`.
result: Keys and tables are influence / inform / inspire / intimidate. `suiteID` 1–4 unchanged.
deviations from design: none
open questions: none


### T-012: Relabel and reorder page-type-1 social suites
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Sheet labels are Influence / Inform / Inspire / Intimidate. The view still draws Empathize / Lecture / Intimidate / Tempt.
scope: view character sheet adjacency `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/components/socialSuites/SocialSuites.tsx`. Do not rename `SocialSkillSuites` keys, `suiteID` values, or `v2*Descriptions` tables.
result: Labels are Influence / Inform then Inspire / Intimidate. Payload keys and suiteIDs unchanged.
deviations from design: none
open questions: none

### T-013: Bind Current Emotions to a new basic-characteristics string
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Current Emotions is three empty lines. Design: new stored field, one string.
scope: view character `backend/server/v2/view/assembleV2Character/utilities/pageType1/utilities/getCharacteristics/` (`getBasicCharacteristics.ts`, `getCharacteristicsInfo.ts`); `backend/common/interfaces/v2/page1/characteristicsInfo.ts`; `assemblePageType1.ts` skeleton; view adjacency `app/src/pages/v2/pageTypes/pageType1/components/Characteristics/Characteristics.tsx`; unindexed schema snapshot `backend/server/v2/backupTables/page1.sql`.
result: `currentEmotions` is on the interface, assemble path, and one bound line in the view. Column recorded in `backupTables/page1.sql`.
deviations from design: live ALTER not applied; this environment has no `server-config` / postgres.
open questions: none

### T-014: Bind Descriptions to a new stored list
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Descriptions currently maps `convictions`. Design: a new stored field, not convictions, goals, or relationships.
scope: view character `backend/common/interfaces/v2/page1/characteristicsInfo.ts`; `getCharacteristicsInfo.ts`; `getDescriptions.ts`; `assemblePageType1.ts`; `Descriptions.tsx`; `Characteristics.tsx`; delete character `deleteDescriptions.ts`; `backupTables/page1.sql`.
result: Descriptions bind `descriptions`. `getDescriptions` / `deleteDescriptions` added. Convictions stay on the payload and are not drawn. Table recorded in `backupTables/page1.sql`.
deviations from design: list shape `{ id, value }[]` padded to 5 taken from the existing widget. Live CREATE not applied; no postgres in this environment.
open questions: none

### T-015: Draw no die selection when dieIndex is 0
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: `DieRow` treats `dieIndex` 0 as d4 (`index === dieIndex`). Design: 0 is no selection. Defaults and empty vitals already store 0.
scope: view character adjacency `app/src/pages/v2/pageTypes/pageType1/components/Vitals/Vitals.tsx` (`DieRow` only).
result: `selected` only when `dieIndex > 0 && (dieIndex - 1) === index`. Defaults stay 0.
deviations from design: 1–6 → d4–d20 as recorded on `page1-view.md`.
open questions: none


### T-009: Lay out page-type-1 left column to match the blank sheet
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Left column was a partial stack (general info, stats, characteristics including Goals/Temperaments/Relationships, movement). The sheet’s left column is Name through Favor.
scope: `app/src/pages/v2/pageTypes/pageType1/` (view character sheet adjacency): `PageType1.tsx`, `GeneralInfo/`, `Stats/`, `Characteristics/` (capacity, social suites, reputation, strengthNDiscount, descriptions, flaws), `Favor/`.
result: Left column order is Name through Favor. Cultural Strength kept. Goals/Temperaments/Relationships/Movement not imported on this page. Current Emotions is empty lines; Descriptions bind to convictions. Suite names left as Empathize/Lecture/Intimidate/Tempt.
deviations from design: none (verified the premature execute against the steps)
open questions: Social suite display names; Current Emotions vs goals; Descriptions vs convictions.

### T-010: Lay out page-type-1 right column to match the blank sheet
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: Right column was a placeholder (`Right`). The sheet’s right column is Positions, Doom, Damage, Stress, Defenses, Attacks. The designer added a Bonfire wordmark at the top of that column, which the blank PDF does not have.
scope: `app/src/pages/v2/pageTypes/pageType1/`; `app/src/assets/images/bonfire-wordmark.png`.
result: Wordmark mounted first in the right column. Positions, vitals, defenses, and four attacks follow. Spacing tightened. Measured `.page-type-one` at 1068px (1036 content + 16px card padding); right-column content ended at ~788px, no overflow.
deviations from design: none
open questions: dieIndex 0 as d4 vs unset; whether to draw defense name/notes and attack notes.

### T-011: Assign basic characteristics onto the page-type-1 payload
status: done
source: rewrite-ledger/page1-view.md, 2026-10-01
why: `getCharacteristicsInfo` discarded `getBasicCharacteristics`’s return, so capacity, Cultural Strength, social skill discount, and temperaments never reached the view.
scope: `backend/server/v2/view/assembleV2Character/utilities/pageType1/utilities/getCharacteristics/getCharacteristicsInfo.ts`
result: Assigns capacity, culturalStrength, socialSkillDiscount, and temperaments in place. Spread-return pattern has 0 hits.
deviations from design: none
open questions: none


### T-008: Split nested view folder into two FSD page slices
status: done
source: rewrite-ledger/fsd-colocation.md, 2026-10-01
why: Designer chose two view page slices, not one nested view folder with v1/v2 inside.
scope: former nested view folder under `app/src/pages/`; `app/src/routes/AllRoutes.tsx`; `00-START-HERE.yaml` view routing keys. Home slice and backend paths unchanged.
result: `git mv` to `app/src/pages/v1` and `app/src/pages/v2`. `View.css` is `app/src/pages/View.css`, imported by both slices. Home and create-character paths unchanged. No `app/src/app`, `widgets/`, `features/`, `entities/`, or `shared/` created. Backend unmoved.
deviations from design: Slice names `v1`/`v2` taken from observed folders because execute was ordered while names were unset. `View.css` kept as a sibling of both slices rather than creating `shared/`.
open questions: none

### T-005: Add AGENTS.md as agent entry to L1 and the ledger
status: done
source: recorded gap “no AGENTS.md”; session 2026-10-01
why: Agents must route through root panels instead of scanning.
scope: `AGENTS.md`; `00-START-HERE.md` / `.yaml`; `rewrite-ledger/00-START-HERE.md` / `.yaml`.
result: `AGENTS.md` points at L1, vocabulary, ledger, unindexed rule, and FSD-later. Gap removed.
deviations from design: AGENTS.md does not route CODE-LAYOUT-STANDARD as current tree law; designer adopted FSD for a later transformation.

### T-006: Tighten L1 from unindexed misses
status: done
source: index next-steps 2026-10-01 item 3
why: Files that implement an accepted objective were listed unindexed (home rows, header, v1 widgets, contracts, SQL).
scope: `00-START-HERE.yaml` `routing` and `unindexed`.
result: Promoted home row display, header, App login bootstrap, v1 displayArray/textArea, view/home CSS, v1/v2 interfaces, v1 dictionaries, and v1 query SQL onto existing features. Remaining unindexed is shell/machinery (38 files). Completeness still holds.
deviations from design: none

### T-007: Context-loss review for L2/L3
status: done
source: anne-index applying-to-code; session 2026-10-01 item 4
why: L2/L3 only if a miss the front panel cannot carry.
scope: `rewrite-ledger/l2-l3-deferred.md`
result: No such miss after T-006. L2/L3 not added. Format remains unset.
deviations from design: none


### T-003: Completeness pass excluding dist/
status: done
source: rewrite-ledger/feature-index.md, 2026-09-30
why: An unrouted source file is an index gap. Generated `dist/` is excluded by decision.
scope: `00-START-HERE.yaml` `unindexed`; source under `app/src`, `backend/`, `replaceScripts/`.
result: 372 source files are either under a routing primary/adjacent path or named in `unindexed`. Mechanisms (redux, db, vault.ts, replaceScripts, common contracts) listed unindexed; no new features invented. `dist/` is in excludes and not a routing target.
deviations from design: none
open questions: none (mechanisms listed unindexed as specified)

### T-002: Map each accepted feature to backend primary and frontend adjacency
status: done
source: rewrite-ledger/feature-index.md, 2026-09-30
why: Index-in-place needs current paths. Backend is primary when the feature spans surfaces.
scope: `00-START-HERE.yaml` `routing`.
result: Twelve inventory rows mapped. PDF has no backend; primary is now `app/src/pages/v1/hooks/utilities/downloadUtilities.ts` (path updated by T-008). Create character maps to `backend/server/v2/add/`.
deviations from design: download v1 PDF primary is frontend-only (no backend path).

### T-004: Remove HomeController.addCharacter
status: done
source: rewrite-ledger/feature-index.md, 2026-09-30 (v1 create permanently excluded)
why: v1 will never add characters. `HomeController.addCharacter` inserts into `cvcharactermain` and is not mounted. It is not the v2 Create character path.
scope: `backend/server/controllers/home/HomeController.ts`; `backend/server/v1/queries/home.ts`.
result: Deleted `addCharacter` and unused imports from HomeController. Removed `insertCharacter` and `characterCount` SQL. Home GET/DELETE and v2 add path unchanged.
deviations from design: none

### T-001: Add repository front panels that own the feature index
status: done
source: rewrite-ledger/feature-index.md, 2026-09-30
why: L1 for the repo does not exist. The feature index lives on the root panels, not in the ledger.
scope: `00-START-HERE.md` and `00-START-HERE.yaml` at repo root (now the navigation owner).
result: Root panels added. YAML routing keys match the accepted inventory plus aliases; `primary`/`adjacent` left empty for T-002. No v1 create-character key. Vocabulary lives on the repo human panel. Ledger routes L1 to the root YAML.
deviations from design: none

