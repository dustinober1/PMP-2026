## 2026-06-16 - Optimize ExamSimulator state persistence & reactivity
**Learning:** In Vue, calling `localStorage.setItem` synchronously in a timer interval blocks the main thread and can cause micro-stutters during heavy client-side operations (like ticking exam timers).
**Action:** Removed redundant localStorage writes triggered by a deep `watch` loop in favor of throttled `persist()` calls inside the interval.
