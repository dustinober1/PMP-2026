## 2024-06-24 - QuizComponent Keyboard Accessibility

**Learning:** Interactive `<div @click="...">` patterns exist within the app without keyboard bindings and semantic roles. When creating custom form elements like radio buttons using `<div>`s, screen readers don't know what they are without explicit roles (`radiogroup`, `radio`), and keyboard users can't interact with them without explicit keyboard bindings (`@keydown.enter.space`) and `tabindex` management.
**Action:** Always ensure that custom interactive elements created with `<div>` or `<span>` tags receive the appropriate `role`, `aria-*` attributes, `tabindex`, keyboard event listeners, and visible focus styles to be fully accessible.
