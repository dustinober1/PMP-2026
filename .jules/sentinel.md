## 2026-06-17 - [Add Security Headers]
**Vulnerability:** Missing basic security headers (HSTS, X-Content-Type-Options, X-Frame-Options) in Firebase Hosting configuration.
**Learning:** Static sites still require defense-in-depth via HTTP response headers to mitigate client-side attacks (XSS, MIME sniffing, clickjacking).
**Prevention:** Ensure security headers are included in deployment configurations like `firebase.json` by default.