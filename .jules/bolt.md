## 2024-05-28 - Avoid Sync Disk I/O in Vue Watchers Bound to Timers
**Learning:** Tying synchronous disk I/O (`localStorage.setItem`) to a 1-second interval timer (`elapsedSeconds`) via a Vue `watch` causes unnecessary main-thread blocking and garbage collection pressure, leading to poor UI performance in applications like ExamSimulator.
**Action:** Remove timer state variables from Vue `watch` arrays that trigger `persist()` and instead throttle/batch these writes inside the `setInterval` directly (e.g., every 10 seconds).
