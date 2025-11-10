import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import chatRoutes from "./routes/chatRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";
import ragRoutes from "./routes/ragRoutes.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import fineTuneRoutes from "./routes/fineTuneRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(bodyParser.json());

// ✅ يقدم ملفات public (الـ HTML)
app.use(express.static(path.join(__dirname, "../public")));

// ✅ تعريف الـ routes
app.use("/api/chat", chatRoutes);
app.use("/api/image", imageRoutes);
app.use("/api/rag", ragRoutes);
app.use("/api/reminder", reminderRoutes);
app.use("/api/finetune", fineTuneRoutes);

export default app;
