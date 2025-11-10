import { generateImage } from "../services/huggingfaceService.js";

export const generate = async (req, res) => {
  try {
    const { prompt } = req.body;
    const image_base64 = await generateImage(prompt);
    res.json({ image_base64 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
