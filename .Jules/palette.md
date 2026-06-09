## 2024-05-18 - Added ARIA associations to EVMCalculator inputs
**Learning:** Found instances where input labels were visually grouped but not explicitly associated using `for` and `id` attributes, hindering accessibility. This is a common pattern in standalone Vue components.
**Action:** When working on form inputs, explicitly associate `<label>` and `<input>` elements using `for` and `id` attributes instead of relying purely on visual structure.
