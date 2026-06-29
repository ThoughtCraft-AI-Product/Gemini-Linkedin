/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LinkedInStudio from "./components/LinkedInStudio";
import PromptSuite from "./components/PromptSuite";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("studio");

  // Track scrolling to update active Navbar indicator in real time
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      const studio = document.getElementById("studio");
      const promptSuite = document.getElementById("prompt-suite");

      if (promptSuite && scrollPosition >= promptSuite.offsetTop) {
        setActiveSection("prompt-suite");
      } else {
        setActiveSection("studio");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const topOffset = element.offsetTop - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-800 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Dynamic Header Navbar */}
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      <main className="flex-grow">
        
        {/* LinkedIn Post Generation Hub & Scoring */}
        <LinkedInStudio />

        {/* Prompt Developer Suite & Telemetry Tracker Guide */}
        <PromptSuite />

      </main>

      {/* Advisory compliance & copyright footer */}
      <Footer />

    </div>
  );
}

