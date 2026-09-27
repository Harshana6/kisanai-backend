import express from "express";
import multer from "multer";
import { diagnoseLeaf } from "../controllers/leafController.js";

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage,
});

router.post(
  "/diagnose",
  upload.single("image"),
  diagnoseLeaf
);

export default router;