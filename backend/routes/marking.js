// backend/routes/marking.js
import express from "express";
import { gradeAnswer } from "../ai/marking.js";
import Assessment from "../models/Assessment.js";
import Submission from "../models/Submission.js";

const router = express.Router();

/**
 * Single-question marking (used by "Marking assistant" page)
 * POST /marking
 * body: { question, answer, rubric }
 */
router.post("/", async (req, res) => {
  try {
    const { question, answer, rubric } = req.body;

    if (!question || !answer) {
      return res
        .status(400)
        .json({ error: "question and answer are required" });
    }

    const result = await gradeAnswer({ question, answer, rubric });
    // result: { score, grade, feedback }

    return res.json(result);
  } catch (err) {
    console.error("Error in single-question marking:", err);
    res.status(500).json({ error: "Failed to grade answer" });
  }
});

/**
 * Whole-assessment marking for a student
 * POST /marking/assessment/:assessmentId/student/:studentId
 * body: { answers: [ "answer1", "answer2", ... ] }
 */
router.post(
  "/assessment/:assessmentId/student/:studentId",
  async (req, res) => {
    try {
      const { assessmentId, studentId } = req.params;
      const { answers } = req.body;

      const assessment = await Assessment.findById(assessmentId);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }

      if (!Array.isArray(answers)) {
        return res
          .status(400)
          .json({ error: "answers must be an array of strings" });
      }

      if (answers.length !== assessment.questions.length) {
        return res.status(400).json({
          error: `Expected ${assessment.questions.length} answers, got ${answers.length}`,
        });
      }

      let totalScore = 0;
      let totalMax = 0;
      const gradedAnswers = [];

      for (let i = 0; i < assessment.questions.length; i++) {
        const q = assessment.questions[i];
        const answerText = answers[i] || "";
        const maxPoints = q.maxPoints ?? 1;

        const result = await gradeAnswer({
          question: q.prompt,
          answer: answerText,
          rubric: q.rubric,
        });
        // result: { score (0-100), grade, feedback }

        const awardedPoints = Math.round((result.score / 100) * maxPoints);

        totalScore += awardedPoints;
        totalMax += maxPoints;

        gradedAnswers.push({
          questionIndex: i,
          prompt: q.prompt,
          rubric: q.rubric,
          answer: answerText,
          aiScore: result.score,
          aiGrade: result.grade,
          aiFeedback: result.feedback,
          awardedPoints,
          maxPoints,
        });
      }

      const percentage =
        totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

      const submission = await Submission.create({
        student: studentId,
        assessment: assessmentId,
        answers: gradedAnswers,
        totalScore,
        totalMax,
        percentage,
      });

      return res.json(submission);
    } catch (err) {
      console.error("Error in assessment marking route:", err);
      res.status(500).json({ error: "Failed to grade assessment" });
    }
  }
);

export default router;
