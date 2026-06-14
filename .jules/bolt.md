## 2025-05-24 - LocalStorage Thrashing in Timers
**Learning:** Watching high-frequency state (like a 1-second interval timer) to trigger synchronous I/O (localStorage) causes main thread blocking and micro-jank, especially when serializing larger objects alongside it.
**Action:** Remove high-frequency state from Vue watchers. Instead, manually trigger persistence inside the interval handler at a lower frequency (e.g., every 15 seconds) while preserving instant saves for actual user interactions.
