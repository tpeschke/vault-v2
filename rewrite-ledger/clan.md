# Clan
status: accepted   date: 2026-12-16

Decision: A clan is its own record, with the same sheet abilities as a safehouse (list, create, view, blank, edit, download, gutter add/reorder/delete, quick-edit wash, delete) and its own page catalog. Page type 1 is the Clan sheet from the official Clan Sheet blank. Page type 2 is General Notes (Excalidraw, same board as character/safehouse notes). Browser view is `/c/:clanID`. Blank is `/c/blank`. HTTP is under `/api/c`. The user’s clans are listed in a **Your Clans** card on the home catalog. Character sheets may link to clans (`character-clan-link.md`). Glyph: `fa-solid fa-flag-swallowtail`.

Why: Designer Design 2026-12-16 (Clans) and answers 1–14: Safehouse-parallel abilities; first page matches the uploaded blank; create inserts type 1 + General Notes; blank is type 1 only; Sigil layout chrome (media later in `clan-sigil.md`); Gifts / Other Kith / Other Kin are line lists; Treasury is one textarea; play-time on blur; `/api/c` and `/c`; catalog title Your Clans; gutter **+ Clan**; icon kit-ready.

Constraints it imposes:

Record:
- Tables are owned here and applied from `ensureSchema` plus `backend/server/clan/clan.sql` in the same change (`schema-on-boot.md`). No backfill onto characters or existing users. Clan page rows stay in `clanPages`, not character page-type bodies. Character→clan links are `v2CharacterPages` `pageTypeID` 6 + `v2Page6ClanLink` (`character-clan-link.md`).
- `clans`: `id`, `userID` not null.
- `clanPages`: `id`, `clanID`, `index`, `pageTypeID`. Several rows per clan. `id` is the PK. Do not unique `clanID` alone.
- `clanPage1`: unique `pageID`; `name varchar(250)` default `'New Clan'`; `capability varchar(250)` default `''`.
- `clanPage1Gifts`: `pageID`, `gift varchar(500)`, `because varchar(500)`, `index`. Cap **35** data rows (not counting the insert draft).
- `clanPage1Kith`: `pageID`, `name varchar(500)`, `index`. Cap **22**.
- `clanPage1Kin`: `pageID`, `name varchar(500)`, `index`. Cap **17**.
- `clanPage1` also holds `treasury text` default `''` (or a one-row child; prefer column on `clanPage1`). Character cap **1350** (`textarea-limits.md` key `clanTreasury`). Visual zebra bands **17** (`CLAN_TREASURY_BANDS`), pitch 17.38px.
- `clanPage2`: unique `pageID`; `scene text` default `''` (General Notes).
- Page type id 1 is the Clan sheet. Page type id 2 is General Notes. Neither is a character `pageTypeID`.
- **Sigil** layout chrome: empty box + **SIGIL** bar. Box is a **square** (`aspect-ratio: 1`), border-box, flush with the **SIGIL** bar width (no overhang). Media (Excalidraw modal, store, Edit teal): `clan-sigil.md`. (Revised 2026-12-16: was chrome-only with store deferred.)

