import express from "express";
import verifyToken from "../middleware/authMiddleware.js";
import { analyzeSoil } from "../controllers/soilController.js";

const router = express.Router();

router.post("/analyze", verifyToken, analyzeSoil);

export default router;