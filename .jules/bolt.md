## 2026-05-31 - Lazy loading media resources in Vue components
**Learning:** Added 'preload="none"' to audio element and 'loading="lazy"' to image element to prevent unnecessary network requests before the user interacts with or scrolls down to the component, especially if it's rendered globally or below the fold (e.g. footer). These are quick, easy, and standard HTML5 features.
**Action:** Always check the 'preload' or 'loading' attribute on media assets such as images and audio, and set them properly to defer loading for elements that are not immediately visible or played.
