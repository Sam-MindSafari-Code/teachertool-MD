// backend/ai/marking.js
import dotenv from "dotenv";
dotenv.config();  // ensure .env is loaded even if server.js wasn't first

import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  console.error("OPENAI_API_KEY is NOT set in environment");
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function gradeAnswer({ question, answer, rubric }) {
  const prompt = `
You are a strict but fair teacher. Grade the student's answer.

QUESTION:
${question}

STUDENT ANSWER:
${answer}

RUBRIC:
${rubric}

Respond ONLY in JSON with:
{
  "score": number (0-100),
  "grade": string (A to F),
  "feedback": string (specific strengths and improvements)
}
`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  // This assumes the model returns valid JSON in message.content
  return JSON.parse(completion.choices[0].message.content);
}
