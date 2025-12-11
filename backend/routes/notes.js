import express from "express";
import Note from "../models/Note.js";
import { requireAuth } from "./middleware.js";

const router = express.Router();
router.use(requireAuth);

// list by student
router.get("/student/:studentId", async (req, res) => {
  const notes = await Note.find({
    teacherId: req.teacherId,
    studentId: req.params.studentId
  }).sort({ createdAt: -1 });

  res.json(notes);
});

// create note
router.post("/", async (req, res) => {
  const { studentId, content, source, category, sentiment } = req.body;
  const note = await Note.create({
    teacherId: req.teacherId,
    studentId,
    content,
    source: source || "typed",
    category: category || "academic",
    sentiment: sentiment || "neutral"
  });
  res.json(note);
});

export default router;
