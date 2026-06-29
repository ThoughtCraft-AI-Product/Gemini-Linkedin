/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Lightbulb, TrendingUp } from "lucide-react";

interface HeroProps {
  onCtaClick: (sectionId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-12 left-12 -z-10 h-[200px] w-[200px] rounded-full bg-violet-500/5 blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
              <span className="font-mono text-[10px] font-bold text-slate-700 tracking-wider uppercase">
                Content Strategy & Copy Automation for Enterprise Leaders
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Turn Industry Expertise into <br />
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
                Market Authority
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto lg:mx-0 max-w-2xl font-sans text-base md:text-lg text-slate-600 leading-relaxed"
            >
              ThoughtCraft is an elite copywriting studio and digital pipeline builder. We design high-impact strategic content that stops senior decision-makers mid-scroll. No fluff, no clichés — only deep domain grounding.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => onCtaClick("studio")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Launch LinkedIn Post Studio
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                onClick={() => onCtaClick("services")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50"
              >
                Explore Strategic Services
              </button>
            </motion.div>

            {/* Benchmarked section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="pt-6 border-t border-slate-200 space-y-3 animate-fade-in"
            >
              <p className="font-mono text-[9px] text-slate-400 tracking-widest uppercase font-bold">
                Designed to surpass elite enterprise thresholds
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-3 text-slate-600 font-sans text-xs font-bold">
                <span className="hover:text-indigo-600 transition-colors">AbbVie Standards</span>
                <span className="text-slate-300">•</span>
                <span className="hover:text-indigo-600 transition-colors">Novartis Blueprints</span>
                <span className="text-slate-300">•</span>
                <span className="hover:text-indigo-600 transition-colors">Pfizer Metrics</span>
                <span className="text-slate-300">•</span>
                <span className="hover:text-indigo-600 transition-colors">Roche Compliance</span>
              </div>
            </motion.div>
          </div>

          {/* Graphical Card Interactive Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl">
              
              {/* Header/Window details */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-[10px] text-indigo-600 font-bold tracking-wider uppercase">
                  pipeline_status: active
                </span>
              </div>

              {/* Showcase items */}
              <div className="space-y-4">
                <div className="flex gap-4 items-start p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-slate-800">Zero API Code Leakage</h4>
                    <p className="font-sans text-xs text-slate-500 leading-normal mt-0.5">
                      Secure, serverless executive proxies keep internal tokens private. Visitors create without friction.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-slate-800">Operational Grounding</h4>
                    <p className="font-sans text-xs text-slate-500 leading-normal mt-0.5">
                      Translates complex processes into memorable terminologies (e.g. data taxidermy, slide archaeology).
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-slate-800">Interactive Intelligence</h4>
                    <p className="font-sans text-xs text-slate-500 leading-normal mt-0.5">
                      Scored outcomes rate attention capture, engagement profiles, and provide direct refinement vectors.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer Decor */}
              <div className="mt-6 p-3 rounded-lg bg-indigo-50/50 border border-indigo-100/50">
                <div className="flex items-center gap-2 text-indigo-600">
                  <Lightbulb className="h-4 w-4 animate-bounce" />
                  <span className="font-sans text-xs font-bold text-indigo-800">Strategy Focus</span>
                </div>
                <p className="font-sans text-[11px] text-slate-500 mt-1 leading-normal">
                  We don't ask users for OpenAI or Claude API keys. All client pipelines deploy on host trythoughtcraft.com securely.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
