"use client";

import { Mail, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <footer className="bg-base-dark border-t border-text-secondary/10 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-blue/10 text-accent-blue text-sm font-semibold mb-8 border border-accent-blue/20">
          <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
          Open to Opportunities
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-6 text-center tracking-tight">
          Let&apos;s Build Systems That Scale.
        </h2>

        <p className="text-text-secondary text-lg text-center max-w-xl mb-12">
          Whether you&apos;re looking for a backend-heavy full-stack developer or an engineer who understands distributed architecture, my inbox is open.
        </p>

        <a
          href="mailto:madhujeya152@gmail.com"
          className="flex items-center gap-3 bg-text-primary text-base-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:-translate-y-1 mb-16 shadow-[0_0_20px_rgba(229,231,235,0.2)]"
        >
          <Mail size={20} /> Get In Touch
        </a>

        <div className="w-full h-px bg-text-secondary/10 mb-8" />

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-text-secondary text-sm font-medium">
            &copy; {new Date().getFullYear()} Madhumathi R. 
          </span>
          <div className="flex gap-6">
            <a href="https://github.com/Madhumathi1502" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1 group">
              GitHub <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="https://linkedin.com/in/madhumathi-r1502" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue transition-colors flex items-center gap-1 group">
              LinkedIn <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
