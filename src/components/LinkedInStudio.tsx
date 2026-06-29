/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Check, Copy, AlertTriangle, 
  Landmark, MessageSquare, Flame, HelpCircle, Eye, Brain, BookOpen, Layers
} from "lucide-react";
import { GeneratorResponse, PostAnalytics } from "../types";

// Supported Lifesciences domain families
const DOMAINS = [
  { id: "lifesciences", label: "Life Sciences", desc: "Clinical trials, digital diagnostics, & lab informatics", emoji: "🔬", color: "sky" },
  { id: "pharma", label: "Pharmaceuticals", desc: "Commercial ops, field CRM logging, & medical affairs", emoji: "💊", color: "indigo" },
  { id: "biotech", label: "Biotechnology", desc: "Platform technologies, candidate assets, & VC pitch decks", emoji: "🧬", color: "emerald" },
];

// Supported structural styles
const STYLES = [
  { id: "auto", label: "Auto-detect", desc: "System dynamically picks the best blueprint for your topic", tag: "Recommended", color: "indigo" },
  { id: "insight", label: "Insight Model", desc: "Contrarian hook + coined phrase + operational tension + standalone pull-quote", tag: "Deeply Viral", color: "sky" },
  { id: "story", label: "Narrative Arc", desc: "Precise micro-moment scene + personal transformation story + heavy industry lesson", tag: "High Trust", color: "amber" },
  { id: "blueprint", label: "Blueprint Framework", desc: "Specific system problem + numbered checklist with actionable parameters", tag: "Educational", color: "violet" },
  { id: "announce", label: "Announcement Protocol", desc: "Clear milestone + strategic significance + corporate impact alignment", tag: "Milestones", color: "emerald" },
];

// Rich domain + style suggestion database
const TOPIC_SUGGESTIONS: Record<string, Record<string, string[]>> = {
  lifesciences: {
    auto: [
      "Laboratory data taxidermy: why 90% of molecular diagnostics data remains trapped in flat PDF files rather than active telemetry.",
      "The clinical informatics debt: why trial database locks take months due to non-standardized site data schemas."
    ],
    insight: [
      "Laboratory data taxidermy: why 90% of molecular diagnostics data remains trapped in flat PDF files rather than active telemetry.",
      "Informatics debt: why top laboratory directors are wasting 15 hours a week manually mapping assays instead of analyzing compounds."
    ],
    story: [
      "The moment we realized that standardizing clinical trial data schemas across 12 distinct Eastern European sites would delay drug submission by 6 months.",
      "I watched an FDA laboratory inspector demand a physical wet-ink signature on a fully secure, end-to-end encrypted electronic audit log."
    ],
    blueprint: [
      "A 5-step blueprint to migrate decentralized clinical trial protocols from paper binders to secure real-time telemetry.",
      "How to audit cold-chain laboratory logistics to prevent integrity leaks before therapeutic molecules are compromised."
    ],
    announce: [
      "Announcing our breakthrough clinical trial telemetry pipeline, designed to reduce data query cycles by 40%.",
      "We are proud to integrate our secure data processing wrapper across three major clinical informatics cohorts."
    ]
  },
  pharma: {
    auto: [
      "Next Best Action (NBA) engines are turning elite medical science liaisons and reps into data-entry units logging notes nobody ever reads.",
      "MLR review cycles are where creative marketing goes to die. Why we must stop designing patient outreach by corporate committee."
    ],
    insight: [
      "Why legacy CRM call logs represent corporate data taxidermy—feeding multi-million dollar dashboards with fictitious customer feedback.",
      "The compliance theater of field training: spending 4 hours reviewing slide templates while patient-rep contact drops by 18%."
    ],
    story: [
      "Last Tuesday in Basel, we spent 2 hours arguing over a minor footnote font size on a slide template while field engagement rates dropped 14%.",
      "The moment I watched a commercial ops head realize their multi-million dollar CRM dashboard was feeding exclusively on fake rep logs."
    ],
    blueprint: [
      "A 5-step blueprint to audit digital shelf performance and prescription compliance across major e-pharmacy channels.",
      "How to structure an enterprise-safe prompt library for Medical Information (MedInfo) teams without exposing patient records."
    ],
    announce: [
      "ThoughtCraft has officially synchronized our LinkedIn Post Studio with three major global commercial operations divisions.",
      "Announcing our custom AI guidelines alignment tool, helping field reps write compliant communications in under 15 seconds."
    ]
  },
  biotech: {
    auto: [
      "Why biotech founders fail their Series A because they pitch molecular target mechanisms instead of clear commercial platform economics.",
      "The machine learning bottleneck in molecular discovery: why crystallographers spend 60% of their day organizing PPT slides."
    ],
    insight: [
      "The platform trap: why boasting about five clinical pipeline targets is a massive liability if you cannot fund IND-enabling safety profiles.",
      "Therapeutic target inflation is the newest biotech bubble. We must focus on manufacturing yield over sheer target volume."
    ],
    story: [
      "The moment our lead asset faced a surprise FDA clinical hold, and we had exactly 48 hours to present a remediation plan to our lead investors.",
      "We spent 4 hours with our head of structural biology trying to find out why our AI predictions missed a critical salt bridge."
    ],
    blueprint: [
      "A 5-step checklist for biotech founders pitching IND-enabling platform technology to risk-averse venture partners.",
      "How to structure target validation files for quick IND filing reviews without risking intellectual property leaks."
    ],
    announce: [
      "Proud to share that our lead therapeutic asset has officially cleared IND-enabling toxicity testing and enters Phase I.",
      "Announcing our structural biology modeling suite, accelerating lead compound selection from months to hours."
    ]
  }
};

