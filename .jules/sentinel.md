## 2024-05-31 - [Security Headers]
**Vulnerability:** Missing critical security headers (like Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security) in Firebase Hosting configuration.
**Learning:** A static site generator like VitePress often relies on the hosting provider for security headers. Without them, the site is vulnerable to Clickjacking, XSS, and MIME-type sniffing.
**Prevention:** Always add a secure baseline of HTTP headers to static hosting configurations like `firebase.json`.
