## 2024-08-01 - The Perils of Micro-Optimization

**Learning:** I attempted to optimize static React components by changing them from functional components (`const C = () => <div />`) to JSX elements (`const C = <div />`). This was a critical error. While it seems like a performance win by avoiding function calls, it breaks React's rendering mechanism. Functional components must be invoked via `<C />`, while JSX elements must be embedded in curly braces `{C}`. My change was incomplete and would have crashed the application.

**Action:** I must never again confuse JSX elements with functional components. I will remember that premature micro-optimizations often introduce bugs and violate core principles like readability and maintainability for negligible performance gains. All future optimizations must be measurable and safe.
