import express from "express";
import { add, ask } from "../controllers/fineTuneController.js";

const router = express.Router();

router.post("/add", add);
router.post("/ask", ask);

export default router;
