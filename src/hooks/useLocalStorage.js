
/**
 * useLocalStorage.js
 *
 * Purpose: Custom React hook for persisting state to localStorage.
 * Data Flow: Reads/writes a value to localStorage and keeps it in sync with React state.
 */

import { useState, useEffect } from 'react';

/**
 * useLocalStorage
 * @param {string} key - The localStorage key
 * @param {*} initialValue - The initial value if nothing is stored
 * @returns {[any, function]} - The stored value and setter
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  /**
   * setValue
   * Updates both state and localStorage for the given key.
   * @param {*} value - New value or updater function
   */
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue];
}
