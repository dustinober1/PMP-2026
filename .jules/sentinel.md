## 2025-02-14 - Add Firebase Security Headers
**Vulnerability:** Missing security headers on hosting.
**Learning:** Default Firebase hosting configurations often omit standard security headers (like X-Frame-Options, X-Content-Type-Options). Adding them provides defense in depth against clickjacking, MIME-sniffing, and XSS.
**Prevention:** Always include a baseline set of security headers in `firebase.json` for any hosted static site.
