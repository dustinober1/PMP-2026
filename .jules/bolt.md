## 2024-03-21 - LocalStorage Thrashing in Timer Loops
**Learning:** Watching a second-by-second timer variable (`elapsedSeconds`) that triggers a synchronous `localStorage.setItem` call on every tick causes main thread blocking and jank, especially when the persisted state is a large object (like an exam session with hundreds of questions).
**Action:** Remove fast-updating timer variables from reactive watchers that trigger persistence. Instead, throttle the save operation inside the interval (e.g., every 15 seconds) or only save on significant user actions (like answering a question).
