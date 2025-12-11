import React, { useEffect, useState } from "react";
import { api } from "../api.js";
import { Link } from "react-router-dom";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    api.getStudents().then(res => setStudents(res.data));
  }, []);

  async function addStudent(e) {
    e.preventDefault();
    const res = await api.createStudent({ name, yearLevel: year });
    setStudents(prev => [...prev, res.data]);
    setName("");
    setYear("");
  }

  return (
    <div>
      <h2>Students</h2>
      <form onSubmit={addStudent} style={{ marginBottom: 16 }}>
        <input
          placeholder="Student name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Year level"
          value={year}
          onChange={e => setYear(e.target.value)}
          style={{ marginLeft: 8 }}
        />
        <button type="submit" style={{ marginLeft: 8 }}>
          Add
        </button>
      </form>

      <ul>
        {students.map(s => (
          <li key={s._id}>
            <Link to={`/students/${s._id}`}>
              {s.name} {s.yearLevel && `(Year ${s.yearLevel})`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
