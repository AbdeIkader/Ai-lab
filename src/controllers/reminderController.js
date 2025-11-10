import { createReminder } from "../services/openaiService.js";

export const create = async (req, res) => {
  try {
    const { instruction, email } = req.body;
    const result = await createReminder(instruction, email);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