Abilities (parallel to Safehouse; v2 character is the sheet-ability template, not v1):
- **List.** Home catalog: a **Your Clans** card below **Your Safehouses**, same card pattern (`V2CharacterDisplay` sibling card). Heading: `fa-solid fa-flag-swallowtail` then **Your Clans**. Rows, then its own add/limit footer. Not a character row. Not inside the Safehouses card.
- **Create.** That footer’s add. `POST /api/c` inserts one clan, one page type 1 at index 0, one page type 2 at index 1 (empty scene). Returns the id. Client opens `/c/:id`. Logged-out create refused. Server does not apply the slot formula (match safehouse/character). Existing clans are not given missing pages.
- **Slot pool.** Separate from character and safehouse counts. Same formula: `(patreon * 20) + 10`, owner sees `∞`. Footer `count/limit`. At limit, add is disabled. Tooltips: `Add New Clan`; `You're unable to add a new Clan. Upgrade Your Patreon For More.`; `Clan Limit. Upgrade Your Patreon For More.`
- **Catalog row.** Clan Name of the first page type 1. Empty stored name displays `New Clan`. Extra persisted type-1 names use `fa-flag-swallowtail` tooltip, one per line, empty extra → `New Clan`. Linked characters use a separate `fa-user` slot after that extras icon (`character-clan-link.md`). Row click opens `/c/:id`. Hover preload stores `GET /api/c/:id` in its own cache map, not character or safehouse caches. Delete is the two-step confirm. `DELETE /api/c/:id` only for owning `userID`; else `{ message: "You Don't Own This Clan" }`. Delete also removes character link rows (`character-clan-link.md`).
- **View.** `GET /api/c/:clanID`. Non-numeric id including `blank` → `{ message: 'Bad ID' }`. Unknown id with no pages → `{ message: 'No Pages' }`. Any caller who can hit the route may view. `ownsThisClan` is session user id equals `clans.userID`.
- **Blank.** `/c/blank` registered before `c/:clanID`. One empty page type 1 only. No page type 2. No fetch, no create, no Save, no field POST. Signed out. Read-only. Hover at rest. Header stays. Sidebar shell stays; Edit, Save, Revert, Show / Hide Quick Edit Locations, and the sheet quick nav hide; Download stays. Canonical nav: `sheet-quick-nav.md`. `character-value` ink empty. Document title `Blank - Bonfire Character Vault`. Header blank destinations: `header-blank-sheets.md`.
- **Edit.** Owner-only Edit. Save and Revert on sidebar. `POST /api/c/:id` is the whole clan. Owner mismatch refuses. Do not trust a body user id. Failed Save restores the draft, stays in edit, `toast.error`. Whitespace-only name does not POST and stays in edit. Backend writes `'New Clan'` when the submitted name is missing or whitespace. Revert exits edit. Save exits edit only after success. Leave-warn only while editing and dirty. Play-time writes do not warn. While editing, field POSTs do not run, except the General Notes scene stroke.
- **Download.** Same sidebar rules as safehouse/character download on this view: not owner-gated, visible on blank, other sidebar buttons locked while the file builds, Quick Edit view forced off, one letter page per `.page`, filename from catalog name or `Blank`. Implement on the clan shell. Do not change `downloadCharacter.ts` or `downloadSafehouse.ts`.
- **Gutter.** While editing, under each clan card, outside `.page`: resting reorder, `fa-file-circle-plus`, delete. Disclosed: **+ Clan**, then **+ Notes**, then far-right `fa-rotate-left` (`Never mind`). **+ Clan** inserts a blank page type 1. **+ Notes** inserts a blank page type 2. Local until Save (a notes stroke may mint earlier). Cap 15, counted on `pages.length`. Sentence `You can only have 15 pages per clan sheet.` Same disable / wrapper tooltip / disclosed counter / Save refusal as safehouse, with this sentence. Constant on the clan contract (`CLAN_SHEET_MAX` / `CLAN_SHEET_CAP_MESSAGE`), not `sheetPageCap.ts`. The first page type 1 cannot be removed (`You can never remove this page.`). Other type-1 sheets and every type-2 use armed delete (`delete-sheet-page.md`). A posted list with no type 1, or a removal that does not stick, is `{ message: "Pages weren't able to be removed" }` and no pages key. A short stored count is `{ message: 'Could not save all sheets' }`. Do not add **+ Clan** or **+ Notes** to the character gutter (character gets **+ Clan** as a link only — `character-clan-link.md`).
- **Quick view.** Character sidebar toggle, on a real clan. Hidden on blank and while editing. Highlights the play-time cells named below.

