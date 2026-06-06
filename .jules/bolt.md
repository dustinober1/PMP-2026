## 2026-06-06 - Asset Optimization
**Learning:** Found significant bandwidth usage from eagerly loading large media assets like audio files (1.6MB MP3s) and external images that appear below the fold.
**Action:** Always add `preload="none"` to `<audio>`/`<video>` components on non-media focused pages, and `loading="lazy"` to external `<img>` tags below the fold.
