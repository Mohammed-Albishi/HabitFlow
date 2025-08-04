import { useState, useEffect } from "react";

const LOCAL_STORAGE_KEY = "habit-tracker-habits";

export function useHabits() {
  const [habits, setHabits] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse habits from localStorage:", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(habits));
    } catch (e) {
      console.error("Failed to save habits to localStorage:", e);
    }
  }, [habits]);

  return [habits, setHabits];
}
