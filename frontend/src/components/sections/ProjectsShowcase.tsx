"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  bgAccent: string;
  categoryColor: string;
  svg: React.ReactNode;
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setRotate({
      x: -(y / (box.height / 2)) * 12,
      y: (x / (box.width / 2)) * 12,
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
      className={`group relative p-6 rounded-[32px] bg-white/[0.01] border border-white/[0.04] hover:border-white/[0.1] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl ${project.bgAccent} cursor-pointer`}
    >
      <div>
        {/* SVG Illustration Container */}
        <div className="rounded-[22px] bg-bg-main/40 p-4 border border-white/[0.03] flex items-center justify-center mb-6 relative group-hover:bg-bg-main/60 transition-all duration-300">
          {project.svg}
          <Terminal className="absolute top-3 left-3 h-4 w-4 text-white/10 group-hover:text-accent-blue/30 transition-colors" />
        </div>

        <div className="space-y-3">
          <span className={`inline-flex px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${project.categoryColor}`}>
            {project.category}
          </span>
          <h3 className="text-lg font-bold text-white tracking-wide">
            {project.title}
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed pt-1.5 font-medium">
            {project.description}
          </p>
        </div>
      </div>

      {/* Glowing bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-blue/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function ProjectsShowcase() {
  const projects: ProjectItem[] = [
    {
      title: "Smart Traffic Light",
      category: "Week 2 - Sensors Project",
      description: "Creates an intelligent traffic light system that detects approaching virtual cars using ultrasonic sensors and manages delays automatically.",
      bgAccent: "hover:shadow-[0_15px_35px_rgba(255,85,0,0.1)]",
      categoryColor: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="85" y="10" width="30" height="85" rx="10" fill="#0B0F19" stroke="#475569" strokeWidth="1.5" />
          <circle cx="100" cy="25" r="8" fill="#EF4444" className="animate-pulse" />
          <circle cx="100" cy="52" r="8" fill="#FBBF24" opacity="0.3" />
          <circle cx="100" cy="80" r="8" fill="#10B981" opacity="0.3" />
          <rect x="97" y="95" width="6" height="50" fill="#475569" />
          <path d="M120 25 L160 15 M120 28 L160 38" stroke="#00E5FF" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="160" y="12" width="12" height="30" rx="3" fill="#1E293B" stroke="#00E5FF" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: "Voice Assistant",
      category: "Week 1 - AI Training",
      description: "A customized voice chatbot trained by the student to recognize verbal commands, greeting users, giving answers, and drawing graphical sketches.",
      bgAccent: "hover:shadow-[0_15px_35px_rgba(0,229,255,0.1)]",
      categoryColor: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="90" y="30" width="20" height="45" rx="10" fill="#FF5500" />
          <path d="M80 50 C80 65 120 65 120 50" stroke="#FF5500" strokeWidth="3" strokeLinecap="round" fill="none" />
          <line x1="100" y1="70" x2="100" y2="90" stroke="#FF5500" strokeWidth="3" />
          <line x1="88" y1="90" x2="112" y2="90" stroke="#FF5500" strokeWidth="3" />
          <motion.path 
            d="M50 75 Q75 40 100 75 T150 75" 
            stroke="#00E5FF" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            fill="none"
            animate={{ d: ["M50 75 Q75 45 100 75 T150 75", "M50 75 Q75 105 100 75 T150 75", "M50 75 Q75 45 100 75 T150 75"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
          <circle cx="100" cy="52" r="2" fill="#FFFFFF" />
        </svg>
      )
    },
    {
      title: "Obstacle Avoidance Robot",
      category: "Week 3 - Automation Script",
      description: "An autonomous rover project that uses infrared sensor arrays to scan path grids, dynamically changing direction to evade static objects.",
      bgAccent: "hover:shadow-[0_15px_35px_rgba(0,229,255,0.1)]",
      categoryColor: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="60" y="45" width="80" height="50" rx="15" fill="#0B0F19" stroke="#00E5FF" strokeWidth="2.5" />
          <rect x="52" y="55" width="10" height="30" rx="4" fill="#0D0D0D" />
          <rect x="138" y="55" width="10" height="30" rx="4" fill="#0D0D0D" />
          <rect x="90" y="25" width="20" height="20" rx="4" fill="#334155" stroke="#FF5500" strokeWidth="1.5" />
          <circle cx="95" cy="35" r="3" fill="#FF5500" />
          <circle cx="105" cy="35" r="3" fill="#FF5500" />
          <path d="M90 12 C100 5 110 12 110 12" stroke="#FF5500" strokeWidth="2" strokeLinecap="round" fill="none" className="animate-pulse" />
          <path d="M85 5 C100 -5 115 5 115 5" stroke="#FF5500" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
        </svg>
      )
    },
    {
      title: "AI Quiz Bot",
      category: "Week 1 - AI logic",
      description: "An interactive educational bot displaying customizable quizzes, utilizing machine learning algorithms to adjust question levels based on child responses.",
      bgAccent: "hover:shadow-[0_15px_35px_rgba(255,85,0,0.1)]",
      categoryColor: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="60" y="25" width="80" height="65" rx="12" fill="#0B0F19" stroke="#FF5500" strokeWidth="2.5" />
          <rect x="70" y="32" width="60" height="40" rx="6" fill="#030712" />
          <text x="100" y="58" fill="#FF5500" fontSize="24" fontWeight="bold" textAnchor="middle" fontFamily="monospace">?</text>
          <path d="M85 90 L75 115 H125 L115 90" fill="#475569" />
          <circle cx="85" cy="45" r="2" fill="#22C55E" />
          <circle cx="115" cy="45" r="2" fill="#EF4444" />
        </svg>
      )
    },
    {
      title: "Robot Controller",
      category: "Week 3 - Navigation Dashboard",
      description: "A local dashboard console allowing manual overrides, showing telemetry data streams, engine speeds, and battery diagnostics.",
      bgAccent: "hover:shadow-[0_15px_35px_rgba(0,229,255,0.1)]",
      categoryColor: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="55" y="40" width="90" height="55" rx="20" fill="#0B0F19" stroke="#00E5FF" strokeWidth="2.5" />
          <circle cx="80" cy="67" r="6" fill="#94A3B8" opacity="0.3" />
          <circle cx="115" cy="62" r="5" fill="#EF4444" />
          <circle cx="125" cy="72" r="5" fill="#22C55E" />
          <line x1="100" y1="40" x2="100" y2="20" stroke="#00E5FF" strokeWidth="2.5" />
          <circle cx="100" cy="18" r="4" fill="#FF5500" className="animate-ping" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-24 px-6 sm:px-8 bg-bg-main">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">SANDBOX LABS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white">
            What Your Child Will Build
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            Real projects built block-by-block during active laboratory hours.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
