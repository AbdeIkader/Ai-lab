import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const { HF_TOKEN } = process.env;
const MODEL_URL = "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-2";

export const generateImage = async (prompt) => {
  try {
    console.log("🎨 Generating image for:", prompt);
    const resp = await axios.post(
      MODEL_URL,
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`
        },
        responseType: "arraybuffer",
      }
    );

    const base64 = Buffer.from(resp.data, "binary").toString("base64");
    return base64;
  } catch (err) {
    if (err.response?.data) {
      const msg = err.response.data.toString("utf8");
      console.error("❌ Image generation failed:", msg);
    } else {
      console.error("❌ Image generation failed:", err.message);
    }
    throw new Error("Image generation failed – check HF token or model URL");
  }
};
