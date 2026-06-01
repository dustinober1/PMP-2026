## 2025-06-01 - Missing Security Headers in Firebase Hosting

**Vulnerability:** The application was deployed via Firebase Hosting but lacked essential security headers (e.g., Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security).

**Learning:** Firebase Hosting does not apply security headers by default. They must be explicitly configured in the `firebase.json` file. This is a common gap in single-page applications and static sites.

**Prevention:** Always verify that `firebase.json` (or the equivalent hosting configuration) includes a `headers` array that applies best-practice security headers to all routes (`**` or `**/*`).