// Rich, high-contrast text formatter for professional light theme
function RichPostFormatter({ text }: { text: string }) {
  if (!text) return null;
  
  return (
    <div className="font-sans text-sm md:text-base leading-relaxed text-slate-800 space-y-4 select-text font-medium">
      {text.split("\n").map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={i} className="h-2" />;
        }
        
        const isBullet = /^[•\-\*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed);
        const isHashtag = trimmed.startsWith("#") || trimmed.includes(" #");
        
        const renderBolds = (str: string) => {
          const parts = str.split(/\*\*(.*?)\*\*/g);
          return parts.map((part, idx) => {
            if (idx % 2 === 1) {
              return <strong key={idx} className="font-extrabold text-indigo-950 tracking-wide bg-indigo-50/50 px-1 rounded">{part}</strong>;
            }
            return part;
          });
        };

        if (isHashtag) {
          return (
            <p key={i} className="text-indigo-600 font-mono text-xs md:text-sm tracking-wider leading-relaxed font-bold">
              {renderBolds(line)}
            </p>
          );
        }

        if (isBullet) {
          const contentWithoutBullet = trimmed.replace(/^[•\-\*]\s|^\d+\.\s/, "");
          return (
            <div key={i} className="flex gap-2.5 pl-2">
              <span className="text-indigo-600 select-none font-extrabold">▪</span>
              <p className="flex-1 text-slate-800">{renderBolds(contentWithoutBullet)}</p>
            </div>
          );
        }

        return <p key={i} className="text-slate-800 leading-relaxed">{renderBolds(line)}</p>;
      })}
    </div>
  );
}

