import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true },
  name: { type: String, required: true },
  yearLevel: String,
  tags: [String] // e.g. "needs-support", "improving"
});

export default mongoose.model("Student", studentSchema);
