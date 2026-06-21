## 2023-10-27 - Throttled localStorage I/O on tick updates
**Learning:** Found that `ExamSimulator.vue` tied a `localStorage.setItem` call directly to an `elapsedSeconds` tick inside a Vue `watch`. Since timers run every 1 second, this blocked the main thread and caused micro-stutters every second with a full JSON stringify.
**Action:** Decouple time-based state ticks from generic persistence watchers. Persist intervals specifically (e.g. `if (elapsedSeconds % 15 === 0) persist()`) to balance data loss risk against I/O performance on UI threads.
