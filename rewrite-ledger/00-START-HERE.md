# Rewrite Ledger

status: active   date: 2026-09-30

## What this owner is for

Project memory for this repository. Records inherited behavior, architectural discoveries, decisions, migration plans, known gaps, design notes, and detailed TODOs. Consult it before rewriting or replacing inherited behavior.

The ledger exposes context. It does not impose coding procedure.

## Designer vocabulary

Canonical: repository `00-START-HERE.md` § Designer vocabulary. Unmarked **character** means v2.

## Who owns changes to its meaning

The designer (the human directing this session). Agents order, execute, and record; they do not invent design.

## What it provides

- `00-START-HERE.md` / `00-START-HERE.yaml`: this owner’s purpose, boundary, and routing
- `TODO.md`: detailed TODOs (proposed, approved, in-progress, done, blocked)
- Topic files (one per topic, added only when a real need appears): decisions, inherited behavior, migration plans, known gaps, design notes

## What it does not own

- Application code, tests, build config, and scripts
- Design-chat research (sources, essays, generic doctrine)
- Coding practices and procedures, unless the user asks to record them
- The live feature index (repository `00-START-HERE` panels)

## Neighboring owners

- Repository front panels: `../00-START-HERE.md` and `../00-START-HERE.yaml` (L1 feature index).
- `../AGENTS.md` — agent entry to those panels and this ledger.
- Current code locations are observed paths, not owners:

- `app/` — Vite/React frontend (`@vault/main` workspace)
- `backend/` — server and common packages
- `replaceScripts/` — post-build replace-in-file configs

Do not park new meaning in `core`, `common`, `shared`, `types`, `utilities`, or root-level `fixtures` when an owner is unclear; stop and ask.

## Where things are

| Need | Go to |
|---|---|
| Agent entry | `../AGENTS.md` |
| Designer vocabulary (“character”) | `../00-START-HERE.md` § Designer vocabulary |
| TODOs | `TODO.md` |
| Feature-index decision | `feature-index.md` |
| Feature inventory (accepted) | `feature-inventory.md` |
| Feature index (L1) | `../00-START-HERE.yaml` |
| L2/L3 | `l2-l3-deferred.md` |
| FSD colocation | `fsd-colocation.md` |
| v2 page-type contract | `v2-page-type.md` |
| Page type 1 first-page view / Goal | `page1-view.md` |
| Page type 2 skills view | `page2-view.md` |
| Page type 3 NPCs & Equipment view | `page3-view.md` |
| Page type 4 general notes sheet | `page4-view.md` |
| Notes sheet name / name a General Notes sheet | `page4-view.md` |
| Blank sheet (`/v/blank`) | `blank-sheet.md` |
| Combined blank-sheet header icon | `header-blank-sheets.md` |
| Safehouse | `safehouse.md` |
| Link safehouse to character | `character-safehouse-link.md` |
| Safehouse Damage Healing page, healing times, healing rows, Income Sources | `safehouse-damage-healing.md` |
| Safehouse Stress Healing page, Item Treasury, page type 3 | `safehouse-stress-healing.md` |
| Safehouse General Notes page / Excalidraw notes | `safehouse-notes.md` |
| Clan | `clan.md` |
| Clan Sigil / Sigil Excalidraw modal | `clan-sigil.md` |
| Link clan to character | `character-clan-link.md` |
| Download a character | `download-character.md` |
| Edit character sheet | `edit-character.md` |
| Add sheet page (same type as the card) | `add-page-type-1.md` |
| Page reorder | `page-reorder.md` |
| Delete the sheet above a gutter | `delete-sheet-page.md` |
| Quick view inputs (page type 1) | `quick-view-inputs.md` |
| Sheet quick nav | `sheet-quick-nav.md` |
| Session phases | `phases.md` |
| Schema on boot | `schema-on-boot.md` |
| Textarea height and length | `textarea-limits.md` |
| Code | `../00-START-HERE.yaml` `routing` |
| Layout standard | later transformation uses FSD layer names; skill fallback `CODE-LAYOUT-STANDARD.md` is not the target taxonomy |

## Ledger hygiene

- One canonical home per fact. Link instead of copying.
- Date entries. Mark superseded decisions as superseded; do not delete the history that explains current code.
- Add a topic file only when a real need appears. Let context-loss reviews shape the layout.
