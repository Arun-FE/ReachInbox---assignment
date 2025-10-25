import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const OPENAI_KEY = process.env.OPENAI_API_KEY || "";

export async function openaiCompletion(prompt: string) {
  if (!OPENAI_KEY) throw new Error("No OpenAI key");
  const res = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini", // update as needed
      messages: [{ role: "user", content: prompt }],
      max_tokens: 400,
    },
    { headers: { Authorization: `Bearer ${OPENAI_KEY}` } }
  );
  return res.data;
}

export async function openaiEmbedding(text: string) {
  if (!OPENAI_KEY) throw new Error("No OpenAI key");
  const res = await axios.post(
    "https://api.openai.com/v1/embeddings",
    { model: "text-embedding-3-small", input: text },
    { headers: { Authorization: `Bearer ${OPENAI_KEY}` } }
  );
  return res.data;
}
