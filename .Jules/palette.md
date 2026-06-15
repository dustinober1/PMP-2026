## 2024-06-15 - Keyboard Accessible Quiz Options
**Learning:** Found that custom div-based interactive elements (quiz options) lacked keyboard navigation support, preventing users from taking quizzes without a mouse.
**Action:** Always add `role="button"`, `tabindex="0"`, and keydown handlers (Enter/Space) to `div`s that act as buttons, along with `:focus-visible` styles.
