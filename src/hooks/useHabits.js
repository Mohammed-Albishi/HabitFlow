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

        if (isComplete) {
          delete newHistory[date];
          return { ...habit, history: newHistory, xp: habit.xp - 10 };
        } else {
          newHistory[date] = true;

          // Level up logic
          const newXP = habit.xp + 10;
          const newLevel = habit.level + (newXP >= 100 ? 1 : 0);

          return {
            ...habit,
            history: newHistory,
            xp: newXP % 100, // XP resets to 0 at each level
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

  return [habits, setHabits];
}
