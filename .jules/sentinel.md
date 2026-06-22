## 2026-06-22 - Add Security Headers to Firebase Hosting
**Vulnerability:** Missing security headers (CSP, X-Frame-Options, etc.) on Firebase Hosting.
**Learning:** Firebase Hosting requires explicit configuration in `firebase.json` to enable essential security headers. Without them, the app is vulnerable to MIME-type sniffing, Clickjacking, and Cross-Site Scripting (XSS).
**Prevention:** Always ensure standard security headers like `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Strict-Transport-Security`, and `Referrer-Policy` are included in the `headers` array of `firebase.json` for all routes (`**`).
