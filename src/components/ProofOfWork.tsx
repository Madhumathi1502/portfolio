"use client";

import { motion } from "framer-motion";
import { ExternalLink, Layers, Zap, Shield, GitBranch } from "lucide-react";
import Link from "next/link";
import { ZynkoraArchitectureDiagram } from "./ZynkoraArchitectureDiagram";

export function ProofOfWork() {
  return (
    <section id="work" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-text-primary mb-4"
          >
            projects<span className="text-accent-blue">.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary"
          >
            I build scalable architectures that handle complexity behind a seamless user experience. 
            Here&apos;s a deep dive into my core production-grade system.
          </motion.p>
        </div>

        {/* Featured Project: Zynkora */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-base-light rounded-2xl border border-text-secondary/20 overflow-hidden shadow-2xl group"
        >
          {/* Top Gradient Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-accent-blue via-accent-indigo to-accent-violet" />

          <div className="p-8 md:p-12 lg:grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Project Details */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-violet/10 text-accent-violet text-sm font-semibold mb-6">
                <GitBranch size={16} />
                Featured Project
              </div>
              
              <h3 className="text-3xl font-bold text-text-primary mb-4">Zynkora</h3>
              <p className="text-xl font-medium text-accent-blue mb-6">
                Real-Time Collaboration Platform
              </p>
              
              <p className="text-text-secondary mb-8 leading-relaxed">
                A robust project-scoped SaaS platform ensuring seamless team collaboration. 
                Engineered with a focus on real-time synchronization, stateful WebSocket handling, 
                and dynamic workspace provisioning.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <h4 className="text-sm text-text-primary font-bold mb-2 uppercase tracking-wider flex items-center gap-2">
                    <Zap size={16} className="text-accent-blue" /> Features
                  </h4>
                  <ul className="text-sm text-text-secondary space-y-2">
                    <li>• Real-time sync across clients</li>
                    <li>• Kanban workflows & state</li>
                    <li>• Built-in chat system</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm text-text-primary font-bold mb-2 uppercase tracking-wider flex items-center gap-2">
                    <Shield size={16} className="text-accent-violet" /> Engineering
                  </h4>
                  <ul className="text-sm text-text-secondary space-y-2">
                    <li>• Stateful WebSocket routing</li>
                    <li>• Backend scaling & low-latency</li>
                    <li>• API resource optimization</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href="/case-study/zynkora"
                  className="flex items-center gap-2 bg-text-primary text-base-dark px-6 py-3 rounded-full font-bold hover:bg-white transition-all transform hover:-translate-y-1"
                >
                  Read Case Study <Layers size={18} />
                </Link>
                <a
                  href="https://github.com/Madhumathi1502/Zyncora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-accent-blue font-semibold transition-colors"
                >
                  Source Code <ExternalLink size={18} />
                </a>
              </div>
            </div>

            {/* Right: Architecture Diagram visual hook */}
            <div className="hidden lg:block">
              <ZynkoraArchitectureDiagram />
            </div>

          </div>
        </motion.div>

        {/* Mobile Diagram hook */}
        <div className="mt-8 lg:hidden">
          <h4 className="text-lg font-bold text-text-primary mb-4">Architecture Flow</h4>
          <ZynkoraArchitectureDiagram />
        </div>

      </div>
    </section>
  );
}
