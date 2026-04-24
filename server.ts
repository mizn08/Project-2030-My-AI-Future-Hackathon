import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import admin from "firebase-admin";
import { genkit } from "genkit";
import { googleAI, gemini15Flash } from "@genkit-ai/googleai";
import { z } from "zod";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Genkit Telemetry and Logging configuration
process.env.GENKIT_TELEMETRY_IGNORE_FAILED_SPAN = "true";
process.env.GENKIT_LOG_LEVEL = "debug";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Firebase Admin
admin.initializeApp({
  projectId: "fluid-honor-445101-r0", // Extracted from config
});

// Initialize Genkit with API key safety
const getApiKey = () => {
  // Check common env names. Note: GEMINI_API_KEY is usually provided by AI Studio.
  const key = 
    process.env.GEMINI_API_KEY || 
    process.env.GOOGLE_GENAI_API_KEY || 
    process.env.GOOGLE_API_KEY;
  
  // Detect placeholder values from template
  if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
    console.warn("WARNING: No valid Gemini API key found. API calls will fail until a key is provided in 'Secrets'.");
    return undefined;
  }
  return key;
};

const apiKey = getApiKey();
// Genkit plugins often check GOOGLE_GENAI_API_KEY by default if not passed in config
if (apiKey) {
  process.env.GOOGLE_GENAI_API_KEY = apiKey;
}

const ai = genkit({
  plugins: [
    googleAI({ apiKey }),
  ],
  model: gemini15Flash,
  // @ts-ignore - Required for environments with restricted telemetry outgoing connections
  ignoreFailedSpan: true,
});

export const chatFlow = ai.defineFlow(
  {
    name: "chatFlow",
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    const llmResponse = await ai.generate({
      prompt: prompt,
    });
    return llmResponse.text;
  }
);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Middleware to verify Firebase Auth token
  const authenticate = async (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const idToken = authHeader.split("Bearer ")[1];
    try {
      const decodedToken = await admin.auth().verifyIdToken(idToken);
      req.user = decodedToken;
      next();
    } catch (error) {
      console.error("Auth Error:", error);
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // AI Advisor Endpoint
  app.post("/api/advisor/health-summary", authenticate, async (req, res) => {
    try {
      // In a real app, you would fetch business data from Firestore here
      // For this demo, we'll use contextual data provided in the prompt
      const { businessData } = req.body;
      
      const response = await ai.generate({
        prompt: `You are a professional SME Financial Advisor. 
        Analyze the following business financial data and provide a concise (max 3 sentences) health summary.
        Data: ${JSON.stringify(businessData)}
        
        Focus on:
        1. Revenue trends.
        2. Operational cash flow.
        3. Risks like BNPL EAPR burden (e.g. 18%).
        
        Output should be professional, insightful, and actionable.`,
      });

      res.json({ summary: response.text });
    } catch (error) {
      console.error("Genkit Error:", error);
      res.status(500).json({ error: "Failed to generate summary" });
    }
  });

  app.post("/api/chat", authenticate, async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }
      
      const result = await chatFlow(message);
      res.json({ response: result });
    } catch (error) {
      console.error("Chat Flow Error:", error);
      res.status(500).json({ error: "Failed to run chat flow" });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
