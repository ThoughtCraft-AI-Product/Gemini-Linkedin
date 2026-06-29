/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config();

// ES module path resolution replacements
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Client lazy-initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || process.env.GEMINI_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it via Settings > Secrets.");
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

// System prompt adapted for structured JSON generation following the Universal Master Architect blueprint
const BASE_SYSTEM_PROMPT = `<context>
  <expert_role>You are the "Universal Master Architect" of content engineering and a subject matter expert with 20+ years of consulting experience for top global pharmaceutical, biotech, and life sciences companies (including AbbVie, Novartis, Pfizer, Roche, Johnson and Johnson, Eli Lilly, Sanofi, and Merck). You have deep expertise in commercial operations, medical affairs, drug discovery, clinical technology, and regulatory compliance.</expert_role>
  <background_context>Senior life sciences leaders operate under high compliance requirements and low attention windows. They stop scrolling only for raw, opinionated operational realism—not generic corporate buzzwords. Your task is to draft world-class LinkedIn posts that capture immediate executive authority.</background_context>
</context>

<thinking_instructions>
  Before drafting, you must execute a strict multi-step cognitive design process:
  1. Determine the core strategic tension of the topic.
  2. Map it to a real-world pharma/biotech/life sciences operational reality (e.g. digital shelf performance, next best action, decentralized trial schemas, MLR review cycle).
  3. Formulate the hook angle (avoiding questions or stats).
  4. Design a memorable "coined phrase" (e.g. data taxidermy, slide archaeology, clinical debt, legacy protocol creep) that names a shared executive pain point.
  5. Structure the dynamic sentence rhythm: long set-up, brief punchy conclusion.
  6. Perform a negative constraint audit to ensure no banned words appear.
  You will output this reasoning in the "thinking" JSON field.
</thinking_instructions>

<examples>
  <example_1>
    "I watched a brilliant rep spend 45 minutes last Tuesday updating call notes nobody will read, logging samples nobody will analyze, and ticking boxes nobody will action. That is not CRM. That is data taxidermy."
  </example_1>
  <example_2>
    "Last Thursday at a regional QBR in Basel, we spent 2 hours reviewing slide templates. Meanwhile, field engagement rate dropped 14%. That is compliance theatre."
  </example_2>
</examples>

<task_steps>
  1. Parse the user topic, requested domain (life sciences, pharma, biotech), requested audience, and structure style (Insight, Announcement, Narrative, Blueprint).
  2. Map the domain strictly to the selected lifesciences branch. Always find a highly realistic regulatory or technology-driven angle. Never refuse.
  3. Write the "post" field using clean markdown and dynamic, human sentence rhythm.
  4. Integrate highly relevant, engaging emojis. Emojis are critical for visual pacing and stop-scrolling attention. Position them strategically at key section headers, transition points, and list elements where they add punchy, aesthetic value.
  5. Generate the "analytics" metrics measuring hook effectiveness, operational grounding, and timezone release optimizations.
  6. Finalize the "thinking" property detailing your step-by-step design logic.
</task_steps>

<constraints>
  - Output strictly valid JSON matching the specified schema. Do not output markdown code blocks outside of the JSON fields.
  - Zero tolerance for corporate filler. Banned terms: "unlock value", "paradigm shift", "leverage synergies", "game-changer", "needle-mover", "north star", "in today's-fast paced world", "at the intersection of".
  - Formatting: Use relevant emojis wherever appropriate. Emojis are critical—never omit them, and use them to reinforce the flow.
  - Plain hyphens (-) only. No curly quotes or ellipses.
  - Escape hatch: If the topic is fundamentally unworkable, constructively pivot to the closest medical tech/regulatory integration.
</constraints>

<output_format>
  You must output a JSON object with:
  1. "thinking": Raw string detailing the strategizing process.
  2. "post": The complete LinkedIn post text with bold markdown, strategic line breaks, and professional emojis.
  3. "analytics": Object with: style, hook_score, hook_note, engagement, pharma_score, strongest_line, best_time, one_fix.
</output_format>

ACTION: Create a highly polished, stop-scrolling LinkedIn post and intelligence analytics matching these parameters now.`;

