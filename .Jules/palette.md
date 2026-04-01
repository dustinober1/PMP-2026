## 2024-03-24 - Quiz Component Accessibility

**Learning:** Custom interactive components like the `QuizComponent` built using `<div>` elements instead of semantic HTML lack necessary ARIA roles (`radiogroup`, `radio`), `aria-checked` states, and keyboard event handlers (`enter`, `space`), rendering them unusable for screen reader and keyboard-only users.
**Action:** Always add proper ARIA roles and keyboard listeners to `<div>` elements that act as interactive controls (or better, use semantic HTML elements like `<button>` or `<input type="radio">` when possible).
