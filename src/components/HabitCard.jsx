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
  function getLast7Days() {
    const dates = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      dates.push(d.toISOString().split('T')[0]); // Format: "YYYY-MM-DD"
    }
    return dates;
  }

  return (
    <div className="habit-card habit-enter">
      {habit.image && (
        <img
          src={habit.image}
          alt={habit.name}
          style={{
            width: 60,
            height: 60,
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      )}
      <h3>{habit.name}</h3>
      {/* Add other content like toggleDay buttons, delete/edit buttons, etc. */}
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
      <button onClick={() => toggleDay(new Date().toISOString().slice(0, 10))}>
        Toggle Today
      </button>
      <div className="calendar">
        {getLast7Days().map((date) => (
          <div
            key={date}
            title={date}
            onClick={() => toggleDay(date)}
            style={{
              width: 24,
              height: 24,
              margin: 2,
              borderRadius: '4px',
              backgroundColor: habit.history?.[date] ? '#4caf50' : '#e0e0e0',
              cursor: 'pointer',
              display: 'inline-block',
            }}
          ></div>
        ))}
        <p>
          Level: {habit.level} | XP: {habit.xp}/100
        </p>
      </div>

      <p>Days tracked: {Object.keys(habit.history).length}</p>
    </div>
  );
}
