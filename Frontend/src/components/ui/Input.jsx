import React from 'react';

/**
 * Input Component - Styled input field
 */
export const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className || ''}`}
    {...props}
  />
));

Input.displayName = 'Input';
