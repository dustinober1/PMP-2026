## 2025-05-18 - Missing Security Headers in Firebase Hosting
**Vulnerability:** The application was missing basic HTTP security headers (e.g., Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options) in its `firebase.json` hosting configuration.
**Learning:** Static site hosting like Firebase doesn't automatically apply strict security headers by default. This can leave the application exposed to clickjacking, MIME-type sniffing, and man-in-the-middle attacks if not explicitly configured.
**Prevention:** Always explicitly define a comprehensive `headers` block for the `**` source in `firebase.json` to enforce strict security policies across all routes.
