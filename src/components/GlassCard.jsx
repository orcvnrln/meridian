import React from 'react';

const GlassCard = React.memo(({ children, className = '' }) => {
  // This component is wrapped in React.memo to prevent unnecessary re-renders.
  // As a presentational component, it will only re-render if its props (children, className) change.
  return (
    <div className={`glass-card-premium ${className}`}>
      {children}
    </div>
  );
});

export default GlassCard;
