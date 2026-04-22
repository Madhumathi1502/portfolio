"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Work", href: "#work" },
  { name: "Architecture", href: "#architecture" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
];

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-base-dark/80 backdrop-blur-md border-base-light py-4 shadow-lg shadow-black/20"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="group relative z-50">
          <span className="text-xl font-bold tracking-tighter text-text-primary">
            MR<span className="text-accent-cyan">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-text-secondary hover:text-accent-blue transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-base-light border border-base-light hover:border-accent-violet hover:bg-accent-violet/10 text-text-primary text-sm font-medium transition-all"
          >
            <Download size={16} />
            Resume
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden relative z-50 text-text-secondary hover:text-text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-base-dark/95 backdrop-blur-xl border-b border-base-light shadow-2xl py-6 flex flex-col items-center gap-6 md:hidden z-40"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg text-text-primary hover:text-accent-cyan transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent-violet/10 text-accent-violet border border-accent-violet hover:bg-accent-violet hover:text-white transition-all w-max"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
}
