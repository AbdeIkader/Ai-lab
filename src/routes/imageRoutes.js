import express from "express";
import { generate } from "../controllers/imageController.js";
const router = express.Router();

router.post("/", generate);

export default router;
