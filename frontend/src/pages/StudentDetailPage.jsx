import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api.js";

export default function StudentDetailPage() {
  const { id } = useParams(); // student id from URL

  const [student, setStudent] = useState(null);
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  const [report, setReport] = useState("");
  const [loadingReport, setLoadingReport] = useState(false);
  const [error, setError] = useState("");

  const [assessmentId, setAssessmentId] = useState("");
  const [answersText, setAnswersText] = useState("");
  const [lastGradeSummary, setLastGradeSummary] = useState("");
  const [lastGradeDetails, setLastGradeDetails] = useState([]); // 👈 new


  useEffect(() => {
    async function loadData() {
      try {
        setError("");

        const [studentRes, notesRes] = await Promise.all([
          api.getStudent(id),
          api.getNotes(id),
        ]);

        setStudent(studentRes.data);
        setNotes(notesRes.data);
      } catch (err) {
        console.error("Error loading student/notes:", err);
        setError("Failed to load student data. Check backend / MongoDB.");
      }
    }

    loadData();
  }, [id]);

  async function addNote(e) {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      const res = await api.addNote({
        studentId: id,
        content: newNote,
        category: "academic",
        sentiment: "neutral",
        source: "typed",
      });

      setNotes((prev) => [res.data, ...prev]);
      setNewNote("");
    } catch (err) {
      console.error("Error saving note:", err);
      alert("Failed to save note");
    }
  }

  async function generateReport() {
    try {
      setLoadingReport(true);
      setReport("");
      setError("");

      console.log("🔎 Calling api.generateReport with id =", id);
      const res = await api.generateReport(id);
      console.log("✅ Report response:", res.data);

      if (!res.data || !res.data.report) {
        setError("No report text returned from backend.");
        return;
      }

      setReport(res.data.report);
    } catch (err) {
      console.error("❌ Error generating report (frontend):", err);
      if (err.response) {
        console.error(
          "Status:",
          err.response.status,
          "Data:",
          err.response.data
        );
      }
      setError("Failed to generate report. Check backend logs.");
    } finally {
      setLoadingReport(false);
    }
  }

  if (error && !student) {
    return <div>{error}</div>;
  }

  if (!student) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>{student.name}</h2>
      <p>Year: {student.yearLevel || "N/A"}</p>

      <button onClick={generateReport} disabled={loadingReport}>
        {loadingReport ? "Generating..." : "Generate report"}
      </button>

      <h3 style={{ marginTop: 24 }}>Grade assessment (MVP)</h3>
      <p style={{ fontSize: "0.9rem" }}>
        Paste the <code>assessmentId</code> you got after importing, then paste
        this student&apos;s answers below, one answer per line in the same order
        as the questions.
      </p>
      <form onSubmit={gradeWholeAssessment} style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 8 }}>
          <label>
            Assessment ID:{" "}
            <input
              type="text"
              value={assessmentId}
              onChange={(e) => setAssessmentId(e.target.value)}
              style={{ width: "320px" }}
            />
          </label>
        </div>
        <div>
          <textarea
            rows={6}
            style={{ width: "100%" }}
            placeholder={`Answer 1\nAnswer 2\nAnswer 3\n...`}
            value={answersText}
            onChange={(e) => setAnswersText(e.target.value)}
          />
        </div>
        <button type="submit" style={{ marginTop: 8 }}>
          Grade assessment
        </button>
      </form>

      {lastGradeSummary && (
        <p style={{ fontStyle: "italic" }}>{lastGradeSummary}</p>
      )}

      {lastGradeDetails.length > 0 && (
  <div style={{ marginTop: 12 }}>
    <h4>Question-by-question feedback</h4>
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "0.9rem",
      }}
    >
      <thead>
        <tr>
          <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>#</th>
          <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Question</th>
          <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Student answer</th>
          <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>Score</th>
          <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>AI feedback</th>
        </tr>
      </thead>
      <tbody>
        {lastGradeDetails.map((a, idx) => (
          <tr key={idx}>
            <td style={{ verticalAlign: "top", padding: "4px 6px" }}>{idx + 1}</td>
            <td style={{ verticalAlign: "top", padding: "4px 6px" }}>{a.prompt}</td>
            <td style={{ verticalAlign: "top", padding: "4px 6px" }}>{a.answer}</td>
            <td style={{ verticalAlign: "top", padding: "4px 6px" }}>
              {a.awardedPoints}/{a.maxPoints}
              {typeof a.aiGrade === "string" ? ` (${a.aiGrade})` : null}
            </td>
            <td style={{ verticalAlign: "top", padding: "4px 6px" }}>
              {a.aiFeedback}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}



      {error && (
        <p style={{ color: "red", marginTop: 8 }}>
          {error}
        </p>
      )}

      {report && (
        <div style={{ marginTop: 16, whiteSpace: "pre-wrap" }}>
          <h3>Generated report</h3>
          <p>{report}</p>
        </div>
      )}

      <h3 style={{ marginTop: 24 }}>Notes</h3>
      <form onSubmit={addNote}>
        <textarea
          rows={3}
          style={{ width: "100%" }}
          placeholder="Quick note about this student..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button type="submit" style={{ marginTop: 8 }}>
          Save note
        </button>
      </form>

      <ul style={{ marginTop: 16 }}>
        {notes.map((n) => (
          <li key={n._id}>
            <small>
              {n.createdAt
                ? new Date(n.createdAt).toLocaleString("en-AU")
                : ""}
            </small>
            <br />
            {n.content}
          </li>
        ))}
      </ul>
    </div>
  );

    async function gradeWholeAssessment(e) {
    e.preventDefault();
    if (!assessmentId) {
      alert("Please paste the assessment ID first.");
      return;
    }
    const answers = answersText
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (!answers.length) {
      alert("Please enter at least one answer (one per line).");
      return;
    }

    try {
      const res = await api.gradeAssessment(assessmentId, id, answers);
      const submission = res.data;
      setLastGradeSummary(
        `Graded! Score: ${submission.totalScore}/${submission.totalMax} (${submission.percentage}%).`
      );
      setLastGradeDetails(submission.answers || []); // 👈 keep per-question info

      alert("Assessment graded and saved for this student.");
    } catch (err) {
      console.error("Error grading assessment:", err);
      alert("Failed to grade assessment. Check backend logs.");
    }
  }

}