Page type 1:
- Root `.page.card.page-type-clan` inside a shell that also has class `v2` so `View.css` Kalam and edit washes apply. Shell class `clan-shell`, not `version-two-shell` / `safehouse-shell`. Share the three `Sidebar.css` rules with those shells (flex row, sticky column, button text). Border box 816×1056 (`v2-page-type.md`). Row pitch 17.38px. Text on a data row 15px / line-height 1.2. Official blank is the layout source (upload Clan Sheet - Blank).
- Reuse `Sidebar`, `EditingContext`, and `BlankContext` from the v2 view. Do not fork them. Do not move them to `shared/`. Do not render `V2View`.
- **Header.** **Clan Name** and **Capability** on **one band** (same row; underlined values). Flex ~**2:1** Name:Capability (blank underline lengths ~1.8:1). Labels: oldClaude; Clan Name **18px**; Capability **10px**. Values: Kalam `character-value` / underline, same island as other sheets. Clan Name is Save-only (`p` in view, input in edit, no field POST). Capability is play-time: view and edit both show the input; blur persists when `pageID > 0`, owner, and not editing. Skip the Capability field POST when the blurred string already matches the last-persisted snapshot (character `persistViewField` shape). View Capability `onChange` must not advance that snapshot — only a successful `clanCapability` POST (or full Save / load) does. Do not stack the two fields. One row pitch (**17.38px**) under the band before GIFTS (left column is a flex stack with Gifts; Sigil height must not inflate that gap).
- **Field-POST cache.** After a successful `POST /api/c/:id/field` (any play-time attribute) and after a successful full Save, write the live clan into the clan hover-preload cache (`cacheClan` + `Promise.resolve` clone), same shape as safehouse `cacheLive` / Save cache. Do not leave revisit/hover on the first GET.
- **Columns.** Page grid: left `minmax(0,1fr)`, right column ≈ **229px** (blank sigil/kith/kin width). Gifts / …Because row and header share **~59% / ~41%** tracks (blank divider). No outer gray border on gift/kith/kin lists or treasury (blank-open look). Keep the gifts/…Because column divider.
- **Sigil.** Empty **square** box top-right (`aspect-ratio: 1`, `box-sizing: border-box`); **SIGIL** centered `h1` flush under the box, same width (no right overhang). Gap below bar before Other Kith stays **17.38px** (Sigil + Other Kith are one right-column stack so Gifts height does not open that gap). Do not flush Sigil onto Other Kith. Edit click / modal / `sigil` store: `clan-sigil.md`.
- **Section bars.** Real `<h1>` (HamletOrNot + `.v2 h1`). **GIFTS** / **…BECAUSE**: dual-`h1` on the same ~59/41 tracks as the gift rows. **OTHER KITH**, **TREASURY**, **OTHER KIN**: single `h1`.
- **Gifts.** Line-to-line list: real rows, leftover pads to cap **35**, one insert row while `length < 35`, insert on blur when gift or because is non-empty, `makeTempID`, clear removes when both empty. Row `{ id, key?, gift, because }`. Strings cap 500. Columns ~59/41. Even data rows `#f3f3f3`; first data row white. Input island: Relationships/Functions (`2px 1px`, `background-clip: content-box`).
- **Other Kith.** Under Sigil (after 17.38px gap); section `h1` **OTHER KITH**. Cap **22**; row `{ id, key?, name }`; name cap 500; same insert/clear and island.
- **Above Treasury / Other Kin.** One row pitch (**17.38px**) only — `.clan-bottom { margin-top: 17.38px }`.
- **Treasury.** Bottom-left; section `h1` **TREASURY**. One textarea. Zebra **17** bands at 17.38 pitch, first band white. Clip; no scroll; no grow. Character cap 1350. Play-time blur field-POST when not editing. QE/Edit: Contacts-style teal-over-zebra.
- **Other Kin.** Bottom-right beside Treasury; section `h1` **OTHER KIN**. Cap **17**; same row shape and island as Kith.
- **Quick Edit / Edit wash.** Play-time cells (Capability, gift/because, kith, kin, treasury) take the same teal as the rest of the app under `.view-quick-edit` and `.view-edit`. Do not leave `background: transparent` (or zebra-only backgrounds) without wash overrides. Clan Name on view stays a `p` (no wash). Blank keeps `.blank` no-wash.

Play-time field attributes (shipped with controls): `clanCapability`; `clanGift` / `clanBecause` / `clanGiftInsert` / `clanGiftDelete`; `clanKithName` / `clanKithInsert` / `clanKithDelete`; `clanKinName` / `clanKinInsert` / `clanKinDelete`; `clanTreasury`; `clanNotesScene` (type 2); `clanNotesName` (type 2, view only). Refuse gift/because/kith/kin strings longer than 500. Refuse a notes name longer than 500. Refuse treasury over 1350.

