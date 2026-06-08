## 2024-06-08 - Interactive Div Accessibility
**Learning:** Found a pattern in the custom components (like Flashcard.vue) where `div`s are used as interactive elements without semantic HTML, missing essential accessibility features for screen readers and keyboard navigation.
**Action:** Always verify `div`s with `@click` handlers have `role="button"`, `tabindex="0"`, correct keydown event handlers (`Enter` and `Space`), and a clear visual focus indicator (`:focus-visible`).
