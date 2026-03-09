## 2026-03-09 - [Added Security Headers to Firebase Hosting]
**Vulnerability:** Missing HTTP Security Headers (X-Content-Type-Options, X-Frame-Options, Strict-Transport-Security, Referrer-Policy) in the deployed site.
**Learning:** The `firebase.json` configuration only included `Cache-Control` for static assets. This leaves the site vulnerable to MIME-sniffing, clickjacking, and man-in-the-middle attacks when deployed to production.
**Prevention:** Always ensure hosting configuration files (like `firebase.json` or `nginx.conf`) include a baseline set of secure HTTP headers for all routes.
