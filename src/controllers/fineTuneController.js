import { addExample, askExample } from "../services/openaiService.js";

export const add = (req, res) => {
  const { input, output } = req.body;
  addExample(input, output);
  res.json({ ok: true });
};

export const ask = async (req, res) => {
  try {
    const { prompt } = req.body;
    const reply = await askExample(prompt);
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
