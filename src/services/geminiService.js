import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const { GEMINI_API_KEY } = process.env;

export const generateGeminiChat = async (messages) => {
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    { contents: messages.map(m => ({ role: m.role, parts: [{ text: m.content }] })) }
  );
  return response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "(no reply)";
};
