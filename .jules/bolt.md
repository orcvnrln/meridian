## 2025-05-14 - Ineffective memoization with children
**Learning:** Wrapping a component in React.memo that accepts children is often ineffective because children are typically new React elements (objects) on every render of the parent, causing the shallow comparison to always fail.
**Action:** Avoid React.memo for components whose primary purpose is to wrap other elements, unless the children are guaranteed to be stable (e.g., memoized or constant).
