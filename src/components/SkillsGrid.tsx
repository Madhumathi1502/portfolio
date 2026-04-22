"use client";

import { motion } from "framer-motion";
import { Server, Layout, Database, BrainCircuit, Box } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Server size={20} className="text-accent-blue" />,
    skills: [
      "Java",
      "JavaScript",
      "TypeScript",
      "SQL"
    ]
  },
  {
    title: "Core Fundamentals",
    icon: <BrainCircuit size={20} className="text-accent-violet" />,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
      "System Design (Basics)"
    ]
  },
  {
    title: "Full Stack Development",
    icon: <Layout size={20} className="text-accent-indigo" />,
    skills: [
      "React.js",
      "Next.js (App Router)",
      "Node.js",
      "Spring Boot",
      "REST APIs",
      "WebSockets (STOMP)",
      "Tailwind CSS"
    ]
  },
  {
    title: "Databases & Tools",
    icon: <Database size={20} className="text-white" />,
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Hive (Big Data)",
      "Git & GitHub",
      "REST API Testing",
      "SAP S/4HANA"
    ]
  }
];

export function SkillsGrid() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-text-primary mb-4"
          >
            Technical Skills <span className="text-accent-violet">.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-base-light rounded-xl p-6 border border-text-secondary/10 hover:border-accent-indigo/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-base-dark rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center text-sm font-medium text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/40 mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Currently Learning Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 w-full rounded-2xl bg-gradient-to-r from-base-light to-base-dark border border-accent-blue/20 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center">
              <Box className="text-accent-blue animate-pulse" size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-text-primary">Currently Learning</h4>
              <p className="text-sm text-text-secondary">Expanding my infrastructure knowledge.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Docker", "Kubernetes", "Redis"].map((item) => (
              <span key={item} className="px-5 py-2 bg-base-dark rounded-full border border-accent-blue/30 text-accent-blue text-sm font-semibold tracking-wide shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
