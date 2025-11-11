/**
 * helpers.js
 *
 * Utility functions for string formatting and manipulation.
 *
 * Data Flow:
 * - Used by components and services for formatting strings.
 */
/**
 * Converts a string to title case.
 */
export const toTitleCase = (s = '') => s.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase());
/**
 * Truncates a string to a maximum length, adding an ellipsis if needed.
 */
export const truncate = (s = '', n = 120) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
