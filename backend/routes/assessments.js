// backend/routes/assessments.js
import express from "express";
import Assessment from "../models/Assessment.js";

const router = express.Router();

/**
 * POST /assessments/import
 * Body:
 * {
 *   "title": "Fractions Test",
 *   "subject": "Maths",
 *   "questions": [
 *     { "prompt": "...", "rubric": "...", "maxPoints": 4 },
 *     ...
 *   ]
 * }
 */
router.post("/import", async (req, res) => {
  try {
    const { title, subject, date, questions } = req.body;

    if (!title || !Array.isArray(questions) || questions.length === 0) {
      return res
        .status(400)
        .json({ error: "title and non-empty questions[] are required" });
    }

    const assessment = await Assessment.create({
      title,
      subject,
      date,
      questions,
    });

    res.json(assessment);
  } catch (err) {
    console.error("Error importing assessment:", err);
    res.status(500).json({ error: "Failed to import assessment" });
  }
});

/**
 * GET /assessments
 * Simple list so you can pick one in the UI later.
 */
router.get("/", async (_req, res) => {
  const assessments = await Assessment.find({})
    .sort({ createdAt: -1 })
    .select("title subject date");
  res.json(assessments);
});

/**
 * GET /assessments/:id
 * Full details (including questions + rubrics).
 */
router.get("/:id", async (req, res) => {
  const assessment = await Assessment.findById(req.params.id);
  if (!assessment) return res.status(404).json({ error: "Not found" });
  res.json(assessment);
});

export default router;
