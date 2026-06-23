## 2024-10-24 - [Unvalidated Local Storage Parsing]
**Vulnerability:** Local storage JSON was parsed and trusted blindly without structure validation.
**Learning:** Parsing JSON from `localStorage` without validation could allow malformed or malicious data (e.g. from subdomains or other XSS) to alter application state, causing crashes or enabling further exploitation if state determines UI output (data poisoning).
**Prevention:** Always validate the type and structure of objects parsed from `localStorage` using safe checks before assigning them to internal state.
