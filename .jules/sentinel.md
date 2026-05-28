## 2024-05-28 - Add Security Headers to Firebase Hosting Config
**Vulnerability:** Firebase Hosting does not inject standard security headers (X-Frame-Options, X-Content-Type-Options, HSTS, Referrer-Policy) by default, leaving static sites vulnerable to Clickjacking and MIME-sniffing.
**Learning:** For SPAs and static sites deployed via Firebase Hosting, security headers must be explicitly declared in `firebase.json` using the `headers` array with a glob pattern like `source: "**"`.
**Prevention:** Always verify that a `firebase.json` deployment file includes basic security headers. Add this to the standard setup checklist for any Firebase-deployed projects.
