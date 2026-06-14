import React from 'react';

/**
 * Card Component - Simple container card
 */
export const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-white rounded-lg shadow ${className || ''}`}
    {...props}
  />
));

Card.displayName = 'Card';
