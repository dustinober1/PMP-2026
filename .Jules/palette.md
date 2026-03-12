## 2026-03-12 - Avoid Global Keydown Listeners for Space/Enter
**Learning:** Adding global `window.addEventListener("keydown")` for generic interaction keys like `Space` or `Enter` breaks fundamental browser accessibility (like scrolling) and conflicts with standard interactions for other focused elements on the page. In this case, it broke scrolling and triggered flashcard flips when clicking "Next".
**Action:** Only handle generic interaction keys on specific interactive elements using element-level event listeners (e.g., `@keydown.space.prevent` on a focusable component).
