## 2024-05-24 - Vue Watchers on Timers
**Learning:** Using Vue `watch` on reactive properties that update very frequently (like an `elapsedSeconds` timer) to trigger expensive synchronous operations (like `localStorage.setItem` with `JSON.stringify` of a large object) creates severe performance bottlenecks and garbage collection pressure.
**Action:** Always prefer periodic batching or explicit triggers (e.g. `% 15 === 0` in the interval itself) for saving state driven by high-frequency timers, rather than generic watchers.
