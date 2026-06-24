# Bolt's Journal
## 2026-06-24 - Cached Intl.NumberFormat
**Learning:** Instantiating `Intl.NumberFormat` repeatedly inside formatting functions can be an expensive operation. Caching the formatter instance outside the function can lead to ~100x speedup in formatting.
**Action:** Extract `Intl.NumberFormat` instantiations outside of the render/computation paths and reuse them.
