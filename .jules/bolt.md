## 2024-04-02 - [ExamSimulator LocalStorage Thrashing]
**Learning:** Found a Vue watcher in `ExamSimulator.vue` triggering `localStorage.setItem` every single second because it watched `elapsedSeconds`. This needlessly blocked the main thread during the exam by constantly serializing and writing the exam state to disk.
**Action:** When persisting state that includes time/timers, decouple the high-frequency time updates from the generic reactive save trigger. Instead, batch or throttle the writes (e.g., save every 15 seconds) inside the interval logic.