General Notes (page type 2):
- Same Excalidraw board as character page type 4 / safehouse page type 4 (`page4-view.md`, `safehouse-notes.md`). Import `PageType4`; pass `ownsThisClan` as `ownsThisCharacter`. Do not copy the component into the clan slice.
- Payload `{ type: 2, pageID, key?, scene, name }`. Missing child → `scene: ''` and `name: ''`. Name rules: `page4-view.md` (notes name). `ClanView` and `LinkedClanExpand` pass `name` into the `PageType4` object they already build.
- Store: `clanPage2` also has `name varchar(500)` default `''`. Existing rows get `''`; no other backfill.
- Create inserts type 2 at index 1 with `name` `''`. Blank has no type 2. Gutter **+ Notes** inserts type 2 with `name` `''`. Stroke field-POST attribute `clanNotesScene` on `/api/c/:id/field`, including during Edit. Mint when `pageID <= 0` (cap 15 stored sheets); a stroke mint writes the live `name`. View blur field-POSTs `clanNotesName`; while editing the name stays local until full Save. Full Save writes scene and name. Download paints notes like safehouse, including the name band. Cap / toast sentences from `notesScene.ts` with a clan missing-page line. Name longer than 500 is refused with `Notes sheet name is too long`.

HTTP, all under `/api/c`, mounted from `vault.ts`:
- `GET /api/c` list for the session user
- `POST /api/c` create
- `GET /api/c/:clanID` view
- `POST /api/c/:clanID` save
- `POST /api/c/:clanID/field` one cell
- `DELETE /api/c/:clanID` delete

`GET /api/c/blank` is `{ message: 'Bad ID' }`. Constant `clanApiURL = '/api/c'` in gitignored `app/src/frontend-config.ts`.

Frontend page slice is `app/src/pages/clan/`. That revises `fsd-colocation.md`. No `features/`, `entities/`, or `shared/`. No `features/create-clan`. Create stays on the home page slice.

L1 keys, added in the same change as the files they name: list clans, create clan, view clan sheet, view blank clan, edit clan sheet, download clan as pdf, add clan sheet page, delete clan. Character link keys stay on `character-clan-link.md`. View blank clan’s primary is the clan view (same exception as `/v/blank` and `/s/blank`).

Rejected:
- A character page-type body, a `V2View` branch for clan pages, or storing clan fields on the character.
- A shared page-type framework.
- Implementing Sigil media in the original clan ship — **revised**: `clan-sigil.md`.
- Gifts / Kith / Kin as textareas; Treasury as a line list.
- Putting clans in the character or safehouse slot counts or cache maps.
- A character foreign key on `clans` itself (FK lives on `v2Page6ClanLink`).
- Backfill of type 2 onto existing clans (none exist at ship).
- Adding **+ Clan** sheet insert to the character gutter (link only).
- Importing Safehouse Functions UI by path; copy the list pattern locally like Safehouse did for Relationships.
- Stacked Clan Name / Capability rows; equal-size Capability label; flush Sigil→Other Kith; custom section-bar divs instead of `.v2 h1`; list inputs that block Quick Edit teal.

Revised 2026-12-16 (Design: sheet chrome vs blank; designer answers 1–3):
- Header “one band” — **retained**; **revised** with flex ~2:1, Capability label 10px, Clan Name label 13px. Stacked header in Execute — **rejected**.
- Sigil empty square + **SIGIL** bar — **retained**; **revised**: centered `h1`, **17.38px** gap before Other Kith.
- Gifts / Kith / Kin / Treasury black bars — **revised**: real `<h1>` (dual heading for GIFTS/…BECAUSE).
- List/treasury input island and Quick Edit wash — **revised**: match Relationships/Functions/`index.css` / Contacts zebra wash (T-256–T-258).

Revised 2026-12-16 (Design: blank PDF geometry; designer answers 1–4):
- Caps 16/8/10 — **revised** to blank line counts **28 / 20 / 17**; treasury bands **17** (char cap 1350 **retained**). Pitch **17.38** **retained** (vault). Sigil→Kith gap **17.38** **retained**. List outer gray border **retained** (match app).
- Sigil square `aspect-ratio: 1` — **rejected**; blank ≈ **164×229**. Equal gift columns — **rejected**; blank ≈ **59/41**. Clan Name label 13px — **revised** to **18px** (Capability 10px **retained**). Right column fixed 220px — **revised** toward blank ≈ **229px**.

