"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar, Laptop, Landmark, Play } from "lucide-react";

interface DetailItem {
  title: string;
  value: string;
  description: string;
  icon: React.ComponentType<any>;
  glow: string;
  color: string;
}

function DetailCard({ detail }: { detail: DetailItem }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const DetailIcon = detail.icon;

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
      className={`group relative p-6 rounded-[28px] bg-white/[0.01] border border-white/[0.04] shadow-lg backdrop-blur-md transition-all duration-300 flex flex-col justify-between cursor-pointer ${detail.glow}`}
    >
      <div className="space-y-6">
        <div className={`p-3 rounded-2xl border inline-flex ${detail.color}`}>
          <DetailIcon className="h-5 w-5" />
        </div>
        
        <div className="space-y-1">
          <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">
            {detail.title}
          </p>
          <p className="text-2xl font-extrabold text-white tracking-tight">
            {detail.value}
          </p>
        </div>
      </div>

      <p className="text-slate-400 text-xs leading-relaxed mt-8 border-t border-white/[0.04] pt-4 font-medium">
        {detail.description}
      </p>
    </div>
  );
}

export default function WorkshopDetails() {
  const details: DetailItem[] = [
    {
      title: "Age Group",
      value: "8–14 Years",
      description: "Perfect for young tech enthusiasts and beginners.",
      icon: Users,
      glow: "hover:border-accent-blue/30 hover:shadow-[0_15px_35px_rgba(0,229,255,0.15)]",
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
    },
    {
      title: "Duration",
      value: "4 Weeks",
      description: "Step-by-step interactive roadmap. 16 hours total.",
      icon: Calendar,
      glow: "hover:border-accent-orange/30 hover:shadow-[0_15px_35px_rgba(255,85,0,0.15)]",
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
    },
    {
      title: "Mode",
      value: "Online",
      description: "Live interactive webinars with recording updates.",
      icon: Laptop,
      glow: "hover:border-accent-blue/30 hover:shadow-[0_15px_35px_rgba(0,229,255,0.15)]",
      color: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
    },
    {
      title: "Start Date",
      value: "15 July 2026",
      description: "Admissions close once 50 seats are registered.",
      icon: Play,
      glow: "hover:border-accent-orange/30 hover:shadow-[0_15px_35px_rgba(255,85,0,0.15)]",
      color: "text-accent-orange bg-accent-orange/10 border-accent-orange/20",
    },
    {
      title: "Fee",
      value: "₹2,999",
      description: "All resources, tools, and certifications included.",
      icon: Landmark,
      glow: "hover:border-accent-lime/30 hover:shadow-[0_15px_35px_rgba(163,230,53,0.15)]",
      color: "text-accent-lime bg-accent-lime/10 border-accent-lime/20",
    },
  ];

  return (
    <section id="details" className="relative py-24 px-6 sm:px-8 bg-gradient-to-b from-bg-main to-bg-card/10">
      
      {/* Glow spotlight */}
      <div className="absolute right-[5%] top-[40%] w-[350px] h-[350px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">WORKSHOP BLUEPRINT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-white">
            Program Architecture
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            Key schedules and logistics detailing the structure of the summer camp sessions.
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {details.map((detail, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <DetailCard detail={detail} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
