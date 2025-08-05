import React, { useState, useEffect } from 'react';
import HabitCard from './components/HabitCard';
import NewHabitForm from './components/NewHabitForm';

export default function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [];
  });

  const [editedImage, setEditedImage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState('');

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  // Add habit
  const addHabit = (habit) => {
    setHabits((prev) => [...prev, habit]);
  };

  // Delete habit
  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  // Toggle habit day streak (simplified: toggle today's date in history)
const toggleDay = (id, date) => {
  setHabits((prev) =>
    prev.map((habit) => {
      if (habit.id !== id) return habit;

      const newHistory = { ...habit.history };
      const isComplete = !!newHistory[date];

      if (isComplete) {
        delete newHistory[date];
        return {
          ...habit,
          history: newHistory,
          xp: Math.max((habit.xp || 0) - 10, 0),
        };
      } else {
        newHistory[date] = true;
        const newXP = (habit.xp || 0) + 10;
        const level = habit.level || 1;

        return {
          ...habit,
          history: newHistory,
          xp: newXP % 100,
          level: level + (newXP >= 100 ? 1 : 0),
        };
      }
    })
  );
};


  // Editing
  const startEditing = (id, name, image) => {
    setEditingId(id);
    setEditedName(name);
    setEditedImage(image || '');
  };

  const saveEdit = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, name: editedName, image: editedImage }
          : habit
      )
    );
    setEditingId(null);
    setEditedName('');
    setEditedImage('');
  };

  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="app-container">
      <h1>Habit Flow</h1>
      <NewHabitForm onSubmit={addHabit} />
      <input
        type="text"
        placeholder="Search habits..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
      />

      {habits
        .filter((habit) =>
          habit.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            toggleDay={(date) => toggleDay(habit.id, date)}
            onDelete={() => deleteHabit(habit.id)}
            onEdit={() => startEditing(habit.id, habit.name, habit.image)}
            editing={editingId === habit.id}
            editedName={editedName}
            setEditedName={setEditedName}
            editedImage={editedImage}
            setEditedImage={setEditedImage}
            saveEdit={() => saveEdit(habit.id)}
          />
        ))}
    </div>
  );
}
