import multer from "multer";
import { uploadDoc, askRAG } from "../services/ragService.js";
const upload = multer({ dest: "uploads/" });

export const uploadFile = async (req, res) => {
  try {
    const file = req.file;
    const result = await uploadDoc(file);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const chatRAG = async (req, res) => {
  try {
    const { question } = req.body;
    const reply = await askRAG(question);
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
