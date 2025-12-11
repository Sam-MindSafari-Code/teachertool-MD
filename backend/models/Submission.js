// backend/models/Submission.js
import mongoose from "mongoose";

const AnswerSchema = new mongoose.Schema(
  {
    questionIndex: { type: Number, required: true },
    prompt: { type: String, required: true },
    rubric: { type: String },
    answer: { type: String, default: "" },

    // raw AI outputs
    aiScore: { type: Number }, // 0–100
    aiGrade: { type: String }, // e.g. "B", "C+"
    aiFeedback: { type: String }, // reasoning

    // converted to points
    awardedPoints: { type: Number, default: 0 },
    maxPoints: { type: Number, default: 1 },
  },
  { _id: false } // we don't really need a separate _id per answer
);

const SubmissionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    assessment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assessment",
      required: true,
    },

    answers: [AnswerSchema],

    totalScore: { type: Number, default: 0 },
    totalMax: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }, // 0–100
  },
  { timestamps: true }
);

const Submission = mongoose.model("Submission", SubmissionSchema);
export default Submission;
