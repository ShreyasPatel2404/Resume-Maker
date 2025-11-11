
/**
 * useDebounce.js
 *
 * Purpose: Custom React hook to debounce a callback function when dependencies change.
 * Data Flow: Delays execution of callback until after delay period with no changes.
 */

import { useRef, useEffect } from 'react';

/**
 * useDebounce
 * @param {function} callback - Function to debounce
 * @param {number} delay - Delay in ms
 * @param {array} deps - Dependency array
 */
export default function useDebounce(callback, delay, deps = []){
  const timeoutRef = useRef(null);
  useEffect(() => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      callback();
    }, delay);
    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
