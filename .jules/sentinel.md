## 2026-03-31 - Add Security Headers to Firebase Hosting
**Vulnerability:** Missing security headers (X-Frame-Options, X-Content-Type-Options, HSTS, etc.) in Firebase configuration.
**Learning:** Static sites hosted on Firebase do not automatically include security headers. They must be explicitly defined in `firebase.json`.
**Prevention:** Always configure `firebase.json` to include standard security headers to protect against clickjacking, XSS, and enforce HTTPS.
