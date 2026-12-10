import { useState, useEffect } from 'react';

function isValidValue<T>(parsed: unknown, initialValue: T): parsed is T {
  if (Array.isArray(initialValue)) return Array.isArray(parsed);
  if (initialValue !== null && typeof initialValue === 'object') {
    return parsed !== null && typeof parsed === 'object';
  }
  return typeof parsed === typeof initialValue;
}

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;
      const parsed: unknown = JSON.parse(item);
      return isValidValue(parsed, initialValue) ? parsed : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
