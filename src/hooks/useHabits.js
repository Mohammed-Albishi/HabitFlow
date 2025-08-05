import { useState, useEffect } from 'react';

const LOCAL_STORAGE_KEY = 'habit-tracker-habits';

export function useHabits() {
  const [habits, setHabits] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to parse habits from localStorage:', e);
      return [];
    }
  });

  const toggleDay = (habitId, date) => {
  setHabits((prev) =>
    prev.map((habit) => {
      if (habit.id !== habitId) return habit;

      const newHistory = { ...habit.history };
      const isComplete = !!newHistory[date];
      const currentXP = habit.xp ?? 0;
      const currentLevel = habit.level ?? 1;

      if (isComplete) {
        delete newHistory[date];
        return {
          ...habit,
          history: newHistory,
          xp: Math.max(currentXP - 10, 0),
        };
      } else {
        newHistory[date] = true;

        const newXP = currentXP + 10;
        const newLevel = currentLevel + Math.floor(newXP / 100);
        const remainingXP = newXP % 100;

        return {
          ...habit,
          history: newHistory,
          xp: remainingXP,
          level: newLevel,
        };
      }
    })
  );
};


  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(habits));
    } catch (e) {
      console.error('Failed to save habits to localStorage:', e);
    }
  }, [habits]);

  return [habits, setHabits, toggleDay];
}
