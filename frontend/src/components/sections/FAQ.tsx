"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Open first by default

  const faqs = [
    {
      question: "Do children need prior coding experience?",
      answer: "No. The workshop is designed specifically for absolute beginners. We introduce foundational concepts using highly visual, interactive tools before moving to written codes.",
    },
    {
      question: "Will recordings of the classes be available?",
      answer: "Yes, definitely. All live sessions are recorded and uploaded to the parent portal dashboard within 2 hours of class completion. Students can review them any time.",
    },
    {
      question: "What device and software are required?",
      answer: "A standard laptop or desktop computer (Windows, macOS, or ChromeOS) with a functioning webcam and a stable internet connection. No special hardware is required; all coding environments are web-based.",
    },
    {
      question: "Will certificates be provided after completion?",
      answer: "Yes. Every participant receives an official, high-resolution 'AI & Robotics Summer Program Certificate' signed by Kidrove instructors, which can be showcased in student portfolios.",
    },
    {
      question: "How are the classes conducted?",
      answer: "Classes are held live via video conferencing rooms (Zoom/Meet). Each session features a brief concept explanation, followed by live interactive hands-on coding and lab exercises.",
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-bg-main">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 bg-accent-cyan mx-auto rounded-full"
          />
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen ? "bg-bg-card border-white/10 shadow-lg" : "bg-bg-card/40 border-white/5 hover:border-white/10"
                }`}
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left select-none focus:outline-none"
                >
                  <span className="font-bold text-white tracking-wide text-sm sm:text-base pr-4">
                    {faq.question}
                  </span>
                  <div className="p-1.5 rounded-lg bg-white/5 text-slate-400">
                    {isOpen ? <Minus className="h-4.5 w-4.5" /> : <Plus className="h-4.5 w-4.5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
