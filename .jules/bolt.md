## 2025-05-15 - [Rendering & CSS Optimization Patterns]
**Learning:** Hoisting static JSX elements and class strings outside React component bodies prevents redundant object creation and string operations on every render. Additionally, `transition: all` is a common but expensive performance anti-pattern that triggers unnecessary layout/paint calculations.
**Action:** Always check for opportunities to hoist static assets (SVGs, class arrays) and replace generic CSS transitions with targeted properties (`transform`, `opacity`, etc.).
