## 2024-05-18 - Prevent XSS and Reverse Tabnabbing in ConceptCard
**Vulnerability:** The `ConceptCard.vue` component allowed external link injection via the `link` prop without sanitizing `javascript:` URIs (XSS vector) and opened links in the same tab, or potentially without `noopener noreferrer` if modified in the future.
**Learning:** In Vue, template bindings (`:href="link"`) do not automatically sanitize `javascript:` URIs. Dynamically generated links should always be validated.
**Prevention:** Compute a safe version of the link using `computed()`, trimming whitespace and stripping `javascript:` prefixes. Additionally, automatically append `target="_blank"` and `rel="noopener noreferrer"` for links detected as external.
