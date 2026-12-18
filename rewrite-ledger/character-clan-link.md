# Link clan to character sheet
status: accepted   date: 2026-12-16

Decision: A character may link **at most one** of the user’s clans. The link is a slim stack slot (`pageTypeID` 6) that stores only `clanID` (live reference). Many characters may link the same clan. View and Quick Edit expand that clan’s pages on the character sheet; character full Edit collapses the link to a name placeholder. Catalog notes the link with `fa-flag-swallowtail` on the character row and linked character names on the clan row. Links do not count toward the 15 sheet-page cap.

Why: Designer Design 2026-12-16 answers 10–11, 14: **+ Clan** after **+ Safehouse**; one clan per character; many characters per clan; `fa-flag-swallowtail`. Safehouse link (`character-safehouse-link.md`) is the stack/expand template; cardinality is stricter than safehouse (safehouse allows many links per character).

Constraints it imposes:

Record:
- `v2CharacterPages.pageTypeID` **6** is a clan link, not a character sheet page type and not a clan page-type body. Child table `v2Page6ClanLink`: unique `pageID`; `clanID` not null referencing `clans(id)`. Applied from `ensureSchema` plus `backupTables/page6.sql` (`schema-on-boot.md`). No backfill. Create character does not insert type 6. `/v/blank` has no type 6.
- Same clan may link from many characters. **One** type-6 row per character. Do not insert a second type-6 on the same character (picker unavailable when one exists; Save refuses `> 1` type-6 in the posted list).
- Payload: `{ type: 6, pageID, clanID, name }` where `name` is that clan’s first type-1 Clan Name (empty display `New Clan`). Missing clan at assemble: omit that link from `pages` (auto-remove). Do not send `type: 404` for a dangling link.

Abilities:
- **Add.** Character edit gutter disclosed set: after **+ Safehouse**, **+ Clan** (`fa-plus` + that text, no tooltip), then `fa-rotate-left`. Click opens an autocomplete over `GET /api/c` for the session user (id + catalog name). **Insert only on commit** (selection). After that card. Temp `pageID <= 0` until Save. No create-clan from the picker. Cap: disclosed counter and file-circle-plus disable use **sheet page count** = types 1–4 only (`sheetPageCap.ts`). Type 5 and type 6 never increment that count. **+ Clan** stays available at the sheet cap when the character has no type-6 yet. When the character already has a type-6 (local or persisted), **+ Clan** is native `disabled` (or omitted) and does not open the picker; tooltip `This character already has a clan.` (exact string). Server full Save refuses when type-6 count in the posted list is `> 1` (`{ message: 'A character may only link one clan' }` or equally clear sentence) and writes nothing for that failure path before page writes. Notes mint cap unchanged (types 1–4 only).
- **View.** When not `isEditing`, each type-6 slot expands the linked clan’s pages (reuse clan page widgets / fetch `GET /api/c/:id`). Play-time field POSTs hit `/api/c/:id/field`. Anyone who can view the character sees the expansion (no extra clan ownership gate). Quick Edit location wash includes those play-time cells (`quick-view-inputs.md`). The sheet quick nav lists each expanded page, and one `Temporary` row while that clan is loading (`sheet-quick-nav.md`).
- **Edit.** While character `isEditing`, do not mount clan sheets and do not run clan full-edit. Each type 6 is one placeholder box showing `name` only, leading `fa-flag-swallowtail`. If the placeholder links out to the clan (`/c/:id`), that id is **`page.clanID`**, never `page.pageID`. Unlink only via gutter delete; no re-pick on the box (after unlink, **+ Clan** is available again). Full character Save persists type-6 rows (index + `clanID`) only; it does not write clan body fields.
- **Reorder / delete.** Type 6 uses the same resting gutter reorder and armed delete as types 2–5. Not protected like the first Main Info. Local until Save. Omitted type-6 ids are deleted on Save (`deleteOmittedPages` includes 6).
- **Orphans.** Clan delete removes link child rows and their `v2CharacterPages` rows for every character. Assemble and Save also drop links whose `clanID` no longer exists.
- **Catalog (character).** When a type-6 link is persisted, `fa-solid fa-flag-swallowtail` sits in its own slot **immediately after** the safehouse `fa-house-heart` slot on the character row (`CharacterRow`). Tooltip: that clan’s name (one line), empty → `New Clan`. Payload `linkedClanName: string | null` (or a one-element `linkedClanNames` — prefer single `linkedClanName` because cardinality is one). Unsaved local links do not appear. Icon click is row open. Reuse `my-tooltip`. After a successful full character Save, `updateCatalogInfo` must rewrite `linkedClanName` from the saved type-6 (or `null` when unlinked) so the home cache shows the flag without a list refetch. Leave-warn catalog restore must set `linkedClanName` from the revert snapshot with the same parity as extras and safehouse names (`edit-character.md`). Do not write `linkedClanName` on add/delete click.
- **Catalog (clan).** When one or more characters link this clan, `fa-solid fa-user` sits in its own slot **immediately after** the existing `fa-flag-swallowtail` extras slot on the clan row. Tooltip: character catalog names (first type-1), one per line, empty → `New Character`. Payload `linkedCharacterNames: string[]` on clan home info. Character Save does not patch that reverse list (same as safehouse `linkedCharacterNames` after a character Save); it refreshes on the next clans list GET.
- **Blank / PDF.** No type 6 on `/v/blank`. Character PDF does not include linked clan pages (placeholder must not use a downloadable `.page` card; expanded view is off during download the same way Quick Edit is forced off).