// Reusable start and end copy & rate panel
function CopyAndRateWidget({
  onCopy,
  copied,
  rating,
  hoverRating,
  setRating,
  setHoverRating,
  label
}: {
  onCopy: () => void;
  copied: boolean;
  rating: number | null;
  hoverRating: number | null;
  setRating: (r: number) => void;
  setHoverRating: (r: number | null) => void;
  label: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-3.5 rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-2">
        <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[9px] font-extrabold text-indigo-600 border border-indigo-100 uppercase tracking-widest">
          {label}
        </span>
        <button
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 font-sans text-[11px] font-bold text-indigo-600 transition-colors cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy Post"}
        </button>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="font-sans text-[10px] text-slate-500 font-bold uppercase tracking-wider">Rate Generation (1-10):</span>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((starNum) => {
            const isActive = (hoverRating || rating || 0) >= starNum;
            return (
              <button
                key={starNum}
                onMouseEnter={() => setHoverRating(starNum)}
                onMouseLeave={() => setHoverRating(null)}
                onClick={() => setRating(starNum)}
                className={`w-6 h-6 rounded font-mono text-[9px] font-extrabold border flex items-center justify-center transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm scale-105"
                    : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                }`}
              >
                {starNum}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function LinkedInStudio() {
  const [step, setStep] = useState<"setup" | "generating" | "result">("setup");
  const [selectedDomain, setSelectedDomain] = useState("lifesciences");
  const [selectedStyle, setSelectedStyle] = useState("auto");
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  
  const [loadingMsg, setLoadingMsg] = useState("Drafting industry concepts...");
  const [postContent, setPostContent] = useState("");
  const [thinkingContent, setThinkingContent] = useState("");
  const [showThinking, setShowThinking] = useState(false);
  
  const [analytics, setAnalytics] = useState<PostAnalytics | null>(null);
  const [feedback, setFeedback] = useState("");
  const [history, setHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [refining, setRefining] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Staggered status messages during text generation
  useEffect(() => {
    if (step !== "generating") return;
    const messages = [
      "Securing connection pipeline...",
      "Analyzing specialized operational context...",
      "Formulating attention hooks...",
      "Structuring sentence rhythms...",
      "Coining authoritative industry terms...",
      "Injecting relevant visual emojis...",
      "Running post intelligence audits...",
    ];
    let counter = 0;
    const interval = setInterval(() => {
      counter++;
      if (counter < messages.length) {
        setLoadingMsg(messages[counter]);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [step]);

  // Retrieve matching topic suggestions based on domain + style selected
  const activeSuggestions = TOPIC_SUGGESTIONS[selectedDomain]?.[selectedStyle] || 
                            TOPIC_SUGGESTIONS[selectedDomain]?.auto || [];

  // Handle generation action
  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setStep("generating");
    setErrorMsg(null);
    setRating(null);
    setShowThinking(false);

    const activeStyleLabel = STYLES.find(s => s.id === selectedStyle)?.label || "Auto-detect";
    const initialPrompt = `Draft a LinkedIn post. Style Requested: ${activeStyleLabel}.\nDomain family: ${selectedDomain}\nTopic: ${topic}\nTarget Audience: ${audience || "General Senior Leadership"}`;
    const initialHistory = [{ role: "user" as const, content: initialPrompt }];

    try {
      const response = await fetch("/api/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          audience,
          style: selectedStyle,
          domain: selectedDomain,
          history: []
        }),
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "An unexpected error occurred.");
      }

      const resData: GeneratorResponse = await response.json();
      setPostContent(resData.post);
      setThinkingContent(resData.thinking || "");
      setAnalytics(resData.analytics);
      setHistory([...initialHistory, { role: "assistant" as const, content: resData.post }]);
      
      // Dispatch interactive telemetry event for Developer Suite console
      window.dispatchEvent(new CustomEvent("prompt-telemetry", {
        detail: {
          type: "INITIAL_GENERATION",
          domain: selectedDomain,
          style: selectedStyle,
          topic: topic.length > 60 ? topic.substring(0, 60) + "..." : topic,
          audience: audience || "General Senior Leadership",
          timestamp: new Date().toLocaleTimeString()
        }
      }));

      setStep("result");
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to make secure API call. Please check if backend is running.");
      setStep("setup");
    }
  };

  // Conversational refinement
  const handleRefine = async () => {
    if (!feedback.trim() || refining) return;
    setRefining(true);
    setErrorMsg(null);

    const extendedHistory = [
      ...history,
      { role: "user" as const, content: `Refine the post based on this instruction: ${feedback}` }
    ];

    try {
      const response = await fetch("/api/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          audience,
          style: selectedStyle,
          domain: selectedDomain,
          feedback,
          history: history
        }),
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "An unexpected error occurred during refinement.");
      }

      const resData: GeneratorResponse = await response.json();
      setPostContent(resData.post);
      setThinkingContent(resData.thinking || "");
      setAnalytics(resData.analytics);
      setFeedback("");
      setHistory([...extendedHistory, { role: "assistant" as const, content: resData.post }]);

      // Dispatch interactive telemetry event for Developer Suite console
      window.dispatchEvent(new CustomEvent("prompt-telemetry", {
        detail: {
          type: "PROMPT_TWEAK_REFINEMENT",
          domain: selectedDomain,
          style: selectedStyle,
          tweak: feedback.length > 60 ? feedback.substring(0, 60) + "..." : feedback,
          timestamp: new Date().toLocaleTimeString()
        }
      }));
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Refinement fetch failed.");
    } finally {
      setRefining(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(postContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTopic("");
    setAudience("");
    setPostContent("");
    setThinkingContent("");
    setShowThinking(false);
    setAnalytics(null);
    setFeedback("");
    setHistory([]);
    setRating(null);
    setErrorMsg(null);
    setStep("setup");
  };

  return (
    <section id="studio" className="py-20 bg-white border-b border-slate-200/80 scroll-mt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            <Flame className="h-3.5 w-3.5 animate-pulse text-indigo-600" /> Life Sciences Studio
          </div>
          <h2 className="font-sans text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            LinkedIn Post Studio & Analytics
          </h2>
          <p className="font-sans text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-medium">
            Generate high-impact, regulatory-safe content powered by Gemini. Select your lifesciences family domain, structural blueprint, and pre-fill tailored topic prompts below.
          </p>
        </div>

        {/* Global Error Banner */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3.5 text-rose-800 shadow-sm"
          >
            <AlertTriangle className="h-5 w-5 mt-0.5 flex-shrink-0 text-rose-600" />
            <div className="space-y-1">
              <span className="font-sans font-bold text-sm">Security & Configuration Alert</span>
              <p className="font-sans text-xs text-rose-600 leading-normal font-medium">{errorMsg}</p>
            </div>
          </motion.div>
        )}

        {/* Main Interface Window */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xl">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 shadow-md shadow-indigo-600/50 animate-pulse" />
              <span className="font-mono text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                Life Sciences Authority Engine v2.5
              </span>
            </div>
            
            {step === "result" && (
              <button
                onClick={handleReset}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm cursor-pointer"
              >
                Create New Post
              </button>
            )}
          </div>

          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: SETUP FORM */}
              {step === "setup" && (
                <motion.div
                  key="setup"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {/* Domain Selector */}
                  <div className="space-y-3">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1">
                      1. Select Life Sciences Domain Family <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {DOMAINS.map((dom) => {
                        const isSel = selectedDomain === dom.id;
                        return (
                          <div
                            key={dom.id}
                            onClick={() => {
                              setSelectedDomain(dom.id);
                              // Auto update topic suggestions but don't clear the input immediately
                            }}
                            className={`cursor-pointer rounded-xl border p-4 transition-all duration-200 select-none ${
                              isSel 
                                ? "bg-indigo-50/50 border-indigo-500 shadow-sm" 
                                : "bg-white border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">{dom.emoji}</span>
                              <span className={`font-sans text-sm font-bold ${isSel ? "text-indigo-900" : "text-slate-800"}`}>
                                {dom.label}
                              </span>
                            </div>
                            <p className="font-sans text-[11px] text-slate-500 leading-normal font-semibold">
                              {dom.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Style Selector */}
                  <div className="space-y-3">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1">
                      2. Select Structural Blueprint <Layers className="h-3.5 w-3.5 text-slate-400" />
                    </label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {STYLES.map((st) => {
                        const isSel = selectedStyle === st.id;
                        return (
                          <div
                            key={st.id}
                            onClick={() => setSelectedStyle(st.id)}
                            className={`cursor-pointer rounded-xl border p-4 transition-all duration-200 select-none ${
                              isSel 
                                ? "bg-indigo-50/50 border-indigo-500 shadow-sm" 
                                : "bg-white border-slate-200 hover:border-slate-300"
                            } ${st.id === 'auto' ? 'md:col-span-2' : ''}`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className={`font-sans text-sm font-bold ${isSel ? "text-indigo-900" : "text-slate-800"}`}>
                                {st.label}
                              </span>
                              <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                                isSel 
                                  ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                                  : "bg-slate-50 border-slate-200 text-slate-500"
                              }`}>
                                {st.tag}
                              </span>
                            </div>
                            <p className="font-sans text-[11px] text-slate-500 leading-normal font-semibold">
                              {st.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Suggestion System */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-600 font-extrabold block">
                      💡 Suggested Topics for Selected Options:
                    </span>
                    <div className="flex flex-col gap-2">
                      {activeSuggestions.map((sug, idx) => (
                        <div
                          key={idx}
                          onClick={() => setTopic(sug)}
                          className="p-3 text-xs md:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50/20 transition-all cursor-pointer leading-normal font-semibold flex items-start gap-2 select-none"
                        >
                          <span className="text-indigo-600 mt-0.5 font-bold">🎯</span>
                          <span>{sug}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Input details */}
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label htmlFor="topic-input" className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
                          3. Post Topic / Context Outline
                        </label>
                        <span className="font-mono text-[9px] text-slate-400 font-bold">Customize or edit selected suggestion</span>
                      </div>
                      <textarea
                        id="topic-input"
                        rows={4}
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Select a suggestion above or enter your custom operational details..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors resize-y leading-relaxed shadow-inner"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="audience-input" className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
                        4. Target Audience (Optional)
                      </label>
                      <input
                        id="audience-input"
                        type="text"
                        value={audience}
                        onChange={(e) => setAudience(e.target.value)}
                        placeholder="e.g., Commercial Operations Heads, Clinical Informatics Directors"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={handleGenerate}
                      disabled={!topic.trim()}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all ${
                        !topic.trim() ? "opacity-40 cursor-not-allowed pointer-events-none" : "hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      Generate Authority Post
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: CREATIVE LOADING */}
              {step === "generating" && (
                <motion.div
                  key="generating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 space-y-5"
                >
                  <div className="relative flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full border-2 border-slate-200 border-t-indigo-600 animate-spin" />
                    <Sparkles className="absolute h-4 w-4 text-indigo-600 animate-pulse" />
                  </div>
                  
                  <div className="text-center space-y-1.5">
                    <span className="font-mono text-[10px] tracking-widest uppercase text-slate-400 font-extrabold animate-pulse">
                      Synthesizing Authority Prompt
                    </span>
                    <p className="font-sans text-sm font-bold text-slate-700">
                      {loadingMsg}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: INTERACTIVE PORTAL RESULTS */}
              {step === "result" && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Top copy-and-rate bar */}
                  <CopyAndRateWidget
                    label="TOP CONTROLS"
                    onCopy={handleCopy}
                    copied={copied}
                    rating={rating}
                    hoverRating={hoverRating}
                    setRating={setRating}
                    setHoverRating={setHoverRating}
                  />

                  {/* Generated Text View */}
                  <div className="space-y-2.5">
                    <div className="relative rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-inner overflow-hidden">
                      <div className="absolute top-0 right-0 h-24 w-24 bg-indigo-500/5 blur-[40px] pointer-events-none" />
                      
                      {/* Interactive Rich View */}
                      <RichPostFormatter text={postContent} />
                    </div>
                  </div>

                  {/* Bottom copy-and-rate bar */}
                  <CopyAndRateWidget
                    label="BOTTOM CONTROLS"
                    onCopy={handleCopy}
                    copied={copied}
                    rating={rating}
                    hoverRating={hoverRating}
                    setRating={setRating}
                    setHoverRating={setHoverRating}
                  />

                  {/* Strategic Thinking Process Accordion - Displays AI interior thoughts from system prompt */}
                  {thinkingContent && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
                      <button
                        onClick={() => setShowThinking(!showThinking)}
                        className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-100 hover:bg-slate-150 transition-colors text-left font-sans text-xs font-bold text-slate-700 select-none cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-indigo-600 animate-pulse" />
                          <span>Strategic Thinking Space (Universal Master Architect Prompt Process)</span>
                        </div>
                        <span className="font-mono text-[10px] text-indigo-600 font-extrabold bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-100">
                          {showThinking ? "Collapse" : "Expand thoughts"}
                        </span>
                      </button>
                      
                      <AnimatePresence>
                        {showThinking && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-slate-200"
                          >
                            <div className="p-5 font-mono text-[11px] text-slate-600 bg-white leading-relaxed whitespace-pre-wrap max-h-[250px] overflow-y-auto scrollbar-thin">
                              {thinkingContent}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* Post Intelligence breakdown block */}
                  {analytics && (
                    <div className="space-y-4 pt-6 border-t border-slate-200">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-600 font-extrabold block">
                        Bespoke Post Intelligence Report
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Hook Assessment */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4.5 space-y-3 shadow-sm">
                          <div className="flex items-start justify-between">
                            <span className="font-sans text-[11px] font-bold text-slate-500">Hook Score</span>
                            <span className="font-mono text-[11px] font-extrabold text-indigo-600">{analytics.hook_score}/10</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-indigo-600 transition-all duration-500" 
                              style={{ width: `${analytics.hook_score * 10}%` }}
                            />
                          </div>
                          <p className="font-sans text-[11px] text-slate-500 leading-normal italic font-medium">
                            "{analytics.hook_note}"
                          </p>
                        </div>

                        {/* Engagement assessment */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4.5 space-y-3 shadow-sm">
                          <div className="flex items-start justify-between">
                            <span className="font-sans text-[11px] font-bold text-slate-500">Consulting Realism</span>
                            <span className="font-mono text-[11px] font-extrabold text-emerald-600">{analytics.pharma_score}/10</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-emerald-500 transition-all duration-500" 
                              style={{ width: `${analytics.pharma_score * 10}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                            <span>Expected Engagement:</span>
                            <span className="font-bold text-slate-800">{analytics.engagement}</span>
                          </div>
                        </div>

                        {/* Recommended Time info */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4.5 flex flex-col justify-between gap-3 shadow-sm">
                          <div className="space-y-1">
                            <span className="font-sans text-[11px] font-bold text-slate-500 block">Peak Delivery Window</span>
                            <span className="font-mono text-sm font-extrabold text-slate-800 tracking-tight">{analytics.best_time}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 leading-none font-bold">
                            <span>🚀 Optimized release timezone</span>
                          </div>
                        </div>
                      </div>

                      {/* Best Coined line highlight */}
                      <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 border-l-4 border-l-indigo-600 space-y-1 shadow-sm">
                        <span className="font-mono text-[9px] tracking-wider uppercase text-indigo-600 font-extrabold">
                          Screenshot Recommendation (Coined Phrase Highlight)
                        </span>
                        <p className="font-sans text-xs md:text-sm text-indigo-950 leading-normal font-bold italic">
                          "{analytics.strongest_line}"
                        </p>
                      </div>

                      {/* Recommended structural fix */}
                      <div className="text-xs md:text-sm text-slate-600 flex items-start gap-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-amber-600 font-mono text-[10px] uppercase font-extrabold tracking-widest mt-0.5">Advice:</span>
                        <p className="flex-1 text-slate-500 leading-relaxed font-semibold"><strong className="text-slate-700 font-extrabold">Immediate Tuning:</strong> {analytics.one_fix}</p>
                      </div>
                    </div>
                  )}

                  {/* Refine dialog form */}
                  <div className="pt-6 border-t border-slate-200 space-y-3">
                    <label htmlFor="refine-input" className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block">
                      Refine Content Dialog
                    </label>
                    <div className="flex gap-2">
                      <textarea
                        id="refine-input"
                        rows={2}
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="e.g., Change the hook to focus on Eli Lilly operations, make it tighter, add an extra contrarian bullet..."
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed shadow-inner"
                      />
                      <button
                        onClick={handleRefine}
                        disabled={!feedback.trim() || refining}
                        className={`inline-flex items-center justify-center rounded-xl bg-slate-100 border border-slate-200 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-all shadow-sm cursor-pointer ${
                          !feedback.trim() || refining ? "opacity-30 cursor-not-allowed" : "hover:-translate-y-0.5"
                        }`}
                      >
                        {refining ? "Tuning..." : "Refine"}
                      </button>
                    </div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
