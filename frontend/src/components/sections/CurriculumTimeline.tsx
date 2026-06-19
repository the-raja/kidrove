"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, BookOpen, Bot, Code, Award, ArrowRight } from "lucide-react";

export default function CurriculumTimeline() {
  const [expandedWeek, setExpandedWeek] = useState<number | null>(0);

  const weeks = [
    {
      number: 1,
      title: "Introduction to Artificial Intelligence",
      description: "Delve into the core concepts of ML and visual programming interfaces.",
      icon: BookOpen,
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      topics: [
        "What is AI? Real-world applications and future scope",
        "AI Around Us: Smart recommendation, search filters, image recognition",
        "Fun AI Activities: Training simple models on image & voice gestures",
        "Interactive Exercises: Graphical drag-and-drop neural network puzzle blocks",
      ],
    },
    {
      number: 2,
      title: "Robotics Fundamentals",
      description: "Learn how robotic systems perceive, compute, and act in real environments.",
      icon: Bot,
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      topics: [
        "What is Robotics? Anatomy of robots (Controllers, Actuators, Chassis)",
        "Sensors: Ultrasonic distance check, infrared obstacle track, light sensors",
        "Motors: Servo and DC motors, speed control, precision rotation",
        "Inputs and Outputs: Linking sensors feedback to activate motors behavior",
      ],
    },
    {
      number: 3,
      title: "Programming & Automation",
      description: "Write structural logical statements and script automatic loops.",
      icon: Code,
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      topics: [
        "Coding Basics: Variables, conditionals (If-Else), loops (Repeat/While)",
        "Logical Thinking: Defining algorithms and sequencing actions",
        "Robot Commands: Custom sub-routines for navigation control",
        "Automation Concepts: Safe pathways scanning, autonomous operations",
      ],
    },
    {
      number: 4,
      title: "Final Project Showcase",
      description: "Combine all skills to design, debug, and present a custom robotic prototype.",
      icon: Award,
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      topics: [
        "Build Final Project: Choice of obstacle evasion, chatbot or automation systems",
        "Presentation Skills: Structuring slide deck, explaining code logic",
        "Demo Day: Presenting project operation live to instructors and peers",
        "Workshop Graduation: Feedback, certification distribution and next steps",
      ],
    },
  ];

  const toggleWeek = (index: number) => {
    setExpandedWeek(expandedWeek === index ? null : index);
  };

  return (
    <section id="curriculum" className="relative py-24 px-6 sm:px-8">
      
      {/* Background soft ambient halo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">CURRICULUM TIMELINE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white">
            The 4-Week Learning Journey
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            An structural roadmap transitioning students from basic definitions to creating real autonomous projects.
          </p>
        </div>

        {/* Timeline Roadmap */}
        <div className="space-y-6 relative">
          
          {/* Vertical Connecting Track (Desktop Only) */}
          <div className="absolute left-8 top-8 bottom-8 w-[2px] bg-white/[0.04] hidden sm:block pointer-events-none" />

          {weeks.map((week, index) => {
            const isExpanded = expandedWeek === index;
            const WeekIcon = week.icon;

            return (
              <motion.div
                key={week.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`relative rounded-3xl bg-white/[0.01] border transition-all duration-300 ${
                  isExpanded ? "border-white/[0.08] shadow-2xl bg-white/[0.02]" : "border-white/[0.04] hover:border-white/[0.06]"
                }`}
              >
                {/* Header */}
                <div
                  onClick={() => toggleWeek(index)}
                  className="p-6 flex items-center justify-between cursor-pointer select-none"
                >
                  <div className="flex items-center space-x-5">
                    {/* Glowing circle badge */}
                    <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl border transition-all duration-300 ${week.color} ${
                      isExpanded ? "scale-105" : ""
                    }`}>
                      <WeekIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold tracking-widest text-text-muted uppercase">
                        Week {week.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-wide mt-0.5">
                        {week.title}
                      </h3>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-2 rounded-xl bg-white/5 text-slate-400"
                  >
                    <ChevronDown className="h-4.5 w-4.5" />
                  </motion.div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/[0.04] sm:pl-22 space-y-5">
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {week.description}
                        </p>
                        
                        {/* Subtopics grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                          {week.topics.map((topic, i) => (
                            <div key={i} className="flex items-start space-x-2.5">
                              <ArrowRight className="h-4 w-4 text-accent-blue mt-0.5 flex-shrink-0" />
                              <span className="text-xs sm:text-sm text-slate-300 font-semibold leading-normal">
                                {topic}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
