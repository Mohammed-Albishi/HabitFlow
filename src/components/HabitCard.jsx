import React from 'react';

export default function HabitCard({
  habit,
  toggleDay,
  onDelete,
  onEdit,
  editing,
  editedName,
  setEditedName,
  saveEdit,
}) {
  // Simple example: show habit name, and buttons for edit/delete

  return (
    <div className="habit-card habit-enter">
      {/* existing card content */}

      {editing ? (
        <>
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
          />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <h3>{habit.name}</h3>
          <button onClick={onEdit}>✏️ Edit</button>
          <button onClick={onDelete}>🗑️ Delete</button>
        </>
      )}

      {/* Example: toggle today as completed */}
      <button
        onClick={() => {
          const today = new Date().toISOString().slice(0, 10);
          toggleDay(today);
        }}
      >
        Toggle Today
      </button>

      {/* Streak display example */}
      <p>Days tracked: {Object.keys(habit.history).length}</p>
    </div>
  );
}
