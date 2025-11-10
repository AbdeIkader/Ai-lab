import { getCollection } from "../DB/dbConnection.js";
import OpenAI from "openai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const uploadDoc = async (file) => {
  const text = fs.readFileSync(file.path, "utf-8");
  const col = await getCollection();
  await col.insertOne({ text, source: file.originalname });
  return { ok: true };
};

export const askRAG = async (question) => {
  const col = await getCollection();
  const docs = await col.find().limit(5).toArray();
  const context = docs.map(d => d.text).join("\n");
  const comp = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: `Answer only from context:\n${context}` },
      { role: "user", content: question }
    ]
  });
  return comp.choices[0].message.content;
};
