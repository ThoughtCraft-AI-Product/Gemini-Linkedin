/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Terminal } from "lucide-react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export function InnovationLogo() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-pulse">
      {/* Outer orbits representing quantum loops and intelligence */}
      <circle cx="20" cy="20" r="16" stroke="url(#orbitGradient)" strokeWidth="1.2" strokeDasharray="3 3" className="origin-center animate-[spin_25s_linear_infinite]" />
      <circle cx="20" cy="20" r="11" stroke="url(#innerOrbitGradient)" strokeWidth="1.5" strokeDasharray="5 2" className="origin-center animate-[spin_12s_linear_infinite_reverse]" />

      {/* Tech Grid Connections */}
      <line x1="20" y1="4" x2="20" y2="15" stroke="#6366f1" strokeWidth="1.5" />
      <line x1="20" y1="25" x2="20" y2="36" stroke="#6366f1" strokeWidth="1.5" />
      <line x1="4" y1="20" x2="15" y2="20" stroke="#4f46e5" strokeWidth="1.5" />
      <line x1="25" y1="20" x2="36" y2="20" stroke="#4f46e5" strokeWidth="1.5" />
      
      {/* Diagonal Brain Nodes */}
      <line x1="9" y1="9" x2="16" y2="16" stroke="#a78bfa" strokeWidth="1" strokeDasharray="1 1" />
      <line x1="31" y1="31" x2="24" y2="24" stroke="#a78bfa" strokeWidth="1" strokeDasharray="1 1" />

      {/* AI Node Clusters */}
      <circle cx="20" cy="4" r="2" fill="#4f46e5" />
      <circle cx="20" cy="36" r="2" fill="#4f46e5" />
      <circle cx="4" cy="20" r="2" fill="#6366f1" />
      <circle cx="36" cy="20" r="2" fill="#6366f1" />
      
      {/* Neural Core */}
      <path d="M15 20C15 17.24 17.24 15 20 15C22.76 15 25 17.24 25 20C25 22.76 22.76 25 20 25C17.24 25 15 22.76 15 20Z" fill="url(#coreGradient)" />
      
      {/* Central Star of Innovation */}
      <path d="M20 14 L21.5 18.5 L26 20 L21.5 21.5 L20 26 L18.5 21.5 L14 20 L18.5 18.5 Z" fill="#ffffff" />
      <circle cx="20" cy="20" r="1" fill="#ec4899" />

      <defs>
        <linearGradient id="orbitGradient" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="innerOrbitGradient" x1="9" y1="9" x2="31" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="coreGradient" x1="15" y1="15" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const navItems = [
    { id: "studio", label: "LinkedIn Post Studio", badge: "Live Engine" },
    { id: "prompt-suite", label: "Prompt Developer Suite" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div
          onClick={() => onNavClick("studio")}
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-90 animate-fade-in"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-150 shadow-sm shadow-indigo-500/5">
            <InnovationLogo />
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-lg font-bold tracking-tight text-slate-900">
              Thought<span className="text-indigo-600">Craft</span>
            </span>
            <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase font-semibold">
              trythoughtcraft.com
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`relative px-3.5 py-2 font-sans text-xs sm:text-sm font-semibold transition-colors duration-200 rounded-lg flex items-center gap-1.5 ${
                  isActive
                    ? "text-indigo-600 font-bold"
                    : "text-slate-550 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-lg bg-indigo-50/60"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.label}
                  {item.badge && (
                    <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[9px] font-bold text-indigo-600 border border-indigo-100">
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavClick("studio")}
            className="group relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 font-sans text-xs font-bold text-white shadow-sm shadow-indigo-500/10 transition-all"
          >
            <Sparkles className="h-3.5 w-3.5 text-white group-hover:scale-110 transition-transform" />
            Launch Studio
          </button>
        </div>
      </div>
    </motion.header>
  );
}
