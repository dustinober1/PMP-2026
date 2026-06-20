## 2024-06-20 - [Exam Simulator Performance Bottlenecks]
**Learning:** Found two major performance anti-patterns in `ExamSimulator.vue`:
1. `localStorage.setItem` was being called every second because `elapsedSeconds` was in the persistence watcher. This caused synchronous disk I/O to block the main thread 14,400 times during a typical 4-hour exam.
2. A large static dataset (185 questions + answers) was being assigned to a `reactive` object (`session.questions`), causing Vue to recursively create thousands of unnecessary Proxy wrappers upon initialization.
**Action:**
- Always remove high-frequency timer state from watchers that trigger expensive operations like `localStorage` I/O. Use `beforeunload` to catch the state before tab close instead.
- Use `markRaw()` for large, immutable datasets assigned to reactive state to bypass deep Proxy creation, reducing memory overhead and initialization time.
