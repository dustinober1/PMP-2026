## 2024-03-20 - Excessive I/O in Component Watches
**Learning:** `localStorage.setItem` inside a 1-second interval (like a timer) creates noticeable main-thread jank when combined with heavy component trees (like an exam component containing 180 questions). Every watcher trigger forces the browser to serialize the whole state payload.
**Action:** Throttle the save frequency of intervals/timers to something like every 10 seconds (using modulo `val % 10 === 0`) to provide a quick performance win and reduce I/O overhead.
