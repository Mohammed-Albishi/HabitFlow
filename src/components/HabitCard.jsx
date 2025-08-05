import React from "react";
import Calendar from "react-calendar";

export default function HabitCard({
  habit,
  onEdit,
  editing,
  editedName,
  setEditedName,
  editedImage,
  setEditedImage,
  saveEdit,
  toggleDay,
  onDelete,
}) {
  function getLast7Days() {
    const dates = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      dates.push(d.toISOString().split("T")[0]);
    }
    return dates;
  }

  // Handle file upload and convert to base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="habit-card habit-enter">
      {/* Image Preview */}
      {habit.image && !editing && (
        <img
          src={habit.image}
          alt={habit.name}
          style={{
            width: 60,
            height: 60,
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
      )}
      {editing && editedImage && (
        <img
          src={editedImage}
          alt="Preview"
          style={{
            width: 60,
            height: 60,
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
      )}

      {/* Edit Mode */}
      {editing ? (
        <div>
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            autoFocus
          />
          <input type="file" accept="image/*" onChange={handleImageChange} />
          <button onClick={saveEdit}>💾 Save</button>
        </div>
      ) : (
        <>
          <h3>{habit.name}</h3>
          <button onClick={onEdit}>✏️ Edit</button>
        </>
      )}

      <button onClick={onDelete}>🗑️ Delete</button>

      <button onClick={() => toggleDay(new Date().toISOString().slice(0, 10))}>
        {habit.history?.[new Date().toISOString().slice(0, 10)]
          ? "✅ Unmark Today"
          : "🔘 Mark Today"}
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
              borderRadius: "4px",
              backgroundColor: habit.history?.[date] ? "#4caf50" : "#e0e0e0",
              cursor: "pointer",
              display: "inline-block",
            }}
          />
        ))}
      </div>

      <p>
        <strong>Level:</strong> {habit.level ?? 1} | <strong>XP:</strong>{" "}
        {habit.xp ?? 0}/100
      </p>
      <p>
        <strong>Days tracked:</strong>{" "}
        {Object.keys(habit.history || {}).length}
      </p>
    </div>
  );
}