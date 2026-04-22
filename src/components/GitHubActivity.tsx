"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Target, Terminal } from "lucide-react";

/* ---------------- GITHUB SECTION ---------------- */


/* ---------------- DSA SECTION ---------------- */
export function GitHubActivity() {
  return (
    <section className="py-20 bg-base-dark relative border-t border-text-secondary/10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* LEFT CONTENT */}
        <div className="md:w-1/2">
          <h2 className="text-3xl font-extrabold text-text-primary mb-4 flex items-center gap-3">
            <Terminal size={28} className="text-text-secondary" />
            DSA & Problem Solving
          </h2>

          <p className="text-text-secondary leading-relaxed mb-6">
            I actively practice Data Structures and Algorithms to strengthen my problem-solving skills and optimize real-world systems.
          </p>

          <p className="text-text-secondary mb-6">
            Focus areas include recursion, dynamic programming, graphs, and system-level thinking.
          </p>

        </div>

        {/* RIGHT CARDS */}
        <div className="md:w-1/2 grid grid-cols-2 gap-4 w-full">
          {[
            
            { label: "DSA Topics", value: "10+", icon: <Brain size={20}/>, color: "text-accent-violet" },
            { label: "Consistency", value: "Daily", icon: <Target size={20}/>, color: "text-accent-indigo" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-base-light rounded-xl p-6 border border-text-secondary/10 flex flex-col justify-center"
            >
              <div className={`mb-3 ${stat.color}`}>{stat.icon}</div>
              <h4 className="text-3xl font-extrabold text-text-primary mb-1">{stat.value}</h4>
              <span className="text-xs text-text-secondary font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}