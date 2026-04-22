"use client";

import { motion } from "framer-motion";
import { Briefcase, ChevronRight, Gauge, Layers, Cpu } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-text-primary mb-4"
          >
            Experience <span className="text-accent-indigo">.</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl border-l-2 border-text-secondary/20 ml-4 md:ml-6 relative pl-8 pb-12">
          {/* Timeline Dot */}
          <div className="absolute w-6 h-6 bg-base-dark border-4 border-accent-indigo rounded-full -left-[14px] top-0" />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-text-primary flex items-center gap-2">
                <Briefcase size={20} className="text-accent-indigo" /> 
                Frontend Intern
              </h3>
              <span className="text-text-secondary font-mono text-sm mt-1 md:mt-0">Livewire | Trichy, India</span>
            </div>
            
            <p className="text-text-secondary mb-6 leading-relaxed">
              Focused intensely on transforming static mockups into highly responsive, performant user interfaces while establishing a scalable UI component library.
            </p>

            <div className="space-y-4">
              
              <div className="bg-base-light/50 rounded-lg p-5 border border-text-secondary/10 flex items-start gap-4">
                <Gauge className="text-accent-blue shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="text-base font-bold text-text-primary mb-1">Performance Optimization</h4>
                  <p className="text-sm text-text-secondary">
                    Improved UI responsiveness and reduced layout shifts, directly impacting the perceived load times on lower-end devices.
                  </p>
                </div>
              </div>

              <div className="bg-base-light/50 rounded-lg p-5 border border-text-secondary/10 flex items-start gap-4">
                <Layers className="text-accent-violet shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="text-base font-bold text-text-primary mb-1">Reusable Component Systems</h4>
                  <p className="text-sm text-text-secondary">
                    Architected modular, purely functional React components, accelerating development velocity across multiple internal tools.
                  </p>
                </div>
              </div>
              
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
