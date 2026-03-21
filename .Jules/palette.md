## 2024-03-24 - Interactive Lists as Buttons
**Learning:** Using `<div>` elements with `@click` handlers for lists of selectable options (like quiz answers) breaks native keyboard navigation (Tab, Space, Enter) and screen reader functionality.
**Action:** Always use semantic `<button>` tags with proper `:aria-pressed` states and `:focus-visible` styles for any interactive lists of options.
