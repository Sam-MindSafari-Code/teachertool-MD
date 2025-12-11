// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // load .env

// Debug: show what we actually loaded
console.log("MONGO_URI from env:", process.env.MONGO_URI);

const app = express();

app.use(cors());
app.use(express.json());

// Fallback URI so that even if .env fails, it still tries local Mongo
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/momo_teacher_db";

mongoose
  .connect(mongoUri)
  .then(() => console.log("Mongo connected"))
  .catch(err => console.error("Mongo error", err));

import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/students.js";
import noteRoutes from "./routes/notes.js";
import markingRoutes from "./routes/marking.js";
import reportRoutes from "./routes/reports.js";
import assessmentRoutes from "./routes/assessments.js";

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);
app.use("/notes", noteRoutes);
app.use("/marking", markingRoutes);
app.use("/reports", reportRoutes);
app.use("/assessments", assessmentRoutes);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend on ${PORT}`));
