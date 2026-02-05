## 2026-02-05 - [CSS Transition Optimization]
**Learning:** Using 'transition: all' on frequently hovered elements (like dashboard cards) can trigger unnecessary layout and paint cycles for properties that don't even change.
**Action:** Always target specific properties (transform, opacity, background-color, etc.) in transitions to minimize browser work during animations.

## 2026-02-05 - [Component Hoisting]
**Learning:** Static arrays used for class names (via .join(' ')) and static JSX elements (like SVG icons) inside functional components are re-created on every render.
**Action:** Hoist these constants outside the component definition to reduce memory allocation and GC pressure during frequent re-renders.
