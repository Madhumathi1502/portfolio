"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch, Download, TerminalSquare } from "lucide-react";
import Link from "next/link";

const typewriterText = "I apply strong problem-solving and system design skills to build efficient, scalable applications.";

export function HeroSection() {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setTypedText(typewriterText.substring(0, i + 1));
      i++;
      if (i >= typewriterText.length) {
        clearInterval(typingInterval);
      }
    }, 40);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-violet/20 blur-[120px] opacity-30" />
      <div className="absolute top-1/4 right-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-accent-blue/10 blur-[100px] opacity-30" />

      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center z-10">
        
        {/* Metrics Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-base-light/80 border border-text-secondary/10 shadow-xl backdrop-blur-md mb-8 hover:border-accent-blue/50 transition-colors cursor-default"
        >
          <TerminalSquare size={16} className="text-accent-blue" />
         <span>
            <span className="mx-3 w-1 h-1 rounded-full bg-text-secondary/30"></span> 
            Real-Time Systems 
            <span className="mx-3 w-1 h-1 rounded-full bg-text-secondary/30"></span> 
            Frontend Focused
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-text-primary">
            Madhumathi <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-violet">R</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold mb-8 text-text-secondary max-w-2xl mx-auto">
            Full Stack Developer | Building Scalable, Real-Time Systems
          </h2>
        </motion.div>

        {/* Typing Tagline */}
        <div className="h-20 md:h-12 flex items-center justify-center mb-10 w-full max-w-2xl px-4">
          <p className="text-lg md:text-xl text-text-secondary/80 font-mono">
            <span className="text-accent-violet">$&gt;</span> {typedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2.5 h-5 ml-2 bg-accent-blue align-middle"
            />
          </p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-6"
        >
         
          
          <a
            href="https://github.com/Madhumathi1502"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-base-light border border-base-light hover:border-text-secondary/50 text-text-primary px-8 py-3.5 rounded-full font-semibold transition-all transform hover:-translate-y-1"
          >
            <GitBranch size={18} /> GitHub Profile
          </a>
          
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-transparent text-text-primary border border-text-secondary/30 px-8 py-3.5 rounded-full font-semibold hover:border-accent-violet hover:text-accent-violet transition-all transform hover:-translate-y-1"
          >
            <Download size={18} /> Download Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
}