Revised 2026-12-16 (designer: +4 gift rows; drop list borders):
- Gift cap **28** — **revised** to **32**. Kith **20** / Kin **17** / treasury bands **17** **retained**.
- List outer gray border — **revised** off (gift/kith/kin lists and treasury). Gifts/…Because column divider **retained**.

Revised 2026-12-16 (designer: Kith fills to Treasury; one-row gap):
- Kith cap **20** — **revised** to **26** so Other Kith reaches Gifts bottom at gift cap 32.
- `.clan-bottom` margin **8px** — **revised** to **17.38px** (one row).

Revised 2026-12-16 (designer: one-row gap under header):
- Header→GIFTS gap inflated by Sigil-spanned grid row — **fixed**: left column is header + Gifts flex stack with **17.38px** between band and GIFTS. Gift cap **32 → 36** so Gifts still meets Other Kith after the header stack moved up.

Revised 2026-12-16 (designer: square Sigil):
- Non-square blank ratio — **revised** to **square** (`aspect-ratio: 1`). Border-box + full-width `h1` so the box does not overhang the bar. Gift cap **36 → 39** so bottoms still meet Other Kith after the taller square.

Revised 2026-12-16 (designer: −2 Kith rows):
- Kith cap **26** — **revised** to **24**.

Revised 2026-12-16 (designer: −2 Gifts, −2 Kith):
- Gift cap **39** — **revised** to **37**. Kith **24** — **revised** to **22**.

Revised 2026-12-16 (designer: −2 Gifts, −2 Kith again):
- Gift cap **37** — **revised** to **35**. Kith **22** — **revised** to **20**.

Revised 2026-12-16 (designer: +2 Kith):
- Kith cap **20** — **revised** to **22**.

Revised 2026-12-16 (Clan Sigil Excalidraw; designer answers 1–11):
- “Sigil chrome only / later topic” — **revised**: media in `clan-sigil.md`. Square box + **SIGIL** bar — **retained**.

Revised 2026-12-16 (Capability quick-edit; designer answers: keep play-time contract; safehouse-shaped cache; skip if matches):
- Capability play-time always-input + blur `clanCapability` — **retained**.
- Always POST Capability on blur — **revised**: skip when the blurred string matches the last-persisted snapshot; view `onChange` does not advance that snapshot.
- Clan field POST / Save leave the hover-preload cache on the first GET — **revised**: safehouse-shaped `cacheClan` write-through after successful field POST (all attributes) and successful full Save.

Touches: `app/src/pages/clan/`; `app/src/pages/v2/components/sidebar/Sidebar.css`; `app/src/pages/home/`; `app/src/routes/AllRoutes.tsx`; `app/src/components/header/`; `app/src/hooks/UsersClansHook.tsx`; unindexed redux cache slice; `backend/common/interfaces/clan/`; `backend/common/textareaLimits.ts`; `backend/server/clan/`; unindexed `vault.ts` / `ensureSchema.ts`; `00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`; `fsd-colocation.md`; `header-blank-sheets.md`; `schema-on-boot.md`; `clan-sigil.md`
Revised 2026-12-18 (notes sheet name; `page4-view.md`):
- Clan page type 2 payload `scene` only — **revised**: also `name`.
- Import `PageType4` — **retained**. Pass `name` on the object already built for that mount. The shared card draws the `#f3f3f3` fill and `5px` padding (`page4-view.md`).

TODOs: T-234–T-244, T-248; character link: T-245–T-247, T-249–T-255 (`character-clan-link.md`); sheet chrome: T-256–T-258; blank geometry/caps: T-259–T-260; Sigil media: T-261–T-265 (`clan-sigil.md`); Capability quick-edit cache/skip: T-273, T-274; notes name: T-281, T-285, T-286, T-287; sheet quick nav: T-291, T-294 (`sheet-quick-nav.md`)
