## 2025-06-25 - [Add security headers to Firebase hosting]
**Vulnerability:** Missing security headers on Firebase hosting configuration.
**Learning:** The application was deployed via Firebase hosting without basic security headers configured, which could leave it vulnerable to basic attacks like clickjacking and MIME-type sniffing.
**Prevention:** Always configure `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Strict-Transport-Security`, and `Referrer-Policy` when using static hosting services like Firebase.
