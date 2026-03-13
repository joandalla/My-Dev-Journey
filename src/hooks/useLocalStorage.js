import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // State initialisieren
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Fehler beim Lesen von localStorage:', error);
      return initialValue;
    }
  });

  // Automatisch in localStorage speichern
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Fehler beim Schreiben in localStorage:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}