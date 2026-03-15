## 2024-05-24 - Quiz Option Accessibility
**Learning:** Using `div` with `@click` for quiz options prevents keyboard navigation and lacks semantic meaning for screen readers. Using `button` with `role="radiogroup"` on the container and `role="radio"` with `aria-checked` on the options makes the interactive quiz accessible.
**Action:** Always use semantic `button` elements instead of `div`s for interactive lists or options that users need to click to select, and provide appropriate `role` and `aria-checked` attributes for custom radio button-like behaviors.
