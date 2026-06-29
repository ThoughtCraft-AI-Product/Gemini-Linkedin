/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Shield, Sparkles, Database, FileKey, Trophy, Users } from "lucide-react";

export default function AboutServices() {
  const services = [
    {
      id: "pipeline",
      title: "Executive Ghostwriting",
      description: "Custom-crafted editorial insights and LinkedIn authority content for senior executives and pharmaceutical commercial/medical leaders.",
      icon: Trophy,
      bullets: [
        "High-density subject matter authority",
        "Coined-phrase implementation to generate screenshots & virality",
        "Deep industry-specific context constraints"
      ]
    },
    {
      id: "automation",
      title: "Bespoke Content Engines",
      description: "We build custom-branded AI portals like our embedded LinkedIn Studio. Let your internal teams generate high-impact copies without risking API keys.",
      icon: Database,
      bullets: [
        "No browser-level key leakage (server proxying)",
        "Hardened domain guidelines and validation schemas",
        "Integration with internal database lead logs"
      ]
    },
    {
      id: "regulatory",
      title: "Regulatory & Compliance Guardrails",
      description: "We configure specialized system prompts aligned to rigid sector laws (such as PhRMA, HIPAA, FDA guidelines), preventing compliance issues.",
      icon: Shield,
      bullets: [
        "Auto-detection of high-risk terms",
        "Enforcement of required disclaimer placements",
        "Constructive redirects for off-limit topics"
      ]
    },
    {
      id: "strategy",
      title: "Narrative Strategy Consulting",
      description: "Work directly with ThoughtCraft specialists to design your corporate positioning, campaign strategy, or quarterly communication structures.",
      icon: Users,
      bullets: [
        "Comprehensive brand audits & benchmark blueprints",
        "Competitor alignment maps",
        "Narrative-market fit workshops"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white border-y border-slate-200/80 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            <Sparkles className="h-3.5 w-3.5" /> Services Portfolio
          </div>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Narrative Crafting Grounded in <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
              Deep Domain Grounding
            </span>
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-600 leading-relaxed">
            We don't build generic AI wrappers or copy-paste basic system templates. We construct secure, context-aware full-stack automation pipelines designed to build immediate market confidence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl border border-slate-200/80 bg-slate-50/40 p-8 hover:bg-white hover:border-slate-300 transition-all duration-300 hover:shadow-lg"
              >
                {/* Visual Accent Hover Lines */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-indigo-500 to-violet-500 group-hover:w-full transition-all duration-300 rounded-t-2xl" />

                <div className="flex gap-4 items-start">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 text-indigo-600 group-hover:bg-indigo-50 transition-colors shadow-sm">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h3 className="font-sans text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    {/* Bullet checklist */}
                    <ul className="space-y-2 pt-2 border-t border-slate-200">
                      {service.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-center gap-2.5 font-sans text-xs text-slate-600 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner call out */}
        <div className="mt-16 p-8 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-sans text-base font-bold text-slate-800">
              Need a Custom Automation Framework for Your Organization?
            </h4>
            <p className="font-sans text-xs text-slate-500 font-medium">
              Our secure server setups eliminate token leakage and authorize custom compliance rules out-of-the-box.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer shadow-sm shadow-indigo-500/10"
          >
            <FileKey className="h-4 w-4" /> Schedule Integration Review
          </a>
        </div>

      </div>
    </section>
  );
}