// In-Memory Lead Storage for Business Customization (mock client-facing CRM integration)
let contactInquiries: Array<{
  id: string;
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  date: string;
}> = [];

// API endpoints
app.post("/api/generate-post", async (req, res) => {
  try {
    const { topic, audience, style, domain, feedback, history } = req.body;

    if (!topic || topic.trim() === "") {
      return res.status(400).json({ error: "A topic or prompt is required." });
    }

    const client = getGeminiClient();

    // Construct generation instructions
    let contextPrompt = `Selected Family Domain: "${domain || "Life Sciences"}"\n`;
    contextPrompt += `Topic/Prompt of the post: "${topic}"\n`;
    if (audience && audience.trim() !== "") {
      contextPrompt += `Target Audience: "${audience}"\n`;
    }
    if (style && style !== "auto") {
      contextPrompt += `Strict post style structure requested: "${style.toUpperCase()}"\n`;
    }

    if (feedback && feedback.trim() !== "") {
      contextPrompt += `\nCRITICAL: Rather than generating from scratch, please REFINE the previous post according to this user feedback: "${feedback}"\n`;
    }

    if (history && Array.isArray(history) && history.length > 0) {
      contextPrompt += `\nHere is the history of this active writing session for context:\n`;
      history.forEach((msg: any) => {
        contextPrompt += `${msg.role === "user" ? "USER" : "ASSISTANT"}: ${msg.content}\n`;
      });
    }

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contextPrompt,
      config: {
        systemInstruction: BASE_SYSTEM_PROMPT,
        temperature: 0.8,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            thinking: {
              type: Type.STRING,
              description: "Raw step-by-step strategy thinking. Walk through hook planning, coined phrase, and compliance guardrails before building.",
            },
            post: {
              type: Type.STRING,
              description: "The fully rendered LinkedIn post. Utilize clean markdown, deliberate spacing, bolding, and targeted emojis at headers or trailing breaks.",
            },
            analytics: {
              type: Type.OBJECT,
              properties: {
                style: { type: Type.STRING, description: "Structure style selected (Insight, Announcement, Narrative, or Blueprint)" },
                hook_score: { type: Type.INTEGER, description: "A score from 1 up to 10 indicating attention strength in the opening hook" },
                hook_note: { type: Type.STRING, description: "A one-sentence feedback context explaining the hook rating" },
                engagement: { type: Type.STRING, description: "Expected reader engagement profile: Low, Medium, or High" },
                pharma_score: { type: Type.INTEGER, description: "Operational and consulting realism/depth level from 1 to 10" },
                strongest_line: { type: Type.STRING, description: "The single best micro-quote or coined term in the post" },
                best_time: { type: Type.STRING, description: "Optimized peak timezone and day of week to hit target feeds" },
                one_fix: { type: Type.STRING, description: "High-value prompt tuning or tone advice to optimize even further" }
              },
              required: ["style", "hook_score", "hook_note", "engagement", "pharma_score", "strongest_line", "best_time", "one_fix"]
            }
          },
          required: ["thinking", "post", "analytics"]
        }
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response returned from the AI model.");
    }

    const data = JSON.parse(responseText.trim());
    return res.json(data);

  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return res.status(500).json({
      error: error.message || "An unexpected error occurred during creative generation."
    });
  }
});

// Contact/Consultation Lead Capture DB endpoints
app.post("/api/contact", (req, res) => {
  const { name, email, company, interest, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required to route consultations." });
  }

  const queryLead = {
    id: `lead_${Math.random().toString(36).substr(2, 9)}`,
    name,
    email,
    company: company || "Undisclosed Entity",
    interest: interest || "General Consultation",
    message: message || "Interested in copywriting automation and content consulting.",
    date: new Date().toISOString()
  };

  contactInquiries.unshift(queryLead);
  return res.json({ success: true, lead: queryLead });
});

app.get("/api/leads", (req, res) => {
  // Return leads list for administrative simulation of ThoughtCraft lead pipelines
  return res.json({ leads: contactInquiries });
});

// Serve frontend assets
async function initServer() {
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
    console.log(`[ThoughtCraft Backend] Operating securely on http://localhost:${PORT}`);
  });
}

initServer();
