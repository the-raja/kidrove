"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  BrainCircuit, 
  TrendingUp, 
  GraduationCap, 
  Award, 
  Laptop 
} from "lucide-react";

interface CardItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  glowColor: string;
}

function TiltCard({ card }: { card: CardItem }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const CardIcon = card.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    // Calculate rotation: max 15 degrees tilt
    setRotate({
      x: -(y / (box.height / 2)) * 15,
      y: (x / (box.width / 2)) * 15,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: "transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s",
      }}
      className={`group relative p-8 rounded-[28px] bg-white/[0.01] border border-white/[0.04] hover:border-white/[0.12] transition-all duration-300 overflow-hidden shadow-xl hover:bg-white/[0.03] ${card.glowColor} cursor-pointer`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />

      {/* Layered background radial light */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl group-hover:bg-white/[0.03] transition-colors duration-300" />

      <div className="relative z-10 flex flex-col h-full space-y-6">
        
        {/* Animated Icon Capsule */}
        <div className={`p-3.5 rounded-2xl border inline-flex self-start ${card.color}`}>
          <CardIcon className="h-5 w-5" />
        </div>

        <h3 className="text-lg font-bold text-white tracking-wide">
          {card.title}
        </h3>
        
        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed flex-grow">
          {card.description}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function WhyChoose() {
  const cards: CardItem[] = [
    {
      title: "Hands-On Learning",
      description: "Children learn by doing. They write genuine algorithms, wire circuits, and test robotic paths instead of reading slide decks.",
      icon: Code2,
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(255,85,0,0.15)]",
    },
    {
      title: "AI Made Simple",
      description: "Complex neural networks, machine logic, and data weights broken down into visual, intuitive blocks kids love mapping.",
      icon: BrainCircuit,
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(0,229,255,0.15)]",
    },
    {
      title: "Future Ready Skills",
      description: "Nurtures computational thinking, logic parsing, advanced creativity, and structured analytical debugging habits.",
      icon: TrendingUp,
      color: "text-accent-lime bg-accent-lime/10 border-accent-lime/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(163,230,53,0.15)]",
    },
    {
      title: "Expert Mentors",
      description: "Live guidance, sandbox debugging, and structured reviews from experienced STEM educators and computer science graduates.",
      icon: GraduationCap,
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(255,85,0,0.15)]",
    },
    {
      title: "Certificate of Completion",
      description: "Honor student achievements with an official, shareable, authenticated Kidrove Summer Program graduation certificate.",
      icon: Award,
      color: "text-accent-lime bg-accent-lime/10 border-accent-lime/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(163,230,53,0.15)]",
    },
    {
      title: "Online Flexibility",
      description: "Learn and code comfortably from home. Live classes, online modules, sandbox environments, and class recordings are open 24/7.",
      icon: Laptop,
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      glowColor: "hover:shadow-[0_15px_35px_rgba(0,229,255,0.15)]",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative py-24 px-6 sm:px-8 bg-bg-main/30 border-t border-b border-white/[0.04]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">WHY WE ARE DIFFERENT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white">
            Why Parents Trust Kidrove
          </h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
            Constructing a fun learning platform that balances core engineering principles with kid-friendly creative applications.
          </p>
        </div>

        {/* Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div key={index} variants={cardVariants}>
              <TiltCard card={card} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
