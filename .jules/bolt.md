## 2025-05-30 - Intl.NumberFormat Caching
**Learning:** Re-instantiating `Intl.NumberFormat` inside formatter functions like `formatCurrency` is significantly slower than caching the formatter instance.
**Action:** Cache `Intl.NumberFormat` instances outside of formatting functions to avoid redundant instantiations and improve performance.
