## 2024-05-18 - Keyboard Accessible Quiz Options
**Learning:** Interactive div elements mimicking buttons in Vue are inaccessible to keyboard users and lack proper screen reader context unless ARIA attributes are painstakingly added.
**Action:** Use native `<button>` tags instead, leveraging `aria-pressed` to indicate selection state and using `:disabled` with `:hover:not(:disabled)` CSS selectors to manage states after submission cleanly without Javascript preventing pointer events.
