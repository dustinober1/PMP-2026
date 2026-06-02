## 2026-06-02 - Added Security Headers
**Vulnerability:** Missing security headers on hosting
**Learning:** Setting security headers at the hosting level protects against XSS, clickjacking, and MIME sniffing.
**Prevention:** Always include basic security headers in deployment config (like `firebase.json`)
