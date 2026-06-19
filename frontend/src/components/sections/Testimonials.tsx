"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "My child loved learning AI through hands-on activities. Every day he woke up excited to write rules for his obstacle avoidance car. The platform interface makes tech extremely approachable.",
      author: "Priya Sharma",
      role: "Mother of Aarav (Age 10)",
      avatarColor: "bg-accent-orange/20 text-accent-orange border-accent-orange/30",
      initials: "PS",
    },
    {
      quote: "The workshop made technology exciting and approachable. The live tutors are highly patient and answer questions immediately. Keya is now building custom chatbot logics at home!",
      author: "Ramesh Patel",
      role: "Father of Keya (Age 12)",
      avatarColor: "bg-accent-blue/20 text-accent-blue border-accent-blue/30",
      initials: "RP",
    },
    {
      quote: "Excellent instructors and project-based learning. As software developers, my husband and I are highly impressed by the curriculum coverage. It teaches genuine engineering logic.",
      author: "Anita Desai",
      role: "Mother of Kabir (Age 14)",
      avatarColor: "bg-accent-lime/20 text-accent-lime border-accent-lime/30",
      initials: "AD",
    },
  ];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 7000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-24 px-6 sm:px-8 bg-gradient-to-b from-bg-main to-bg-card/10 overflow-hidden">
      
      {/* Background soft ambient halo */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-accent-cyan/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">PARENT PORTAL</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white">
            What Parents Say
          </h2>
        </div>

        {/* Carousel Panel */}
        <div className="relative min-h-[300px] sm:min-h-[240px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full p-8 sm:p-12 rounded-[32px] bg-white/[0.02] border border-white/[0.05] shadow-2xl relative"
            >
              <Quote className="absolute top-6 left-6 h-12 w-12 text-white/[0.02] rotate-180 pointer-events-none" />

              <div className="flex flex-col space-y-6 relative z-10">
                {/* 5 Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-warning-orange text-warning-orange" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-base sm:text-lg text-slate-100 leading-relaxed font-semibold italic tracking-wide">
                  "{testimonials[index].quote}"
                </blockquote>

                {/* Profile Details */}
                <div className="flex items-center space-x-4 pt-5 border-t border-white/[0.05]">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center font-bold text-xs tracking-wider ${testimonials[index].avatarColor}`}>
                    {testimonials[index].initials}
                  </div>
                  <div>
                    <cite className="not-italic text-sm font-bold text-white block">
                      {testimonials[index].author}
                    </cite>
                    <span className="text-[10px] text-text-muted font-bold mt-0.5 block uppercase tracking-wider">
                      {testimonials[index].role}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-20">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] hover:border-white/[0.1] text-slate-400 hover:text-white transition-all duration-200"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-20">
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] hover:border-white/[0.1] text-slate-400 hover:text-white transition-all duration-200"
              aria-label="Next review"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Indicators Navigation */}
        <div className="flex justify-center space-x-2.5 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === index ? "bg-accent-cyan w-5" : "bg-white/10 hover:bg-white/20"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
