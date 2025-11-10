import express from "express";
import multer from "multer";
import { uploadFile, chatRAG } from "../controllers/ragController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), uploadFile);
router.post("/chat", chatRAG);

export default router;
