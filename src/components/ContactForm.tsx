/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, UserCheck, Calendar, Briefcase, Mail, Landmark, Sparkles } from "lucide-react";
import { Lead } from "../types";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("Executive Writing");
  const [message, setMessage] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);

  // Fetch active leads on load for demonstration pipeline
  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads || []);
      }
    } catch (err) {
      console.warn("Could not fetch simulated Lead database:", err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, interest, message }),
      });

      if (res.ok) {
        setSubmitted(true);
        // Clear fields
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
        // Reload pipeline in real time
        await fetchLeads();
        // Clear success state after 4 seconds
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch (err) {
      console.error("Lead capture failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white border-b border-slate-200/80 scroll-mt-12" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            <Calendar className="h-3.5 w-3.5" /> Consultation Booking
          </div>
          <h2 className="font-sans text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Initiate Authority Strategy
          </h2>
          <p className="font-sans text-slate-500 text-sm md:text-base leading-relaxed font-medium">
            Let's draft compliance protocols or build custom secure post generators designed for your specific brand criteria. Complete the outline to test the pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Side */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <h3 className="font-sans text-xl font-bold text-slate-900 mb-6">
                Strategic Consulting Request
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Submit Success Toast inside box */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex gap-3 text-emerald-800 overflow-hidden"
                    >
                      <UserCheck className="h-5 w-5 flex-shrink-0 mt-0.5 text-emerald-600" />
                      <div className="space-y-0.5">
                        <span className="font-sans text-xs font-bold leading-none">Strategic Request Logged!</span>
                        <p className="font-sans text-[11px] text-emerald-600 leading-tight font-medium">Your inquiry has synchronized directly with the demonstrator pipeline database in real time.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="client-name" className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Himanshi Kalra"
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors shadow-sm"
                      />
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="client-email" className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="himanshi@trythoughtcraft.com"
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors shadow-sm"
                      />
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="client-company" className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Company
                    </label>
                    <div className="relative">
                      <input
                        id="client-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="ThoughtCraft Advisor"
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors shadow-sm"
                      />
                      <Landmark className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="client-interest" className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Primary Interest
                    </label>
                    <select
                      id="client-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 outline-none focus:border-indigo-500 transition-colors shadow-sm font-semibold"
                    >
                      <option value="Executive Writing">Executive Authority Ghostwriting</option>
                      <option value="Embedded Studio">Bespoke Enterprise Studio Integration</option>
                      <option value="Compliance Setup">Compliance & Regulatory Prompts</option>
                      <option value="Full Audit">Complete Narrative Strategy Audit</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="client-message" className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Outline Your Goals / Requirements
                  </label>
                  <textarea
                    id="client-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="We want to adapt our pharma commercial ops guidelines safely, build authority, and launch customized LinkedIn engines for our executive team..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Transmitting..." : "Submit Consultation Review"}
                </button>

              </form>
            </div>
          </div>

          {/* Demonstrative Pipeline side */}
          <div className="lg:col-span-6 flex flex-col h-full hover:border-slate-300 transition-colors duration-300" id="pipeline">
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-8 flex flex-col shadow-sm">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
                <div className="space-y-0.5">
                  <h3 className="font-sans text-sm font-bold text-slate-800">
                    Live Lead Capture Pipeline
                  </h3>
                  <p className="font-sans text-[11px] text-slate-500 max-w-[280px] font-medium">
                    Real-time in-memory Express JSON log for demonstrating full-stack capture variables.
                  </p>
                </div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[10px] tracking-wide font-bold text-indigo-600 border border-indigo-100">
                  {leads.length} Active Leads
                </span>
              </div>

              {/* Real-time pipe items */}
              <div className="flex-1 overflow-y-auto max-h-[380px] space-y-4 pr-1.5 scrollbar-thin">
                <AnimatePresence initial={false}>
                  {leads.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3.5 text-slate-400 border border-dashed border-slate-200 rounded-xl">
                      <Landmark className="h-8 w-8 text-slate-300 animate-pulse" />
                      <div className="space-y-0.5">
                        <span className="font-sans text-xs font-semibold text-slate-500">Pipeline Empty</span>
                        <p className="font-sans text-[10px] max-w-[190px] leading-relaxed select-none">Submit your strategic request to watch it save to our server log dynamically.</p>
                      </div>
                    </div>
                  ) : (
                    leads.map((lead, index) => (
                      <motion.div
                        key={lead.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5 shadow-sm"
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <span className="font-sans text-xs font-bold text-slate-800 block">
                              {lead.name}
                            </span>
                            <span className="font-sans text-[10px] text-slate-500 flex items-center gap-1.5 font-medium">
                              <Landmark className="h-3 w-3 text-indigo-500 flex-shrink-0" /> {lead.company}
                            </span>
                          </div>

                          <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-[9px] font-bold text-indigo-600 border border-indigo-100">
                            {lead.interest}
                          </span>
                        </div>

                        <p className="font-sans text-xs text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-100 leading-normal italic font-medium">
                          "{lead.message}"
                        </p>

                        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 select-none font-bold">
                          <span>LOG_ID: {lead.id}</span>
                          <span>{new Date(lead.date).toLocaleTimeString()}</span>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
