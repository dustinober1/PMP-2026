## 2024-06-01 - Proper Label Association in Calculators
**Learning:** Orphaned labels without corresponding `for` and `id` bindings in interactive components like EVM Calculator impede screen reader compatibility, causing the context of the inputs to be lost.
**Action:** Always ensure that any `<label>` in an educational or interactive tool is explicitly bound to its target `<input>` using `for` and `id` attributes.
