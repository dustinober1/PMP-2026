## 2025-05-18 - Missing Security Headers
**Vulnerability:** Firebase hosting configuration (`firebase.json`) was missing basic security headers like `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Strict-Transport-Security`, and `Referrer-Policy`.
**Learning:** Even static applications (like those built with VitePress) need HTTP security headers at the hosting level (Firebase Hosting) to protect users from client-side attacks such as clickjacking and MIME-type sniffing.
**Prevention:** Ensure static hosting configurations include best-practice security headers, especially `X-Frame-Options` and `Strict-Transport-Security`.
