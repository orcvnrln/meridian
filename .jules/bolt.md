## 2025-05-14 - Tailwind CSS Transition Composition
**Learning:** Tailwind's `transition-transform` and `transition-shadow` classes both target the `transition-property` CSS property and do not compose. Using both on the same element will result in one overwriting the other.
**Action:** When multiple specific properties need to be transitioned (to avoid `transition: all`), use a custom CSS class in `index.css` to define `transition-property` with all required properties (e.g., `transition-property: transform, box-shadow;`).
