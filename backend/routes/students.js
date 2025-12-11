import express from "express";
import Student from "../models/Student.js";
import { requireAuth } from "./middleware.js";

const router = express.Router();

router.use(requireAuth);

// list students
router.get("/", async (req, res) => {
  const students = await Student.find({ teacherId: req.teacherId }).sort({ name: 1 });
  res.json(students);
});

// create
router.post("/", async (req, res) => {
  const student = await Student.create({
    teacherId: req.teacherId,
    name: req.body.name,
    yearLevel: req.body.yearLevel
  });
  res.json(student);
});

// get one
router.get("/:id", async (req, res) => {
  const student = await Student.findOne({ _id: req.params.id, teacherId: req.teacherId });
  if (!student) return res.status(404).json({ error: "Not found" });
  res.json(student);
});

export default router;
