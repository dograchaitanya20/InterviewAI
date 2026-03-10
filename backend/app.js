import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import codeReviewRoute from "./routes/codeReviewText.js";

// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("✅ GROQ_API_KEY loaded:", !!process.env.GROQ_API_KEY);

const app = express();

app.use(cors());
app.use(express.json({ limit: "50kb" }));

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "CodeReview AI Backend running 🚀" });
});

// Routes
app.use("/api/review", codeReviewRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
