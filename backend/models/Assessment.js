// backend/models/Assessment.js
import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema(
  {
    prompt: { type: String, required: true },
    rubric: { type: String, required: true },
    maxPoints: { type: Number, default: 100 },
  },
  { _id: true }
);

const AssessmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subject: { type: String },
    date: { type: Date },
    questions: [QuestionSchema],
    // later you can add: createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Assessment", AssessmentSchema);
