import express from "express";
import { evaluateCandidate } from "../services/codeReview.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question, approach, code, candidateName } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Interview question is required" });
    }

    if (!approach || !approach.trim()) {
      return res.status(400).json({ error: "Candidate's approach is required" });
    }

    const review = await evaluateCandidate(
      question.trim(),
      approach.trim(),
      code ? code.trim() : ""
    );

    res.json({ review, candidateName: candidateName || "Candidate" });
  } catch (err) {
    console.error("❌ Evaluation Error:", err.message);
    res.status(500).json({ error: "Failed to evaluate candidate. Please try again." });
  }
});

export default router;
