"use client";

import { motion } from "framer-motion";
import { Database, LineChart, Server } from "lucide-react";

export function Projects() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-text-primary mb-4"
          >
            Engineering Projects <span className="text-accent-blue">.</span>
          </motion.h2>
          <p className="text-lg text-text-secondary max-w-2xl">
            Beyond Real-Time Systems, I enjoy architecting data pipelines and analyzing complex datasets to derive actionable insights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Project 1: Job Trend Analysis */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-base-light rounded-2xl p-8 border border-text-secondary/10 hover:border-accent-violet/50 transition-all group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-accent-violet/10 rounded-xl flex items-center justify-center text-accent-violet group-hover:scale-110 transition-transform">
                <LineChart size={24} />
              </div>
              <span className="text-xs font-bold text-text-secondary bg-base-dark px-3 py-1 rounded-full border border-text-secondary/20">Data Engineering</span>
            </div>
            
            <h3 className="text-2xl font-bold text-text-primary mb-3">Job Trend Analysis Pipeline</h3>
            <p className="text-text-secondary mb-6 leading-relaxed">
              Designed and implemented an end-to-end data pipeline to analyze massive datasets of tech job postings, identifying emerging skill requirements and market trends.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="bg-base-dark p-4 rounded-lg border border-text-secondary/5">
                <h4 className="text-sm font-bold text-text-primary mb-1 flex items-center gap-2">
                  <Database size={16} className="text-accent-blue" /> Big Data Storage (Hive)
                </h4>
                <p className="text-xs text-text-secondary text-justify">
                  Wrote optimized HiveQL queries to process unstructured data, dramatically reducing the ETL time.
                </p>
              </div>
              <div className="bg-base-dark p-4 rounded-lg border border-text-secondary/5">
                <h4 className="text-sm font-bold text-text-primary mb-1 flex items-center gap-2">
                  <Server size={16} className="text-accent-violet" /> Insight Generation (Tableau)
                </h4>
                <p className="text-xs text-text-secondary">
                  Connected processed Hive clusters to Tableau for dynamic dashboarding, presenting actionable metrics to stakeholders.
                </p>
              </div>
            </div>

          </motion.div>

          {/* If there's another project or filler for balance */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-base-dark/50 rounded-2xl p-8 border border-text-secondary/10 flex flex-col items-center justify-center text-center outline-dashed outline-2 outline-text-secondary/10 outline-offset-[-10px]"
          >
             <div className="w-16 h-16 bg-base-light rounded-full flex items-center justify-center mb-4 opacity-50">
               <span className="text-text-secondary font-mono tracking-widest text-xs">WIP</span>
             </div>
             <h3 className="text-xl font-bold text-text-primary mb-2 opacity-80">Next System Interface</h3>
             <p className="text-sm text-text-secondary max-w-xs">Building something tightly optimized. Currently experimenting with Rust and WebAssembly.</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
