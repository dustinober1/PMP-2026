## 2024-05-18 - Added `aria-label` to generic "Learn more" links
**Learning:** Generic "Learn more" links without a descriptive aria-label cause accessibility issues as they lack context for screen reader users.
**Action:** Dynamically including a component's title is an easy fix for generic card components to provide proper context.