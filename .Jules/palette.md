## 2024-05-18 - Interactive Divs vs Buttons for Options
**Learning:** Found that quiz options were built using `<div>` with `@click` handlers, rendering them completely inaccessible to keyboard users (no focus, no Enter/Space selection).
**Action:** Changed interactive `<div>` elements to semantic `<button>` elements and added `aria-pressed` to indicate selection state, ensuring native keyboard accessibility.
