## 2024-05-18 - Improve Keyboard Accessibility of Interactive List Options
**Learning:** Found a pattern of inaccessible list options in app components using `div` tags (`QuizComponent.vue`) or missing radio roles for `button` tags (`ExamSimulator.vue`). They visually acted like radios but weren't announced properly or lacked keyboard support.
**Action:** Always verify custom select/radio lists have `role="radiogroup"` on the container and `role="radio"`, `aria-checked`, `tabindex="0"`, and Enter/Space `@keydown` handlers on `div`-based list items.
