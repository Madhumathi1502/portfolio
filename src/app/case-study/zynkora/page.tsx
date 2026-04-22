import { NavBar } from "@/components/NavBar";
import { ZynkoraArchitectureDiagram } from "@/components/ZynkoraArchitectureDiagram";
import { ArrowLeft, Server, Activity, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Contact } from "@/components/Contact";

export default function ZynkoraCaseStudy() {
  return (
    <main className="min-h-screen bg-base-dark pt-28 pb-0">
      <NavBar />
      
      <div className="container mx-auto px-6 md:px-12 max-w-4xl mb-24">
        <Link href="/#work" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>

        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-4 shrink-0">
          Zynkora: Scaling Real-Time Collaboration
        </h1>
        <div className="flex flex-wrap gap-3 mb-10">
          <span className="px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-xs font-bold uppercase tracking-wider border border-accent-blue/20">Next.js</span>
          <span className="px-3 py-1 bg-accent-violet/10 text-accent-violet rounded-full text-xs font-bold uppercase tracking-wider border border-accent-violet/20">Spring Boot</span>
          <span className="px-3 py-1 bg-accent-indigo/10 text-accent-indigo rounded-full text-xs font-bold uppercase tracking-wider border border-accent-indigo/20">WebSocket</span>
        </div>

        {/* Context */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-text-secondary/10 pb-2">The Challenge</h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            Modern SaaS collaboration tools require instantaneous updates. Transitioning a standard CRUD application into a real-time, project-scoped collaborative platform introduces massive complexities around state synchronization, user presence, and connection scaling. The core goal was to build a system where multiple clients could interact on Kanban workflows simultaneously without data collisions or high latency.
          </p>
        </section>

        {/* Architecture Highlight */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-text-primary mb-6 border-b border-text-secondary/10 pb-2">System Architecture</h2>
          <div className="mb-8">
            <ZynkoraArchitectureDiagram />
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-base-light/50 p-6 rounded-xl border border-text-secondary/10">
              <h3 className="text-text-primary font-bold mb-2 flex items-center gap-2"><Server size={18} className="text-accent-violet"/> Stateless API + Stateful WebSockets</h3>
              <p className="text-sm text-text-secondary">Separating standard RESTful resource fetching from real-time mutation streams permitted horizontal scaling of the API layer independently of the WebSocket brokers.</p>
            </div>
            <div className="bg-base-light/50 p-6 rounded-xl border border-text-secondary/10">
              <h3 className="text-text-primary font-bold mb-2 flex items-center gap-2"><Activity size={18} className="text-accent-blue"/> Optimistic UI Updates</h3>
              <p className="text-sm text-text-secondary">Clients anticipate success for mutations, updating the UI instantly and reconciling state with the server via WebSocket fallbacks upon acknowledgment.</p>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-text-primary mb-4 border-b border-text-secondary/10 pb-2">Impact & Takeaways</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <ShieldCheck className="text-accent-indigo mt-1 shrink-0" size={24} />
              <div>
                <strong className="text-text-primary block text-lg mb-1">Consistency Under Load</strong>
                <span className="text-text-secondary text-base">Leveraged appropriate locking and transaction isolation levels in the database to prevent race conditions during concurrent sprint updates.</span>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <ShieldCheck className="text-accent-indigo mt-1 shrink-0" size={24} />
              <div>
                <strong className="text-text-primary block text-lg mb-1">Network Resilience</strong>
                <span className="text-text-secondary text-base">Implemented robust reconnection logic using SockJS, ensuring immediate state recovery when clients reconnect.</span>
              </div>
            </li>
          </ul>
        </section>

        <section className="flex justify-center mt-12 pt-12 border-t border-text-secondary/10">
          <a
             href="https://github.com/Madhumathi1502/zynkora"
             target="_blank"
             rel="noopener noreferrer"
             className="flex items-center gap-3 bg-base-light border border-text-secondary/30 text-text-primary px-8 py-4 rounded-full font-bold text-lg hover:border-accent-blue hover:text-accent-blue transition-all"
           >
             Review Source Code <ArrowRight size={20} />
           </a>
        </section>
      </div>

      <Contact />
    </main>
  );
}
