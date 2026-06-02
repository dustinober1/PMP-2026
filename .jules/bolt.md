## 2023-10-24 - Expensive LocalStorage Writes on Timer Tick
**Learning:** In Vue, watching a reactive timer variable (`elapsedSeconds`) that updates every second and calling `localStorage.setItem` with a large JSON payload causes synchronous main-thread blocking every second.
**Action:** Remove the timer from the reactive watcher and instead trigger the `persist` explicitly at a throttled interval (e.g., every 10 or 15 seconds) inside the `setInterval` callback.
