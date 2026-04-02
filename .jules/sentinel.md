## 2025-04-02 - Added Subresource Integrity for External Scripts
**Vulnerability:** External script loaded from a CDN without a Subresource Integrity (SRI) check.
**Learning:** Even dynamically injected scripts should utilize SRI to protect against supply chain attacks if the third-party provider is compromised.
**Prevention:** Always generate an SRI hash (`sha384-`) for external scripts using tools like `openssl` and ensure the script tag sets `integrity` and `crossorigin` attributes.
