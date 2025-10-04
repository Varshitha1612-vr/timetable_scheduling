import React, { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [timetable, setTimetable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load students and subjects on mount
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const [studentsResp, subjectsResp] = await Promise.all([
          fetch("http://127.0.0.1:5000/api/students"),
          fetch("http://127.0.0.1:5000/api/subjects"),
        ]);

        if (!studentsResp.ok || !subjectsResp.ok) {
          throw new Error("Failed to fetch data from the server.");
        }

        const studentsData = await studentsResp.json();
        const subjectsData = await subjectsResp.json();
        setStudents(studentsData);
        setSubjects(subjectsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Handle timetable generation
  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const resp = await fetch("http://127.0.0.1:5000/api/generate_timetable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ students, subjects }),
      });

      if (!resp.ok) {
        throw new Error("Failed to generate timetable.");
      }

      const data = await resp.json();
      setTimetable(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#007acc" }}>NEP 2020 Timetable Scheduler</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{
          background: "#007acc",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: loading ? "not-allowed" : "pointer",
          marginBottom: "20px",
        }}
      >
        {loading ? "Loading..." : "Generate Timetable"}
      </button>

      <h2>👩‍🎓 Students</h2>
      {students.length > 0 ? (
        <ul>
          {students.map((s, i) => (
            <li key={i}>
              {s.name} - Subjects: {Array.isArray(s.subjects) ? s.subjects.join(", ") : ""}
            </li>
          ))}
        </ul>
      ) : (
        <p>No students found.</p>
      )}

      <h2>📚 Subjects</h2>
      {subjects.length > 0 ? (
        <ul>
          {subjects.map((s, i) => (
            <li key={i}>{s.name}</li>
          ))}
        </ul>
      ) : (
        <p>No subjects found.</p>
      )}

      <h2>🗓️ Timetable</h2>
      {timetable ? (
        <div>
          {Object.entries(timetable).map(([student, slots]) => (
            <div key={student} style={{ marginBottom: "15px" }}>
              <h3>{student}</h3>
              <ul>
                {slots.map((subj, i) => (
                  <li key={i}>Period {i + 1}: {subj}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p>No timetable yet. Click "Generate Timetable".</p>
      )}
    </div>
  );
}

export default App;
