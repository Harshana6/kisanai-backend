import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import authRoutes from "./routes/authRoute.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import leafRoutes from "./routes/leafRoutes.js";
import soilRoutes from "./routes/soilRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/leaf", leafRoutes);
app.use("/api/soil", soilRoutes);
app.use("/api/weather",weatherRoutes);
app.get("/", (req, res) => {
  res.send("KisanAI Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,"0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});