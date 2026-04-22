"use client";

import { motion } from "framer-motion";
import { Server, Database, Activity, Network } from "lucide-react";

export function ZynkoraArchitectureDiagram() {
  return (
    <div className="relative w-full max-w-3xl mx-auto h-[400px] bg-base-dark rounded-xl border border-base-light flex items-center justify-center p-8 overflow-hidden">
      {/* Background Dots */}
      <div className="absolute inset-0 pattern-dots pattern-base-light pattern-size-4 pattern-opacity-20 z-0" />

      {/* Connection Lines (SVGs) */}
      <svg className="absolute inset-0 w-full h-full z-10" pointerEvents="none">
        
        {/* Client to API */}
        <motion.path
          d="M 150 200 C 250 200, 250 150, 350 150"
          fill="transparent"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        {/* API to Database */}
        <motion.path
          d="M 450 150 C 550 150, 550 200, 650 200"
          fill="transparent"
          stroke="#8B5CF6"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
        />

        {/* Client to WebSocket */}
        <motion.path
          d="M 150 200 C 250 200, 250 250, 350 250"
          fill="transparent"
          stroke="#6366F1"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        
        {/* WebSocket to Database */}
        <motion.path
          d="M 450 250 C 550 250, 550 200, 650 200"
          fill="transparent"
          stroke="#6366F1"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
        />

        {/* Flow particles Client -> API */}
        <motion.circle
          r="4"
          fill="#22D3EE"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: "path('M 150 200 C 250 200, 250 150, 350 150')" }}
        />
        
        {/* Flow particles API -> DB */}
        <motion.circle
          r="4"
          fill="#8B5CF6"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
          style={{ offsetPath: "path('M 450 150 C 550 150, 550 200, 650 200')" }}
        />

        {/* Flow particles Client -> WS */}
        <motion.circle
          r="4"
          fill="#6366F1"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: "path('M 150 200 C 250 200, 250 250, 350 250')" }}
        />
      </svg>

      {/* Nodes */}
      <div className="w-full flex items-center justify-between z-20 relative">
        
        {/* Client Node */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-base-light rounded-xl border border-accent-blue shadow-[0_0_15px_rgba(34,211,238,0.2)] flex items-center justify-center">
            <Activity className="text-accent-blue" size={32} />
          </div>
          <span className="mt-3 text-sm font-semibold text-text-primary">React Client</span>
        </div>

        {/* Middle Layer */}
        <div className="flex flex-col gap-8">
          {/* REST API */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-16 bg-base-light rounded-lg border border-accent-violet shadow-[0_0_15px_rgba(139,92,246,0.2)] flex items-center justify-center">
              <Server className="text-accent-violet" size={24} />
            </div>
            <span className="mt-2 text-xs font-semibold text-text-secondary">REST API (Spring)</span>
          </div>

          {/* WebSocket */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-16 bg-base-light rounded-lg border border-accent-indigo shadow-[0_0_15px_rgba(99,102,241,0.2)] flex items-center justify-center animate-pulse">
              <Network className="text-accent-indigo" size={24} />
            </div>
            <span className="mt-2 text-xs font-semibold text-text-secondary">WebSocket</span>
          </div>
        </div>

        {/* Database Node */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-base-light rounded-xl border border-text-secondary shadow-[0_0_15px_rgba(156,163,175,0.2)] flex items-center justify-center">
            <Database className="text-text-primary" size={32} />
          </div>
          <span className="mt-3 text-sm font-semibold text-text-primary">Database</span>
        </div>

      </div>
    </div>
  );
}
