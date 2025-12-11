import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { setToken } from "./api.js";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import StudentsPage from "./pages/StudentsPage.jsx";
import StudentDetailPage from "./pages/StudentDetailPage.jsx";
import MarkingAssistantPage from "./pages/MarkingAssistantPage.jsx";
import Layout from "./components/Layout.jsx";
import ImportAssessmentPage from "./pages/ImportAssessmentPage.jsx";


function App() {
  const [authed, setAuthed] = useState(false);
  const navigate = useNavigate();

  function handleLoginSuccess(token) {
    setToken(token);
    setAuthed(true);
    navigate("/dashboard");
  }

  if (!authed) {
    return <LoginPage onLogin={handleLoginSuccess} />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/students/:id" element={<StudentDetailPage />} />
        <Route path="/marking" element={<MarkingAssistantPage />} />
        
        <Route path="*" element={<Navigate to="/dashboard" />} />
        <Route path="/import" element={<ImportAssessmentPage />} />
        
      </Routes>
    </Layout>
  );
}

export default App;
