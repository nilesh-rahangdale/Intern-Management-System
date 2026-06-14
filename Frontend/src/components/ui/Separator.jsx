import React from 'react';

/**
 * Separator Component - Horizontal divider line
 */
export const Separator = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-gray-200 h-px w-full ${className || ''}`}
    {...props}
  />
));

Separator.displayName = 'Separator';
