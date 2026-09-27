import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getSettings,
  updateSettings,
  changePassword,
} from "../controllers/settingsController.js";


const router = express.Router();

router.get("/", authMiddleware, getSettings);
router.put("/", authMiddleware, updateSettings);
router.put("/change-password", authMiddleware, changePassword);
export default router;