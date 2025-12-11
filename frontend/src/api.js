import axios from "axios";

const API_URL = "http://localhost:4000"; // backend URL
const BASE = "http://localhost:4000"; 

let token = null;

export function setToken(t) {
  token = t;
}

function authHeaders() {
  return token ? { Authorization: `Bearer ${token}` } : {};
}



export const api = {
  login(email, password) {
    return axios.post(`${API_URL}/auth/login`, { email, password });
  },
  getStudents() {
    return axios.get(`${API_URL}/students`, { headers: authHeaders() });
  },
  createStudent(payload) {
    return axios.post(`${API_URL}/students`, payload, { headers: authHeaders() });
  },
  getStudent(id) {
    return axios.get(`${API_URL}/students/${id}`, { headers: authHeaders() });
  },
  getNotes(studentId) {
    return axios.get(`${API_URL}/notes/student/${studentId}`, { headers: authHeaders() });
  },
  addNote(payload) {
    return axios.post(`${API_URL}/notes`, payload, { headers: authHeaders() });
  },
  markAnswer(payload) {
    return axios.post(`${API_URL}/marking`, payload, { headers: authHeaders() });
  },
    importAssessment(payload) {
    // payload = { title, subject, date?, questions: [{prompt, rubric, maxPoints}] }
    return axios.post(`${API_URL}/assessments/import`, payload, {
      headers: authHeaders(),
    });
  },

  listAssessments() {
    return axios.get(`${API_URL}/assessments`, { headers: authHeaders() });
  },

  getAssessment(id) {
    return axios.get(`${API_URL}/assessments/${id}`, {
      headers: authHeaders(),
    });
  },

  gradeAssessment(assessmentId, studentId, answers) {
    // answers is an array of strings, one per question
    return axios.post(
      `${BASE}/marking/assessment/${assessmentId}/student/${studentId}`,
      { answers }
    );
  },

  importAssessment(data) {
    return axios.post(`${BASE}/assessments/import`, data);
  },
generateReport(studentId) {
  console.log("Calling api.generateReport with id =", studentId);
  return axios.post(`${BASE}/reports`, { studentId });
}




};
export async function importAssessment(data) {
  return axios.post(`${BASE}/assessments/import`, data);
}

api.importAssessment = importAssessment;
