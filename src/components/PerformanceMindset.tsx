"use client";

import { motion } from "framer-motion";
import { Activity, Minimize2, Cpu } from "lucide-react";

const principles = [
  {
    icon: <Activity size={32} className="text-accent-blue" />,
    title: "Latency Optimization",
    description: "Designing database indices and caching layers to minimize query response times under high load. I prioritize rendering critical paths in milliseconds."
  },
  {
    icon: <Minimize2 size={32} className="text-accent-violet" />,
    title: "Scalable Architecture",
    description: "Decoupling services logically. Transitioning user-based architectures into multi-tenant, project-scoped models without disrupting the monolithic core initially."
  },
  {
    icon: <Cpu size={32} className="text-accent-indigo" />,
    title: "Resource Efficiency",
    description: "Implementing stateful WebSocket connections appropriately, falling back gracefully, and managing memory efficiently in long-running Node/Spring processes."
  }
];

export function PerformanceMindset() {
  return (
    <section className="py-24 bg-base-light/30 border-y border-text-secondary/10 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-6">
            Performance Mindset
          </h2>
          <p className="text-lg text-text-secondary">
            Good code works; great code scales. My engineering ethos revolves around system-wide optimizations, ensuring UI responsiveness matches backend power.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="bg-base-dark p-8 rounded-2xl border border-text-secondary/10 hover:border-accent-blue/50 transition-colors group"
            >
              <div className="mb-6 p-4 bg-base-light rounded-xl inline-block group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">{p.title}</h3>
              <p className="text-text-secondary leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
