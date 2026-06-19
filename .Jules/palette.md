## 2024-06-19 - Initial Learnings

## 2026-06-19 - Add explicit form labels for Vue components
**Learning:** Found an accessibility issue pattern in custom components like EVMCalculator where inputs were wrapped or preceded by labels without explicit `for` and `id` attributes. This prevents screen readers from correctly associating the label with the input.
**Action:** Always ensure that all form inputs have a unique `id` attribute and are explicitly associated with their `label` element using a matching `for` attribute.
