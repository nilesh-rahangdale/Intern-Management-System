import React from 'react';

/**
 * Skeleton Component - Loading skeleton placeholder
 */
export const Skeleton = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-gray-200 animate-pulse rounded ${className || ''}`}
    {...props}
  />
));

Skeleton.displayName = 'Skeleton';
