## 2024-03-30 - Vue 3 reactivity and localStorage throttling
**Learning:** `shallowReactive` in Vue 3 breaks reactivity for deeply nested structures, preventing nested components from updating correctly. We should stick to `reactive` for deeply nested complex objects if inner mutations need to be tracked.
**Action:** When throttling `localStorage` state updates tied to a fast-ticking timer, avoid tying the persist function directly to the ticking variable in a Vue `watch`. Use `setInterval` modulo checks instead to throttle writes, reducing main-thread blocking synchronous disk I/O.
