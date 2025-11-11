/**
 * validators.js
 *
 * Utility functions for validating user input.
 *
 * Data Flow:
 * - Used throughout forms to validate email and string length.
 */
/**
 * Checks if a string is a valid email address.
 */
export const isEmail = (s='') => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(s);
/**
 * Checks if a string meets the minimum length.
 */
export const minLength = (s='', n=6) => s.length >= n;
