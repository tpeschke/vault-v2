# Link safehouse to character sheet
status: accepted   date: 2026-12-14

Decision: A character may link many of the user’s safehouses. Each link is a slim stack slot (`pageTypeID` 5) that stores only `safehouseID` (live reference). View and Quick Edit expand that safehouse’s pages on the character sheet; character full Edit collapses each link to a name placeholder. Catalog notes links with `fa-house-heart` on the character row and linked character names on the safehouse row. Links do not count toward the 15 sheet-page cap.

Why: Designer Design 2026-12-13/14: gutter **+ Safehouse**, autocomplete, insert on commit, view/quick-edit, Edit placeholder, catalog icons, auto-remove orphans, no blank/PDF links. Code fit: `v2CharacterPages` already orders the stack; a body-less type 5 avoids a parallel list while cap logic counts only types 1–4.

Constraints it imposes:

Record:
- `v2CharacterPages.pageTypeID` **5** is a safehouse link, not a character sheet page type with Functions/Skills bodies. Child table `v2Page5SafehouseLink`: unique `pageID`; `safehouseID` not null referencing `safehouses(id)`. Applied from `ensureSchema` plus `backupTables/page5.sql` (`schema-on-boot.md`). No backfill. Create character does not insert type 5. `/v/blank` has no type 5.
- Same safehouse may link from many characters. One character may link many safehouses. Do not insert a second link to the same `safehouseID` on the same character (picker omits already-linked ids; Save refuses a duplicate).
- Payload: `{ type: 5, pageID, safehouseID, name }` where `name` is that safehouse’s first type-1 Safehouse Name (empty display `New Safehouse`). Missing safehouse at assemble: omit that link from `pages` (auto-remove). Do not send `type: 404` for a dangling link.

Abilities:
- **Add.** Character edit gutter disclosed set: after **+ Notes**, **+ Safehouse** (`fa-plus` + that text, no tooltip), then `fa-rotate-left`. Click opens an autocomplete over `GET /api/s` for the session user (id + catalog name). **Insert only on commit** (selection). After that card. Temp `pageID <= 0` until Save. No create-safehouse from the picker. Cap: disclosed counter and file-circle-plus disable use **sheet page count** = number of pages with `type` 1–4 only (`sheetPageCap.ts` helper). Type 5 never increments that count. Server full Save refuses when that count `> 15`, not when `pages.length > 15`. Notes mint cap unchanged (stored rows of types that are sheets — keep counting stored `v2CharacterPages` that are types 1–4 only, or document if mint still uses total rows; mint must not treat type 5 as a sheet toward 15).
- **View.** When not `isEditing`, each type-5 slot expands the linked safehouse’s pages (reuse safehouse page widgets / fetch `GET /api/s/:id`). Play-time field POSTs hit `/api/s/:id/field`. Anyone who can view the character sees the expansion (no extra safehouse ownership gate). Quick Edit location wash includes those play-time cells (`quick-view-inputs.md`). The sheet quick nav lists each expanded page, and one `Temporary` row while that safehouse is loading (`sheet-quick-nav.md`).
- **Edit.** While character `isEditing`, do not mount safehouse sheets and do not run safehouse full-edit. Each type 5 is one placeholder box showing `name` only. If the placeholder links out to the safehouse (`/s/:id`), that id is **`page.safehouseID`**, never `page.pageID` (the character stack row). Unlink only via gutter delete (`delete-sheet-page.md`); no re-pick on the box. Full character Save persists type-5 rows (index + `safehouseID`) only; it does not write safehouse body fields.
- **Reorder / delete.** Type 5 uses the same resting gutter reorder and armed delete as types 2–4. Not protected like the first Main Info. Local until Save. Omitted type-5 ids are deleted on Save (`deleteOmittedPages` includes 5).
- **Orphans.** Safehouse delete removes link child rows and their `v2CharacterPages` rows for every character. Assemble and Save also drop links whose `safehouseID` no longer exists.
- **Catalog (character).** When one or more type-5 links are persisted, `fa-solid fa-house-heart` sits in its own slot **immediately after** the `fa-user` extra-main slot on the character row (`CharacterRow`). Tooltip: linked names, one per line, empty → `New Safehouse`. Payload `linkedSafehouseNames: string[]` on `CharacterHomeInfo` (index order of type-5 pages). Unsaved local links do not appear. Icon click is row open. Reuse `my-tooltip`. Clan link icon order after this slot: `character-clan-link.md`.
- **Catalog (safehouse).** When one or more characters link this safehouse, `fa-solid fa-user` sits in its own slot **immediately after** the existing `fa-house-heart` extras slot on the safehouse row. Tooltip: character catalog names (first type-1), one per line, empty → `New Character`. Payload `linkedCharacterNames: string[]` on `SafehouseHomeInfo`.
- **Blank / PDF.** No type 5 on `/v/blank`. Character PDF does not include linked safehouse pages (placeholder must not use a downloadable `.page` card; expanded view is off during download the same way Quick Edit is forced off).

Rejected:
- Copying or forking safehouse pages into character tables.
- Counting type 5 toward `SHEET_PAGE_MAX`.
- Safehouse full-edit while the character is in Edit.
- Inserting an empty unresolved slot before picker commit.
- Create-safehouse from the picker.
- Link UI on blank; linked sheets in character PDF.
- A `features/` slice; a shared relation framework.
- Reusing safehouse-row `fa-house-heart` for reverse character links (that glyph is extra type-1 safehouse names).

Touches: `backend/common/interfaces/v2/`; `backend/server/v2/view/`; `backend/server/v2/edit/`; `backend/server/v2/delete/`; `backend/server/controllers/home/v2/getCharacters.ts`; `backend/server/safehouse/` (list + delete cleanup); `backend/common/interfaces/characterInterfaces.ts`; `backend/common/interfaces/safehouse/`; `app/src/pages/v2/`; `app/src/pages/safehouse/` (reuse widgets only); `app/src/pages/home/`; unindexed `ensureSchema.ts` / `backupTables/page5.sql`; `00-START-HERE.yaml`; `rewrite-ledger/feature-inventory.md`
TODOs: T-223–T-232; sheet quick nav: T-292 (`sheet-quick-nav.md`)

Revised ledger pointers:
- `safehouse.md`: “no character foreign key” / “link not part of this decision” — **revised** by this file (FK is on the character link child to `safehouses`).
- `v2-page-type.md`: “safehouse is not a character page type / not a V2View case” — **revised**: type 5 is a link slot in `V2View`, not a safehouse page-type body.
- `schema-on-boot.md`: “Do not add a character foreign key” — **revised**: allow `v2Page5SafehouseLink.safehouseID` → `safehouses`.
- `add-page-type-1.md`: disclosed set and cap — **revised**: **+ Safehouse**; cap counts types 1–4 only.
