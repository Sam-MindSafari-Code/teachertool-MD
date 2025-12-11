// backend/routes/reports.js
import express from "express";
import Student from "../models/Student.js";
import Note from "../models/Note.js";
import Submission from "../models/Submission.js";
import { draftReportFromNotes } from "../ai/reports.js";

const router = express.Router();

/**
 * POST /reports
 * body: { studentId }
 *
 * Returns: { report: string }
 */
router.post("/", async (req, res) => {
  try {
    const { studentId } = req.body;

    if (!studentId) {
      return res.status(400).json({ error: "studentId is required" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Fetch notes for this student
    const notes = await Note.find({
      $or: [{ student: studentId }, { studentId }],
    })
      .sort({ createdAt: 1 })
      .lean();

    // Fetch submissions (assessment marks) for this student
    const submissions = await Submission.find({ student: studentId })
      .populate("assessment")
      .sort({ createdAt: 1 })
      .lean();

    console.log(
      `📄 POST /reports for studentId = ${studentId}\n  → Found ${notes.length} notes and ${submissions.length} submissions.`
    );

    const reportText = await draftReportFromNotes({
      studentName: student.name,
      notes,
      submissions,
    });

    return res.json({ report: reportText });
  } catch (err) {
    console.error("❌ Error generating report:", err);
    res.status(500).json({ error: "Failed to generate report" });
  }
});

export default router;
