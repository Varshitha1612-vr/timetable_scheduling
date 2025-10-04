import React from "react";

export default function Timetable({ timetable }) {
  if (!timetable) return null;

  return (
    <div>
      {Object.entries(timetable).map(([student, slots]) => (
        <div key={student} style={{ marginBottom: 20 }}>
          <h3>{student}</h3>
          <ul>
            {slots.map((subj, i) => (
              <li key={i}>Period {i + 1}: {subj}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
