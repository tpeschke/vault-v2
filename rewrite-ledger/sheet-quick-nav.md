# Sheet quick nav
status: accepted   date: 2026-12-18

Decision: On a real v2 character, safehouse, or clan view, a page list sits in the sticky sidebar under **Show Quick Edit Locations**. Each visible sheet page is one row. Clicking a row smooth-scrolls to that card. The list is hidden during full Edit and on the blanks, and its rows are disabled while a PDF download runs.

Why: The designer asked for a quick nav under the Quick Edit button (2026-12-18) and answered Design questions 1–14 the same day: character, safehouse, and clan; one row per page; hide on full Edit; hide on blank; disable during download; a notes label is the whole row; whitespace-only notes names are not labels; an empty identity name leaves the type name; a page with no identity page above it uses the type name; clan type 1 is `{clanName} Clan`; smooth scroll; no current-page highlight; the list scrolls inside the sidebar; a loading link shows a temporary row. Order answers the same day: the loading row text is `Temporary`; click stays smooth scroll, including when the viewer prefers reduced motion; a name is present only when `trim()` is not empty; an empty owner name uses the type name alone.

Constraints it imposes:
- Surfaces: `/v/:characterID`, `/s/:safehouseID`, and `/c/:clanID`. Not v1. Not `/v/blank`, `/s/blank`, or `/c/blank`. Canonical blank hide revises the blank-sheet rule that a later sidebar control stays visible (`blank-sheet.md`, `safehouse.md`, `clan.md`).
- Visible on the view for any viewer, including a non-owner. Hidden while `isEditing`. Hidden while `isViewSaving`, because the sidebar is the loading indicator then. While `isDownloading`, the list stays mounted and every row is disabled; a click does not scroll. Download still forces Quick Edit off (`download-character.md`).
- The shared sidebar is `app/src/pages/v2/components/sidebar/`. Safehouse and clan import it. Do not edit the v1 sidebar. Do not add `features/`, `widgets/`, or `shared/`. No backend route.
- Sticky column: replace the fixed `height: 150px` on `.version-two-shell`, `.safehouse-shell`, and `.clan-shell` `.sidebar-shell` with `height: auto` and `max-height: calc(100vh - 30px)`. The button cluster stays above the list. The list scrolls inside the remaining column (`overflow-y: auto`). Do not highlight the current page while the sheet scrolls.
- One row per card currently on that view, in stack order. Row text is the composed name. The click target is the existing wrapper: `#sheet-{pageID}` on the three standalone views; `#linked-safehouse-{safehouseID}-sheet-{pageID}` and `#linked-clan-{clanID}-sheet-{pageID}` for pages expanded on a character view.
- Click smooth-scrolls the target to the top of the viewport, including when `prefers-reduced-motion: reduce`. No scroll spy. No required URL hash.
- A name counts as present only when `trim()` is not `''`. The row uses the trimmed string. Stored values are not rewritten.
- Character type 1 **Main Info** uses that page’s `generalInfo.name`. Present name: `{name} Main Info`. Empty name: `Main Info`.
- Character type 2 **Skills & Abilities** and type 3 **NPCs & Equipment** use the nearest type-1 page above them in the character stack. Present owner name: `{name} Skills & Abilities` or `{name} NPCs & Equipment`. No type 1 above, or that owner name empty: the type name alone.
- Character type 4 **Notes** uses that page’s notes `name` when it is present: the row is that label only. Otherwise it uses the nearest Main Info above, same empty and missing rules: `{name} Notes`, or `Notes`.
- Safehouse type 1 **Functions** uses that page’s `name`. Present: `{name} Functions`. Empty: `Functions`. Type 2 **Damage Healing** and type 3 **Stress Healing** use the nearest Functions page above them on that safehouse stack, with the same empty and missing rules. Type 4 **Notes** uses its notes `name` when present; otherwise the nearest Functions name above it, or `Notes`.
- Clan type 1 uses that page’s `name`. Present: `{name} Clan`. Empty: `Clan`. Type 2 **Notes** uses its notes `name` when present; otherwise the nearest Clan page above it: `{name} Notes`, or `Notes`.
- On a character view, a type-5 or type-6 slot contributes one row per expanded page of that linked record, named by the safehouse or clan rules against that record’s own stack. The character Main Info above the link is not the owner name for those rows.
- While a linked safehouse or clan has not loaded, that slot contributes one row whose text is `Temporary`. That row has no card target; a click does not scroll. After load, the `Temporary` row is replaced by that record’s page rows. A failed or empty expand leaves no page rows for that slot.
- Character download unmounts linked expansions (`character-safehouse-link.md`, `character-clan-link.md`). While those cards are unmounted, their page rows leave the list. The remaining rows stay disabled until the download ends.
- This list is view chrome, not a feature-inventory item.

Rejected:
- v1 sheet nav.
- One row per safehouse or clan link while the linked pages are expanded.
- Showing the list during full Edit.
- Showing the list on a blank sheet.
- Hiding the list during download.
- `{label} Notes` when a notes sheet has a label.
- Treating a whitespace-only notes name as a label.
- Prefixing an empty identity name with `New Character`, `New Safehouse`, or `New Clan`.
- Current-page highlighting.
- An instant jump as the click behavior, including under `prefers-reduced-motion: reduce`.
- Any loading-row text other than `Temporary`.

Touches: `app/src/pages/v2/components/sidebar/`; `app/src/pages/v2/V2View.tsx`; `app/src/pages/v2/LinkedSafehouseExpand.tsx`; `app/src/pages/v2/LinkedClanExpand.tsx`; `app/src/pages/safehouse/SafehouseView.tsx`; `app/src/pages/clan/ClanView.tsx`; `rewrite-ledger/quick-view-inputs.md`; `rewrite-ledger/blank-sheet.md`; `rewrite-ledger/download-character.md`; `rewrite-ledger/safehouse.md`; `rewrite-ledger/clan.md`; `rewrite-ledger/character-safehouse-link.md`; `rewrite-ledger/character-clan-link.md`
TODOs: T-291–T-294 (done)
