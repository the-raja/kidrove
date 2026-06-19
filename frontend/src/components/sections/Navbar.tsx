"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Details", href: "#details" },
    { name: "Curriculum", href: "#curriculum" },
    { name: "Outcomes", href: "#outcomes" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg-main/70 backdrop-blur-2xl py-3 border-b border-white/[0.05] shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="relative p-2 bg-white/[0.02] rounded-xl border border-white/[0.06] group-hover:border-accent-orange/30 transition-all duration-300">
              <Cpu className="h-5 w-5 text-accent-orange group-hover:text-accent-blue transition-colors duration-300" />
            </div>
            <span className="font-extrabold text-sm tracking-[0.25em] text-white">
              KIDROVE
            </span>
          </a>

          {/* Central Tabs */}
          <div className="hidden md:flex items-center space-x-1 p-1 bg-white/[0.02] border border-white/[0.05] rounded-full">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-white transition-all duration-300 rounded-full hover:bg-white/[0.03]"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#register"
              className="relative px-6 py-2.5 rounded-full text-xs font-bold text-white bg-bg-card border border-white/[0.08] hover:border-accent-orange/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,85,0,0.2)] hover:-translate-y-0.5"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile Menu trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-muted hover:text-white rounded-xl bg-white/[0.02] border border-white/[0.05]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-main/98 border-b border-white/[0.05] backdrop-blur-3xl"
          >
            <div className="px-6 pt-3 pb-8 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-slate-300 hover:text-white font-semibold py-2.5 border-b border-white/[0.03]"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#register"
                  onClick={() => setIsOpen(false)}
                  className="block text-center w-full px-5 py-3 rounded-full text-sm font-bold bg-white text-bg-main hover:bg-slate-200 transition-all duration-300"
                >
                  Enroll Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
