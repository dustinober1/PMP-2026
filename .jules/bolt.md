## 2025-03-18 - Avoid thrashing localStorage.setItem() inside interval timers

**Learning:** In `ExamSimulator.vue`, I found a Vue `watch` on an array containing an `elapsedSeconds` ref that incremented every 1000ms. This caused a `persist()` function (which serializes a large object state to JSON and calls `window.localStorage.setItem()`) to run every single second. Since `localStorage` performs synchronous, blocking disk I/O on the main thread, this caused an incredible amount of unnecessary disk writes over the course of a 4-hour simulated exam (~14,400 writes), leading to micro-stutters and battery drain.

**Action:** When tracking time in Vue/React components and persisting state:
1. Do not place timestamp/interval refs into a blanket watch array that triggers expensive operations.
2. Separate the timer watcher and throttle/debounce it. In this case, running persistence every 30 seconds (`newVal % 30 === 0`) combined with `beforeunload`/`onBeforeUnmount` safety nets reduced writes by 96% without sacrificing data integrity.
