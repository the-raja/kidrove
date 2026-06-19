"use client";

import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function RobotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "bot" | "user"; text: string }>>([
    {
      sender: "bot",
      text: "Hi Future Innovator! Need help choosing this workshop? Click any option below to ask!",
    },
  ]);

  const quickActions = [
    { label: "Workshop Fee", response: "The fee is ₹2,999. This covers all online sessions, project software access, downloadable code guides, and your completion certificate!" },
    { label: "Duration", response: "The workshop runs for 4 Weeks. It features two live interactive sessions per week (totaling 16 hours of structured instruction and project labs)." },
    { label: "Age Group", response: "This workshop is optimized for children aged 8–14 Years. No prior programming or hardware knowledge is required!" },
    { label: "Start Date", response: "We start on 15 July 2026. Registrations are first-come, first-served as seats are limited to 50 students per batch." },
    { label: "Registration Help", response: "Simply scroll down to the bottom of the page, fill in the Name, Email, and Phone number steps, and submit. We'll contact you within 24 hours!" },
  ];

  const handleActionClick = (action: { label: string; response: string }) => {
    setMessages((prev) => [...prev, { sender: "user", text: action.label }]);

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: action.response }]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            transition={{ duration: 0.25, type: "spring", stiffness: 120 }}
            className="w-[320px] sm:w-[350px] h-[450px] bg-bg-card border border-white/[0.08] rounded-[28px] shadow-2xl flex flex-col justify-between overflow-hidden mb-4 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 bg-white/[0.02] border-b border-white/[0.05] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-orange/20 to-accent-blue/20 border border-white/[0.05] flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none">
                    <rect x="20" y="25" width="60" height="50" rx="15" fill="#00E5FF" />
                    <circle cx="45" cy="50" r="6" fill="#FFFFFF" />
                    <circle cx="65" cy="50" r="6" fill="#FFFFFF" />
                    <line x1="50" y1="25" x2="50" y2="10" stroke="#00E5FF" strokeWidth="4" />
                    <circle cx="50" cy="8" r="4" fill="#FF5500" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-none tracking-wide">RoboAdvisor</h4>
                  <span className="text-[9px] text-accent-blue font-bold tracking-widest uppercase mt-0.5 block">AI Support</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors duration-200"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-bg-main/20">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-accent-orange text-white rounded-tr-none"
                        : "bg-white/[0.03] border border-white/[0.05] text-slate-200 rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions Footer */}
            <div className="p-4 border-t border-white/[0.05] bg-white/[0.01] space-y-2.5">
              <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Select Question</p>
              <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleActionClick(action)}
                    className="px-2.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] text-[10px] font-bold text-accent-blue hover:text-white transition-all duration-200"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble launcher */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-accent-orange to-accent-blue flex items-center justify-center text-white shadow-xl hover:shadow-[0_0_20px_rgba(255,85,0,0.3)] border border-white/10 cursor-pointer relative"
      >
        <MessageSquare className="h-5 w-5" />
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-accent-lime border-2 border-bg-main rounded-full animate-pulse" />
      </motion.button>
    </div>
  );
}
