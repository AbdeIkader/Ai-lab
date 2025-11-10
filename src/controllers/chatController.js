import { generateGeminiChat } from "../services/geminiService.js";

export const chat = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages?.length) return res.status(400).json({ error: "No messages" });

    const reply = await generateGeminiChat(messages);
    res.json({ reply });
  } catch (err) {
    console.error("❌ chat error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
