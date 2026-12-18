# Feature inventory
status: accepted   date: 2026-10-04

Unmarked **character** means v2. v1 rows are marked. Sheet widgets are not features.

Home is one page; list objectives stay split by version. Create character stays on that home page slice on the frontend (not a route, not `features/create-character`). Character view slices are `app/src/pages/v1` and `app/src/pages/v2`. The safehouse list and clan list are on that home page as their own cards. Canonical: `fsd-colocation.md`, `safehouse.md`, `clan.md`.

## Unversioned

- Log in
- Log out

## Character (v2)

- List characters
- Create character
- View character sheet
- View blank sheet
- Edit character sheet
- Download character as PDF
- Add sheet page
- Link safehouse
- Link clan
- Delete character

Create character: home footer → `UsersCharactersHook.addCharacter` → `backend/server/v2/add/`. A new character gets page type 1 at index 0, page type 2 at index 1 (`page2-view.md`), page type 3 at index 2 (`page3-view.md`), and page type 4 at index 3 (`page4-view.md`). Existing characters are not backfilled with type 4. Slot limit (Patreon/owner) is a constraint, not a feature.

View blank sheet: `/v/blank` only. One type 1, one type 2, one type 3, same components as the view. Handwritten `character-value` text is empty. Read-only. Hover stays at rest. Not `/view/blank`. Canonical: `blank-sheet.md`.

Edit character sheet: v2 view sidebar → new v2 edit owner. Canonical: `edit-character.md`.

Download character as PDF: view sidebar, not owner-gated, one letter page per card, no pregen, other sidebar buttons locked and Quick Edit view left off while the file is built. Canonical: `download-character.md`.

Add sheet page: while editing, each sheet card’s gutter rests on reorder plus `fa-file-circle-plus`, then a delete of the sheet above that gutter. The uppermost Main Info sheet cannot be removed (`delete-sheet-page.md`). That icon discloses **+ Main Info**, **+ Skills & Abilities**, **+ NPCs & Equipment**, **+ Notes**, **+ Safehouse**, and **+ Clan** for that card only; a far-right `fa-rotate-left` closes them. A character holds at most 15 sheets (types 1–4). Each sheet labeled add inserts a blank of that button’s type; **+ Safehouse** picks an existing safehouse and inserts a link; **+ Clan** picks an existing clan and inserts a link (at most one clan per character); local until Save; catalog stays the first page-type-1. Extra persisted type-1 names are a catalog `fa-user` tooltip on that row, not a second character. Type 2, type 3, and type 4 have no catalog name. Each General Notes sheet has an on-page name (`page4-view.md`); that name is not catalog identity. Canonical: `add-page-type-1.md`. Type 4: `page4-view.md`. Link safehouse: `character-safehouse-link.md`. Link clan: `character-clan-link.md`. Reorder: `page-reorder.md`. Page type 2 layout: `page2-view.md`. Page type 3 layout: `page3-view.md`. Page type 4 layout: `page4-view.md`.

Link safehouse: character stack slots (`pageTypeID` 5) reference a live safehouse; view/quick-edit expand it; Edit shows a name placeholder; catalog `fa-house-heart` / reverse `fa-user`. Canonical: `character-safehouse-link.md`.

Link clan: character stack slots (`pageTypeID` 6) reference a live clan; at most one per character; many characters per clan; view/quick-edit expand it; Edit shows a name placeholder; catalog `fa-flag-swallowtail` / reverse `fa-user`. Canonical: `character-clan-link.md`.

Not present: quick-edit.

Quick view inputs (Unspent CrP, Current Favor, vitals dice, Die Penalty, Current Damage, Current Stress, Current Emotions; type-2 leftover notes; type-3 Relationship P and Gear) are view controls, not a feature. View inputs persist on blur; view die clicks persist `dieIndex`; type-3 flag clicks persist the boolean. A v1-matched sidebar button highlights those locations. Canonical: `quick-view-inputs.md`.

Sheet quick nav is view chrome, not a feature. On a real character, safehouse, or clan view, the sidebar lists each visible page under Show Quick Edit Locations and scrolls to that card. Canonical: `sheet-quick-nav.md`.

## Safehouse

- List safehouses
- Create safehouse
- View safehouse sheet
- View blank safehouse
- Edit safehouse sheet
- Download safehouse as PDF
- Add safehouse sheet page
- Delete safehouse

The list, create, and delete sit in a **Your Safehouses** card on home. View is `/s/:safehouseID`. Blank is `/s/blank` (types 1–3 only; no General Notes). HTTP is `/api/s`. Page catalog is safehouse page type 1 (Functions), page type 2 (Damage Healing: healing chart cells, NPCs, Additional Notes / resources, Income Sources), page type 3 (Stress Healing: same chart, Item Treasury, Resources), and page type 4 (General Notes: Excalidraw, same board as character page type 4). A new safehouse gets types 1–4. Existing safehouses are not backfilled. Slot pool is separate; the formula matches the character footer. Canonical: `safehouse.md`. Type 2: `safehouse-damage-healing.md`. Type 3: `safehouse-stress-healing.md`. Type 4: `safehouse-notes.md`.

## Clan

- List clans
- Create clan
- View clan sheet
- View blank clan
- Edit clan sheet
- Download clan as PDF
- Add clan sheet page
- Delete clan

The list, create, and delete sit in a **Your Clans** card on home, below Safehouses. View is `/c/:clanID`. Blank is `/c/blank` (type 1 only; no General Notes). HTTP is `/api/c`. Page catalog is clan page type 1 (Clan sheet: Clan Name, Capability, Sigil Excalidraw modal in Edit, Gifts, Other Kith, Treasury, Other Kin) and page type 2 (General Notes: Excalidraw). A new clan gets types 1–2. Slot pool is separate; the formula matches the character footer. Glyph `fa-solid fa-flag-swallowtail`. Canonical: `clan.md`. Sigil: `clan-sigil.md`. Link to character: `character-clan-link.md`.

## v1 (ancient)

- List v1 characters
- View v1 character sheet
- Edit v1 character sheet
- Quick-edit v1 character
- Download v1 character as PDF
- Delete v1 character

Excluded: create v1 character (permanent). T-004 removed unused `HomeController.addCharacter`.
