import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/HeroSection";
import { ProofOfWork } from "@/components/ProofOfWork";
import { PerformanceMindset } from "@/components/PerformanceMindset";
import { Projects } from "@/components/Projects";
import { SkillsGrid } from "@/components/SkillsGrid";
import { Experience } from "@/components/Experience";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-base-dark selection:bg-accent-violet/30 selection:text-white pb-0">
      <NavBar />
      <HeroSection />
      
      {/* 
        This structure leads the reviewer through a narrative:
        1. Immediate proof of scalable system knowledge (Zynkora)
        2. Core performance philosophy (Mindset)
        3. Other deep skills, tools, and projects
        4. Real-world execution impact (Experience/Activity)
        5. Contact capability
      */}
      <ProofOfWork />
      <PerformanceMindset />
      <SkillsGrid />
      <Projects />
      <Experience />
      <GitHubActivity />
      <Contact />
    </main>
  );
}
