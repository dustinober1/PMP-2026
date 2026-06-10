## 2026-06-10 - Security Headers
**Vulnerability:** Missing security headers in static hosting.
**Learning:** Even static hosting on Firebase needs security headers for defense in depth. Firebase doesn't add security headers by default.
**Prevention:** Always check `firebase.json` or `vercel.json` for security header configurations.
