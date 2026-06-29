/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, ShieldAlert } from "lucide-react";
import { InnovationLogo } from "./Navbar";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-100 border-t border-slate-200/80 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          
          {/* Brand Signature */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-slate-200 shadow-sm">
              <InnovationLogo />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-sm font-bold text-slate-950 tracking-tight">
                Thought<span className="text-indigo-600">Craft</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase font-bold">
                trythoughtcraft.com
              </span>
            </div>
          </div>

          {/* Copyrights and locations */}
          <div className="font-sans text-xs text-slate-500 text-center md:text-right font-semibold">
            © {currentYear} ThoughtCraft. All rights reserved. Registered content consultancy.
          </div>

        </div>

        {/* Advisory / Compliance Disclaimer - Very professional for enterprise healthcare consulting */}
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-5 flex flex-col sm:flex-row items-start gap-3.5 max-w-4xl mx-auto shadow-sm">
          <ShieldAlert className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-sans text-xs font-bold text-slate-800 block">
              Regulatory Advisory Statement & Sandbox Security
            </span>
            <span className="font-sans text-[11px] text-slate-500 leading-relaxed block font-medium">
              LinkedIn post suggestions are generated using the enterprise-safe parameters of the Google Gemini 3.5 Flash model proxy. All content generated remains strictly confidential and operates on fully encapsulated server-side logic in our trythoughtcraft.com framework. ThoughtCraft provides strategic guidance and custom prompts aligned with standard compliance indices. Always verify regulatory alignment before publishing.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
