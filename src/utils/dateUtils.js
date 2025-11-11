/**
 * dateUtils.js
 *
 * Utility functions for date calculations and formatting.
 *
 * Data Flow:
 * - Used by components and services for date manipulation.
 */
/**
 * Adds a number of days to a date and returns the new date.
 */
export const addDays = (d, days) => { const dt = new Date(d); dt.setDate(dt.getDate()+days); return dt; };
/**
 * Returns the current date/time as an ISO string.
 */
export const nowIso = () => new Date().toISOString();
