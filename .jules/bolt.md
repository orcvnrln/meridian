## 2024-08-01 - Static Components as JSX Constants

**Learning:** Defining purely static React components as constant JSX elements (e.g., `const Chart = <GlassCard>...</GlassCard>`) instead of functional components (`const Chart = () => <GlassCard>...</GlassCard>`) is a significant performance pattern in this codebase. Functional components get recreated on every parent render, forcing React to unmount and remount the component tree, which is expensive. Using a constant JSX element ensures the component instance is stable across renders, eliminating this overhead.

**Action:** When encountering purely static components, always define them as JSX constants and render them as variables (e.g., `{Chart}`) instead of component tags (`<Chart />`).
