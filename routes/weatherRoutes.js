import express from "express";
import { getWeather } from "../controllers/weatherController.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/",verifyToken,getWeather);

export default router;