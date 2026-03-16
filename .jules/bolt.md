
## 2026-03-16 - Prevent Unnecessary Deep Reactivity with `markRaw` for Static Data Collections
**Learning:** Loading large arrays of static objects (e.g., test questions, options, feedbacks) into a Vue `reactive()` object causes a significant performance hit because Vue deeply instruments every property. This leads to slow initialization times and excessive memory usage for data that won't ever be dynamically modified internally once loaded.
**Action:** Always wrap large, read-only static collections with `markRaw()` (e.g. `markRaw(buildSessionQuestions(seed))`) before assigning them to a `reactive` or `ref` state. This opts the collection out of deep reactivity, ensuring O(1) assignment overhead instead of O(N) where N is the total number of nested properties.
