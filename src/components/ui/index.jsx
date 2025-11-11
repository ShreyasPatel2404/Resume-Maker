
/**
 * index.jsx (UI components)
 *
 * Purpose: Exports shared UI components (Button, Card, CardHeader, Badge) for consistent styling.
 * Data Flow: Receives props for customization and renders styled elements.
 */

import React from 'react';

/**
 * Button
 * Renders a styled button or custom tag with variant and className.
 * @param {string} as - Tag/component to render
 * @param {string} variant - Button style variant
 * @param {string} className - Additional classes
 * @param {object} props - Other props
 */
export function Button({ as: Tag = 'button', variant = 'primary', className = '', ...props }) {
  const base = 'btn';
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
  };
  const cls = `${base} ${variants[variant] || variants.primary} ${className}`.trim();
  return <Tag className={cls} {...props} />;
}

/**
 * Card
 * Renders a styled card container.
 * @param {string} className - Additional classes
 * @param {ReactNode} children - Card content
 */
export function Card({ className = '', children }) {
  return <div className={`card ${className}`}>{children}</div>;
}

/**
 * CardHeader
 * Renders a card header with title, subtitle, and actions.
 * @param {string} title - Header title
 * @param {string} subtitle - Header subtitle
 * @param {ReactNode} actions - Action elements
 */
export function CardHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        {title && <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>}
        {subtitle && <p className="text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}

/**
 * Badge
 * Renders a styled badge element.
 * @param {ReactNode} children - Badge content
 * @param {string} className - Additional classes
 */
export function Badge({ children, className = '' }) {
  return <span className={`badge ${className}`}>{children}</span>;
}
