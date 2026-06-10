## 2026-06-10 - Added ARIA labels to EVM Calculator
**Learning:** Found inputs without id or for attributes in `EVMCalculator.vue`, missing out on label associations. Added `for` on labels and `id` on inputs to fix.
**Action:** Always check form elements for explicit `for` and `id` linking to ensure accessibility and better click targets.
