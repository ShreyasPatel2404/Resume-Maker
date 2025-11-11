/**
 * LoadingSpinner.jsx
 *
 * Loading spinner component for indicating loading state.
 *
 * Data Flow:
 * - Receives label, size, and display options as props.
 * - Renders a spinner and optional label.
 */
import React from 'react';

/**
 * LoadingSpinner component
 * Renders a loading spinner with optional label.
 */
export default function LoadingSpinner({ 
  label = 'Loading...', 
  size = 'md', 
  className = '',
  centered = false 
}) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative">
        <div className={`${sizeClasses[size]} rounded-full border-2 border-gray-200`}></div>
        <div className={`absolute inset-0 ${sizeClasses[size]} rounded-full border-2 border-blue-500 border-t-transparent animate-spin`}></div>
      </div>
      {label && (
        <span className="text-sm font-medium text-[rgb(var(--fg-secondary))] animate-pulse">
          {label}
        </span>
      )}
    </div>
  );

  if (centered) {
    return (
      <div className="flex items-center justify-center p-8">
        {content}
      </div>
    );
  }

  return content;
}
