
## 2025-05-15 - [Intl.NumberFormat Optimization]
**Learning:** `Intl.NumberFormat` instantiation is relatively slow. Creating instances inside render cycles or frequently called computed properties/methods (like `formatCurrency` in `EVMCalculator.vue`) causes unnecessary memory allocation and performance overhead when the component re-renders multiple values on the screen.
**Action:** Always instantiate `Intl.NumberFormat` instances outside of frequently called functions/render blocks and reuse the `.format()` method to improve UI responsiveness.
