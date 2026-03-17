## 2026-03-17 - Missing Button Interaction States
**Learning:** Custom UI buttons in Vue SFCs that override global theme variables often miss base interaction states (like `hover` and `focus-visible`).
**Action:** Always verify that custom buttons implement proper `transition`, `:hover`, and `:focus-visible` outlines using existing theme variables to maintain keyboard accessibility and visual feedback.
