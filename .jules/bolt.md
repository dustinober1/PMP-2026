## 2024-05-18 - Cached Intl.NumberFormat in Vue component
**Learning:** Instantiating `new Intl.NumberFormat` in a render loop or computed property (like formatting currency on user input) is surprisingly slow.
**Action:** When a component requires formatting numbers or currency multiple times, extract the `Intl.NumberFormat` instantiation outside the reactive render function or cache it, resulting in orders of magnitude faster formatting calls.
