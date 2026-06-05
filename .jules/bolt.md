## 2024-06-05 - Stopped LocalStorage Thrashing in ExamSimulator
**Learning:** `watch`ing a timer ref (`elapsedSeconds`) that increments every second and triggering a `localStorage.setItem` payload write causes serious main-thread blocking and continuous disk I/O over long sessions (like a 4-hour exam).
**Action:** Remove timer refs from Vue watchers if they trigger expensive synchronous operations like localStorage writes. Instead, selectively trigger the operation from the timer interval itself (e.g., every 15 seconds) or rely on state changes like question updates.
