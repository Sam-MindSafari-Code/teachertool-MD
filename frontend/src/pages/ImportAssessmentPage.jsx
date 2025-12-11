// frontend/src/pages/ImportAssessmentPage.jsx
import React, { useState } from "react";
import { api } from "../api.js";

export default function ImportAssessmentPage() {
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState("");

  function onDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const text = evt.target.result;

      try {
        const json = JSON.parse(text);
        setPreview(json);
        setResult("");
      } catch {
        setResult("Invalid file format. For now, only JSON is supported.");
      }
    };

    reader.readAsText(file);
  }

  function onDragOver(e) {
    e.preventDefault();
  }

  async function uploadToServer() {
    if (!preview) return;
    try {
      const res = await api.importAssessment(preview);
      setResult("Imported successfully! Assessment ID: " + res.data._id);
    } catch (err) {
      console.error("Error importing assessment:", err);
      setResult("Error importing assessment. Check backend.");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Import Assessment</h2>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        style={{
          border: "3px dashed gray",
          padding: 40,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        Drag & drop a JSON file here
      </div>

      {preview && (
        <>
          <h3>Preview</h3>
          <pre
            style={{
              background: "#eee",
              padding: 10,
              maxHeight: 200,
              overflow: "auto",
            }}
          >
            {JSON.stringify(preview, null, 2)}
          </pre>
          <button onClick={uploadToServer} style={{ marginTop: 10 }}>
            Import assessment
          </button>
        </>
      )}

      {result && <p style={{ marginTop: 10 }}>{result}</p>}
    </div>
  );
}
