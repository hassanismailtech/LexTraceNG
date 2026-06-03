import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client helper
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API route: AI Legal Simplifier & Jargon Decoder
app.post("/api/simplify", async (req, res) => {
  try {
    const { text, language = "English", context = "" } = req.body;
    if (!text || typeof text !== "string" || text.trim() === "") {
      return res.status(400).json({ error: "Text is required for legal simplification." });
    }

    const ai = getGeminiClient();
    
    const prompt = `You are an expert in Nigerian Law and a public educator.
Your task is to take this complex legal jargon, legal term, or legal question, and explain it to a regular Nigerian citizen in an extremely easy-to-understand, educational manner.

INPUT LEGAL TEXT/QUESTION:
"${text}"

TARGET LANGUAGE/DIALECT FOR EXPLANATION:
"${language}" (Please provide the main response in this requested dialect/language! Supported dialects include Nigerian English, Nigerian Pidgin, Yoruba, Igbo, and Hausa. If Pidgin is selected, please write authentic, light-hearted, and highly relatable Nigerian Pidgin. If Yoruba, Igbo, or Hausa is selected, please use clean local translation with key legal terms preserved in English in brackets where helpful).

CONTEXT/STAGE INDICATION:
${context ? `This is related to the following court stage: ${context}` : "General courtroom/legal procedure context."}

Please output a JSON object with the following structure. Break down everything elegantly. Do not wrap with extra characters, output raw JSON only:
{
  "translation": "An easy-to-read explanation entirely in the target language/dialect requested: ${language}. Keep it clear, friendly, and practical.",
  "simplifiedEnglish": "A simple English translation/explanation of the jargon or term for general reference. Write it at a 6th-grade reading level.",
  "rightsDisclaimer": "If applicable, what is a citizen's constitutional right or key legal protection regarding this specifically? (If not direct, give general procedural advice like 'You have the right to look for legal representation.')",
  "averageTimeline": "What is the typical timeline or waiting period for this in Nigerian courts? Be honest about typical backlogs, but mention statutory speed (e.g. 24-48 hours for police bails, months or years for trials).",
  "keyAdvice": [
    "Advice 1: What to write/do.",
    "Advice 2: Who to contact.",
    "Advice 3: Common mistakes to avoid."
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are a professional legal literacy assistant in Nigeria. You explain complex court rules, constitutional rights, and legal guidelines to laypeople in plain English, Pidgin English, Yoruba, Igbo, or Hausa. You must return your response in the requested JSON structure.",
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    const parsedData = JSON.parse(resultText);
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini simplifier error:", error);
    res.status(500).json({
      error: error.message || "An error occurred while simplifying the legal document.",
    });
  }
});

// 2. Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// 3. Vite middleware integration for production vs development
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve index.html or build files from /dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nigerian Legal Procedure server listening on port ${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Vite server initialization failed:", err);
});
