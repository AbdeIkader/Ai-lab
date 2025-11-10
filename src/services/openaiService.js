import OpenAI from "openai";
import dotenv from "dotenv";
import schedule from "node-schedule";
import { sendEmail } from "./emailService.js";

dotenv.config();
const { OPENAI_API_KEY } = process.env;
const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

// --------------------
// 🔹 Fine-tune memory
// --------------------
const examples = [];

export const addExample = (input, output) => examples.push({ input, output });

export const askExample = async (prompt) => {
  const context = examples.map(e => `Q: ${e.input}\nA: ${e.output}`).join("\n");
  const comp = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: `Use these examples:\n${context}` },
      { role: "user", content: prompt }
    ]
  });
  return comp.choices[0].message.content;
};

// --------------------
// ⏰ Reminder Scheduler
// --------------------
export const createReminder = async (instruction, email) => {
  try {
    const comp = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            'Return ONLY valid JSON with keys: "task". Example: {"task":"call Ahmed"}'
        },
        { role: "user", content: instruction }
      ]
    });

    let raw = comp.choices[0].message.content.trim();
    console.log("🔍 OpenAI returned:", raw);

    // نطلع JSON فيه المهمة فقط
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Model did not return JSON");
    const parsed = JSON.parse(match[0]);
    const task = parsed.task || "unspecified task";

    // ✉️ نبعث الإيميل فورًا
    await sendEmail(
      email,
      `Reminder: ${task}`,
      `Don't forget: ${task}`
    );

    console.log("📧 Email sent immediately to", email);

    return { ok: true, sent_at: new Date().toISOString(), task };
  } catch (err) {
    console.error("❌ Immediate reminder failed:", err);
    throw err;
  }
};

