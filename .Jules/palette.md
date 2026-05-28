## 2026-05-28 - Improve Button Semantics & Accessibility
**Learning:** In the VitePress theme components, several interactive elements (flashcards, quiz options) were implemented as clickable `div` tags. This makes them inaccessible via keyboard and limits screen reader context.
**Action:** Always convert clickable `div` elements to `<button>` tags, add `aria-pressed` states where appropriate, and apply CSS resets (`border: none`, `padding: 0`, `font-family: inherit`, `background-color: transparent`) to maintain the original layout.
