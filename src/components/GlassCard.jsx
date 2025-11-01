import React from 'react';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`glass-card-premium ${className}`}>
      {children}
    </div>
  );
};

export default GlassCard;