Rejected:
- Copying or forking clan pages into character tables.
- Counting type 6 toward `SHEET_PAGE_MAX`.
- Many clans per character (Safehouse-style many links).
- Clan full-edit while the character is in Edit.
- Inserting an empty unresolved slot before picker commit.
- Create-clan from the picker.
- Link UI on blank; linked sheets in character PDF.
- A `features/` slice; a shared relation framework.
- Reusing `fa-house-heart` for clan chrome.

Touches: `backend/common/interfaces/v2/`; `backend/server/v2/view/`; `backend/server/v2/edit/`; `backend/server/v2/delete/`; `backend/server/controllers/home/v2/getCharacters.ts`; `backend/server/clan/` (list + delete cleanup); `backend/common/interfaces/characterInterfaces.ts`; `backend/common/interfaces/clan/`; `app/src/pages/v2/`; `app/src/pages/clan/` (reuse widgets only); `app/src/pages/home/`; unindexed `ensureSchema.ts` / `backupTables/page6.sql`; `00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`; `add-page-type-1.md`
TODOs: T-245–T-247, T-249–T-255 (done); catalog after Save / leave-warn restore: T-271, T-272; sheet quick nav: T-292 (`sheet-quick-nav.md`)

Revised 2026-12-16 (Design: catalog after Save; reverse = safehouse):
- Unsaved local links do not appear — **retained**.
- Successful full Save rewrites character-row `linkedClanName` from the saved payload — **required** (was missing in the Save `updateCatalogInfo` path).
- Leave-warn restore includes `linkedClanName` with extras/safehouse parity — **required**.
- Character Save does not patch clan-row `linkedCharacterNames` — **retained** (matches safehouse reverse).

Revised ledger pointers:
- `clan.md`: character link FK lives on `v2Page6ClanLink`.
- `v2-page-type.md`: type 6 is a link slot in `V2View`, not a clan page-type body.
- `schema-on-boot.md`: allow `v2Page6ClanLink.clanID` → `clans`.
- `add-page-type-1.md`: disclosed set — **+ Clan** after **+ Safehouse**; cap still types 1–4 only.
- `character-safehouse-link.md`: character catalog icon order — clan `fa-flag-swallowtail` after safehouse `fa-house-heart`.
