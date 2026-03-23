## 2025-02-23 - Insecure Deserialization & Local Storage Validation
**Vulnerability:** Found multiple instances where JSON data was parsed directly from `localStorage` without validating the object structure or types in `QuizComponent.vue` and `ExamSimulator.vue`.
**Learning:** Client-side storage (`localStorage`) is completely controllable by the user (or by an attacker via a separate XSS vulnerability). Blindly parsing and trusting this data can lead to application crashes (e.g., `NaN` math operations or property access on `undefined`) and insecure deserialization.
**Prevention:** Always treat data from `localStorage` or `sessionStorage` as untrusted input. Validate the type, structure, and values of the parsed JSON object before using it in application state logic.
