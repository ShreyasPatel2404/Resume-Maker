/**
 * formatters.js
 *
 * Utility functions for formatting dates and times.
 *
 * Data Flow:
 * - Used by components to display formatted dates and times.
 */
/**
 * Formats a date as a locale date string.
 */
export const formatDate = (d) => new Date(d).toLocaleDateString();
/**
 * Formats a date as a locale date and time string.
 */
export const formatDateTime = (d) => new Date(d).toLocaleString();
