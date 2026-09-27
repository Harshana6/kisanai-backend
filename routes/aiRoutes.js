import express from "express";
import { askAI } from "../controllers/aiController.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/ask", verifyToken, askAI);

export default router;