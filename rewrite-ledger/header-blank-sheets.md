# Combined blank-sheet header icon
status: accepted   date: 2026-12-13

Decision: The header exposes one `fa-solid fa-cards-blank` control. Hovering it opens a light, hug-width dropdown of the blank-sheet links. Character is first: `fa-solid fa-user` then visible text `View Blank Character Sheet` → `/v/blank`. Safehouse is second: `fa-solid fa-house-heart` then visible text `View Blank Safehouse Sheet` → `/s/blank`. Clan is third: `fa-solid fa-flag-swallowtail` then visible text `View Blank Clan Sheet` → `/c/blank`. The trigger is glyph-only (no caret, no tooltip, no accessible name). `/view/blank` stays out.

Why: Two identical `cards-blank` header links were indistinguishable. The designer named one stacked-sheet glyph, hover for the menu, type icons plus the existing tooltip strings as visible labels, and `house-heart` as a kit class that already paints.

Constraints it imposes:
- Owner: `app/src/components/header/` (`Header.tsx`, `Header.css`). Do not add `features/`, `widgets/`, `entities/`, or `shared/`. Do not add a new header file unless the markup cannot stay in `Header.tsx`.
- One trigger in `.icon-shell`, in the slot that currently holds both blank `Link`s (after login/logout, before the home `fa-house`). Icon `fa-solid fa-cards-blank`. `button type="button"`. Not a `Link`. No `aria-label`, `title`, or `my-tooltip` on the trigger. No caret.
- Open on pointer hover of a wrapper that contains the trigger **and** the panel (no gap). Click on the trigger toggles a sticky open class for tap. Leaving the wrapper clears that class. Do not open on focus alone. Do not use `:focus-within` as the open rule. Do not use `role="menu"` / `menuitem`.
- Panel: light background (not header teal), dark text and icons, width hug content (`max-content`). Three rows, character then safehouse then clan. Each row is a React Router `Link`. Leading type icon then the visible text below. No `cards-blank` in the rows. No `/view/blank`.
- Open panel **covers the trigger glyph**: `top: 0; right: 0` (not `top: 100%`), z-index above the button. Flush with the **top of the glyph**, not the 64px header bar. Cover that glyph box only — do not stretch the first row through header padding. Later rows may hang below the glyph. Home `fa-house` stays uncovered and does not shift.
- Resting trigger size **matches the old pair** of `cards-blank` shells: button/glyph width = two header icons (same size as `fa-house`) plus the 25px `.icon-shell a` gap. Height follows the scaled glyph, not the header bar. Login and home icons stay the default header `i` size. Adding the clan row does not retune that resting size.
- Visible text exact: `View Blank Character Sheet`; `View Blank Safehouse Sheet`; `View Blank Clan Sheet`. Icons exact: `fa-solid fa-user`; `fa-solid fa-house-heart`; `fa-solid fa-flag-swallowtail`. Do not add a kit icon file; those classes already work in the kit.
- `aria-current="page"` on the row whose `to` matches the current path (`/v/blank`, `/s/blank`, or `/c/blank`).
- Destinations, signed-out access, and the blank views themselves are unchanged (`blank-sheet.md`, `safehouse.md`, `clan.md`).
- `.icon-shell` spacing matches the old blank `Link`s (`margin-left: 25px` on those anchors). The trigger keeps header icon flame hover (`#b45f06`). Panel links do not inherit white header `i` color.

Rejected:
- A second header `cards-blank` shell after the character blank link (`safehouse.md` T-163).
- A different header glyph for safehouse or clan. Distinction is the menu’s type icons.
- Visible `cards-blank` on the rows; kebab/overflow; split button; caret; trigger tooltip or name `Blank sheets`.
- Click-first or focus-open disclosure as the named open path.
- `role="menu"`. A two-tone stacked trigger. A filled/black safehouse glyph (“black” was a typo for blank).
- Adding kit icon assets. Expanding `app/src/app`, `widgets/`, `features/`, `entities/`, or `shared/`.

Touches: `app/src/components/header/Header.tsx`; `app/src/components/header/Header.css`; `blank-sheet.md`; `safehouse.md`; `clan.md`; `../00-START-HERE.yaml` `view blank sheet` adjacent
TODOs: T-221 (done); cover and size: T-222; clan row: T-248

Revised 2026-12-16 (`clan.md`):
- Two blank rows — **revised**: three rows; clan is third with `fa-flag-swallowtail` and `View Blank Clan Sheet` → `/c/blank`.

Revised 2026-12-13 (cover the glyph):
- Panel under the trigger (`top: 100%`) — **revised**: panel covers the `cards-blank` (`top: 0; right: 0`).
- Trigger at default header `i` size — **revised**: one glyph with the visual weight of the previous two shells (two icon widths + 25px).
