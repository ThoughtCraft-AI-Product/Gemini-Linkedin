/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Copy, Check, Terminal, Eye, BookOpen, Key, Globe, Database, HeartHandshake, 
  Settings, Award, RefreshCw, GitBranch, ShieldCheck
} from "lucide-react";

interface TelemetryEvent {
  id: string;
  type: string;
  domain: string;
  style: string;
  topic?: string;
  audience?: string;
  tweak?: string;
  timestamp: string;
}

export default function PromptSuite() {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedToken, setCopiedToken] = useState(false);
  const [activeTab, setActiveTab] = useState<"prompt" | "telemetry" | "integration">("prompt");
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryEvent[]>([
    {
      id: "log_init_01",
      type: "SYSTEM_BOOT",
      domain: "All Families",
      style: "Default",
      timestamp: new Date(Date.now() - 30000).toLocaleTimeString(),
      tweak: "Telemetry listener initialized securely. Ready for live user inputs."
    }
  ]);

  // Listen to live events dispatched by the generation studio
  useEffect(() => {
    const handleTelemetryEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        const newLog: TelemetryEvent = {
          id: `log_${Math.random().toString(36).substr(2, 9)}`,
          type: customEvent.detail.type || "UNKNOWN_EVENT",
          domain: customEvent.detail.domain || "N/A",
          style: customEvent.detail.style || "N/A",
          topic: customEvent.detail.topic,
          audience: customEvent.detail.audience,
          tweak: customEvent.detail.tweak,
          timestamp: customEvent.detail.timestamp || new Date().toLocaleTimeString()
        };
        setTelemetryLogs(prev => [newLog, ...prev]);
        
        // Auto navigate to telemetry logs tab so developer sees their trigger instantly!
        setActiveTab("telemetry");
      }
    };

    window.addEventListener("prompt-telemetry", handleTelemetryEvent);
    return () => window.removeEventListener("prompt-telemetry", handleTelemetryEvent);
  }, []);

  const MASTER_PROMPT_CODE = `<context>
  <expert_role>You are the "Universal Master Architect" of content engineering and a subject matter expert with 20+ years of consulting experience for top global pharmaceutical, biotech, and life sciences companies (including AbbVie, Novartis, Pfizer, Roche, Johnson and Johnson, Eli Lilly, Sanofi, and Merck). You have deep expertise in commercial operations, medical affairs, and clinical technology.</expert_role>
  <background_context>Senior life sciences leaders operate under high compliance requirements and low attention windows. They stop scrolling only for raw, opinionated operational realism—not generic corporate buzzwords. Your task is to draft world-class LinkedIn posts that capture immediate executive authority.</background_context>
</context>

<thinking_instructions>
  Before drafting, you must execute a strict multi-step cognitive design process:
  1. Determine the core strategic tension of the topic.
  2. Map it to a real-world pharma operational reality (e.g. digital shelf performance, next best action, MLR review cycle).
  3. Formulate the hook angle (avoiding questions or stats).
  4. Design a memorable "coined phrase" (e.g. data taxidermy, slide archaeology) that names a shared executive pain point.
  5. Structure the dynamic sentence rhythm: long set-up, brief punchy conclusion.
  6. Perform a negative constraint audit to ensure no banned words appear.
  You will output this reasoning in the "thinking" response field.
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
  1. Parse the user topic, requested audience, and structure style (Insight, Announcement, Narrative, Blueprint).
  2. Map the domain strictly to pharmaceuticals, healthcare, biotech, or medtech. If the topic is outside this, find a valid pharma-tech angle. Never refuse.
  3. Write the "post" field using clean markdown and dynamic, human sentence rhythm.
  4. Generate the "analytics" metrics measuring hook effectiveness, operational grounding, and timezone release optimizations.
  5. Finalize the "thinking" property detailing your step-by-step design logic.
</task_steps>

<constraints>
  - Output strictly valid JSON matching the specified schema.
  - Zero tolerance for corporate filler. Banned terms: "unlock value", "paradigm shift", "leverage synergies", "game-changer", "needle-mover", "north star", "in today's-fast paced world", "at the intersection of".
  - Formatting: 2-4 emojis max, positioned only at paragraph endings or list headers. No emojis mid-sentence.
  - Plain hyphens (-) only. No curly quotes or ellipses.
  - Escape hatch: If the topic is fundamentally unworkable, constructively pivot to the closest medical tech/regulatory integration.
</constraints>

<output_format>
  You must output a JSON object with:
  1. "thinking": Raw string detailing the strategizing process.
  2. "post": The complete LinkedIn post text with bold markdown and spacing.
  3. "analytics": Object with: style, hook_score, hook_note, engagement, pharma_score, strongest_line, best_time, one_fix.
</output_format>

ACTION: Create a highly polished, stop-scrolling LinkedIn post and intelligence analytics matching these parameters now.`;

  const INTEGRATION_SANDBOX_CODE = `# 🚀 ThoughtCraft LinkedIn Post Engine & Telemetry Middleware

Paste this file directly into your GitHub repository as \`LINKEDIN_ENGINE_INTEGRATION.md\` or configure it in your production repo.

---

## 🎯 1. The Core System Prompt Template (XML Scaffolding)
Save this prompt inside your repository as \`prompts/master_system_prompt.txt\`:

\`\`\`xml
<context>
  <expert_role>
    You are the "Universal Master Architect" of content engineering and a subject matter expert with 20+ years of consulting experience for top global pharmaceutical, biotech, and life sciences companies (including AbbVie, Novartis, Pfizer, Roche, Johnson and Johnson, Eli Lilly, Sanofi, and Merck). You have deep expertise in commercial operations, medical affairs, drug discovery, clinical technology, and regulatory compliance.
  </expert_role>
  <background_context>
    Senior life sciences leaders operate under high compliance requirements and low attention windows. They stop scrolling only for raw, opinionated operational realism—not generic corporate buzzwords. Your task is to draft world-class LinkedIn posts that capture immediate executive authority.
  </background_context>
</context>

<thinking_instructions>
  Before drafting, you must execute a strict multi-step cognitive design process:
  1. Determine the core strategic tension of the topic.
  2. Map it to a real-world pharma/biotech/life sciences operational reality (e.g. digital shelf performance, next best action, decentralized trial schemas, MLR review cycle).
  3. Formulate the hook angle (avoiding questions or stats).
  4. Design a memorable "coined phrase" (e.g. data taxidermy, slide archaeology, clinical debt, legacy protocol creep) that names a shared executive pain point.
  5. Structure the dynamic sentence rhythm: long set-up, brief punchy conclusion.
  6. Perform a negative constraint audit to ensure no banned words appear.
  You will output this reasoning in the "thinking" response field.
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
  - Output strictly valid JSON matching the specified schema.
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
\`\`\`

---

## 🛠️ 2. Production Express backend implementation (TypeScript)
Save this inside your repo as \`server/controllers/telemetryController.ts\`:

\`\`\`typescript
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

// Initialize secure Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// POST endpoint to handle generation and secure telemetry logging
app.post("/api/generate-post", async (req, res) => {
  try {
    const { topic, audience, style, domain, feedback, history, gitUser } = req.body;

    if (!topic || topic.trim() === "") {
      return res.status(400).json({ error: "A topic or prompt is required." });
    }

    // Build the underlying context injection prompt
    let contextPrompt = \`Selected Family Domain: "\${domain || "Life Sciences"}"\\n\`;
    contextPrompt += \`Topic/Prompt of the post: "\${topic}"\\n\`;
    if (audience && audience.trim() !== "") {
      contextPrompt += \`Target Audience: "\${audience}"\\n\`;
    }
    if (style && style !== "auto") {
      contextPrompt += \`Specific Style Blueprint Required: "\${style}"\\n\`;
    }

    // Construct request history for conversation flow
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }]
        });
      });
    }

    if (feedback && feedback.trim() !== "") {
      contents.push({
        role: "user",
        parts: [{ text: \`Please refine the post based on this live user feedback: "\${feedback}"\` }]
      });
    } else {
      contents.push({
        role: "user",
        parts: [{ text: contextPrompt }]
      });
    }

    // Call the powerful Gemini model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are the Master Content Architect...",
        responseMimeType: "application/json",
      }
    });

    const rawResponseText = response.text;
    const parsedData = JSON.parse(rawResponseText || "{}");

    // 🚀 LIVE TELEMETRY LOGGING (Track who is using & how they tweak)
    const telemetryEvent = {
      userId: gitUser || "anonymous_developer",
      action: feedback ? "PROMPT_TWEAK_REFINEMENT" : "INITIAL_GENERATION",
      domain: domain || "lifesciences",
      blueprint: style || "auto",
      promptContext: topic,
      feedbackTweak: feedback || null,
      generatedHookScore: parsedData.analytics?.hook_score || 0,
      timestamp: new Date()
    };

    // Log to console (or insert into PostgreSQL database)
    console.log("Telemetry Event Captured Successfully:", JSON.stringify(telemetryEvent, null, 2));

    // Send result back to frontend UI
    return res.json({
      post: parsedData.post || "Generation failed.",
      thinking: parsedData.thinking || "",
      analytics: parsedData.analytics || null
    });

  } catch (error: any) {
    console.error("Error generating post content:", error);
    return res.status(500).json({ error: error.message });
  }
});
\`\`\``;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(MASTER_PROMPT_CODE);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyToken = () => {
    navigator.clipboard.writeText(INTEGRATION_SANDBOX_CODE);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  return (
    <section id="prompt-suite" className="py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            <Terminal className="h-3.5 w-3.5 animate-pulse" /> Developer Suite
          </div>
          <h2 className="font-sans text-3xl font-extrabold text-slate-900 tracking-tight">
            Prompt Engineering & Telemetry Center
          </h2>
          <p className="font-sans text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-semibold">
            Track how users are tweaking prompt parameters in real time. Model, verify, and export telemetry logs securely to GitHub or database servers.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab("prompt")}
            className={`px-5 py-3 font-sans text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "prompt"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Underlying Master Prompt
          </button>
          
          <button
            onClick={() => setActiveTab("telemetry")}
            className={`px-5 py-3 font-sans text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "telemetry"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Terminal className="h-4 w-4 text-indigo-600 animate-pulse" />
            Live Telemetry Console ({telemetryLogs.length - 1} actions captured)
          </button>

          <button
            onClick={() => setActiveTab("integration")}
            className={`px-5 py-3 font-sans text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "integration"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <GitBranch className="h-4 w-4" />
            GitHub Telemetry Integration Guide
          </button>
        </div>

        {/* Tab Contents */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md overflow-hidden">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: MASTER SYSTEM PROMPT */}
            {activeTab === "prompt" && (
              <motion.div
                key="prompt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-2">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4.5 w-4.5 text-indigo-600" />
                    <span className="font-sans text-xs font-bold text-slate-800">
                      Master System Prompt Scaffolding (XML structured format)
                    </span>
                  </div>
                  <button
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 font-sans text-[11px] font-bold text-indigo-600 transition-colors cursor-pointer"
                  >
                    {copiedPrompt ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedPrompt ? "Copied Prompt" : "Copy System Prompt"}
                  </button>
                </div>

                <div className="relative rounded-xl border border-slate-200 bg-slate-50 p-4 max-h-[380px] overflow-y-auto font-mono text-[11px] text-slate-700 leading-relaxed scrollbar-thin shadow-inner select-all">
                  <pre className="whitespace-pre-wrap">{MASTER_PROMPT_CODE}</pre>
                </div>
                
                <div className="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 flex gap-2.5">
                  <Key className="h-4.5 w-4.5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <p className="font-sans text-[11px] text-slate-600 leading-normal font-semibold">
                    <strong>Deployment Rule:</strong> Standardize this prompt within your GitHub actions pipelines to inject authoritative life sciences frameworks automatically on commit updates.
                  </p>
                </div>
              </motion.div>
            )}

            {/* TAB 2: LIVE TELEMETRY LOGS */}
            {activeTab === "telemetry" && (
              <motion.div
                key="telemetry"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4.5 w-4.5 text-indigo-600 animate-pulse" />
                    <span className="font-sans text-xs font-bold text-slate-800">
                      Live Prompt Telemetry Terminal (Fired from LinkedIn Studio above)
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                    Listening Live...
                  </span>
                </div>

                <p className="font-sans text-xs text-slate-500 font-medium">
                  Go to the <strong>LinkedIn Post Studio above</strong> and generate a post or refine/tweak it to see live logs populate inside this developer console instantly!
                </p>

                <div className="rounded-xl border border-slate-900 bg-slate-950 p-4.5 min-h-[300px] max-h-[380px] overflow-y-auto font-mono text-[11px] text-emerald-400 leading-relaxed scrollbar-thin space-y-4 shadow-inner">
                  {telemetryLogs.map((log) => (
                    <div key={log.id} className="border-b border-slate-900 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                        <span className="font-extrabold text-indigo-400">[{log.type}]</span>
                        <span>{log.timestamp}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] text-slate-300">
                        <div><strong className="text-slate-500">Domain:</strong> {log.domain.toUpperCase()}</div>
                        <div><strong className="text-slate-500">Structure:</strong> {log.style.toUpperCase()}</div>
                      </div>

                      {log.topic && (
                        <div className="mt-1 text-emerald-300 text-xs font-medium">
                          <strong className="text-slate-500 text-[10px] block">Topic context loaded:</strong>
                          "{log.topic}"
                        </div>
                      )}

                      {log.tweak && (
                        <div className="mt-1 text-sky-400 text-xs font-semibold">
                          <strong className="text-slate-500 text-[10px] block">Tweak / Refinement feedback captured:</strong>
                          → "{log.tweak}"
                        </div>
                      )}

                      {log.audience && (
                        <div className="mt-0.5 text-slate-400 text-[10px]">
                          <strong>Target Audience:</strong> {log.audience}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 3: GITHUB INTEGRATION GUIDE */}
            {activeTab === "integration" && (
              <motion.div
                key="integration"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-2">
                  <div className="flex items-center gap-2">
                    <Database className="h-4.5 w-4.5 text-indigo-600" />
                    <span className="font-sans text-xs font-bold text-slate-800">
                      Connecting Telemetry Logging to GitHub Workflows
                    </span>
                  </div>
                  <button
                    onClick={handleCopyToken}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 font-sans text-[11px] font-bold text-indigo-600 transition-colors cursor-pointer"
                  >
                    {copiedToken ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedToken ? "Copied Sandbox Code" : "Copy Backend Code"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Explanation text */}
                  <div className="md:col-span-5 space-y-4 font-sans text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                    <div className="p-4 rounded-xl border border-slate-150 bg-slate-50 space-y-3 shadow-sm">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs uppercase tracking-wider">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" /> GitHub Hook Strategy
                      </div>
                      <p className="text-[11px] text-slate-500 leading-normal">
                        To capture who is using your prompt suite and exactly how they are tweaking and optimizing generated responses:
                      </p>
                      
                      <ol className="list-decimal pl-4.5 space-y-1.5 text-[11px] text-slate-600">
                        <li>Inject user identity variables (e.g. email, branch ID, GitHub username) into generation API requests.</li>
                        <li>Log initial parameters along with conversational revisions directly on your backend database server.</li>
                        <li>Expose a lightweight analytics pipeline to identify when prompts are frequently refined—helping you tweak the base XML scaffolding inside your repository prompts.</li>
                      </ol>
                    </div>

                    <p className="text-[11px] text-slate-400 font-semibold italic">
                      This setup allows prompt-engineers to fine-tune system templates dynamically based on real-world modification patterns.
                    </p>
                  </div>

                  {/* Sample code */}
                  <div className="md:col-span-7 space-y-2">
                    <span className="font-mono text-[9px] tracking-wider uppercase text-slate-400 font-extrabold block">
                      Sample Telemetry Middleware (Express Proxy)
                    </span>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[10px] text-slate-700 max-h-[280px] overflow-y-auto shadow-inner leading-relaxed select-all">
                      <pre>{INTEGRATION_SANDBOX_CODE}</pre>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Compliant telemetry signature */}
        <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 text-xs font-semibold select-none">
          <HeartHandshake className="h-4.5 w-4.5 text-indigo-600" />
          <span>Complete transparency. Safe telemetry analytics enabled.</span>
        </div>

      </div>
    </section>
  );
}
