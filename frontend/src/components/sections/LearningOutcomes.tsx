"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function LearningOutcomes() {
  const outcomes = [
    "Understand Artificial Intelligence Fundamentals",
    "Learn Robotics Concepts",
    "Explore Sensors and Automation",
    "Build Mini AI Projects",
    "Understand Computational Thinking",
    "Learn Basic Programming Logic",
    "Improve Problem Solving Skills",
    "Develop Creativity Through Technology",
    "Gain Confidence in Innovation",
    "Present Their Final Project",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="outcomes" className="relative py-24 px-6 sm:px-8 bg-bg-card/10">
      
      {/* Background glowing spot */}
      <div className="absolute left-[-10%] bottom-[-10%] w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">GRADUATION SKILLS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              What Students <br />
              <span className="bg-gradient-to-r from-accent-lime to-accent-blue bg-clip-text text-transparent glow-text-lime">
                Will Achieve & Learn
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-medium">
              We focus heavily on hands-on project creation. Rather than reading presentations, students write actual instructions, interface real sensors, and graduation is determined by their live working codes.
            </p>
            
            {/* Skill metrics */}
            <div className="pt-6 border-t border-white/[0.05] flex items-center space-x-8">
              <div>
                <p className="text-3xl font-extrabold text-white tracking-tight">10+</p>
                <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Core Modules</p>
              </div>
              <div className="w-[1.5px] h-8 bg-white/[0.06]" />
              <div>
                <p className="text-3xl font-extrabold text-white tracking-tight">100%</p>
                <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Interactive Labs</p>
              </div>
            </div>
          </div>

          {/* List Grid Right */}
          <div className="lg:col-span-7">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 6, scale: 1.01, transition: { duration: 0.15 } }}
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:border-accent-lime/20 hover:bg-accent-lime/[0.02] transition-all duration-300"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-accent-lime" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-normal">
                    {outcome}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
