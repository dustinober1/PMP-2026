## 2024-06-17 - Intl.NumberFormat Optimization
**Learning:** Instantiating `Intl.NumberFormat` inside a formatter function called repeatedly during renders is a performance anti-pattern. It's an expensive operation.
**Action:** Move the instantiation of `Intl.NumberFormat` outside the formatters to reuse the instance.
