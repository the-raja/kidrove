"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Calendar, Users, Monitor, ShieldAlert, ArrowRight, Award, Cpu } from "lucide-react";

export default function Hero() {
  // Spring-based mouse tracking for smooth 3D parallax layers
  const mouseX = useSpring(0, { stiffness: 60, damping: 15 });
  const mouseY = useSpring(0, { stiffness: 60, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = clientX - window.innerWidth / 2;
    const y = clientY - window.innerHeight / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Drag-to-spin Y-axis rotation states
  const [isHolding, setIsHolding] = useState(false);
  const [rotateY, setRotateY] = useState(0);
  const [startX, setStartX] = useState(0);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsHolding(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX - rotateY);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isHolding) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX;
    setRotateY(deltaX * 0.95);
  };

  const handleDragEnd = () => {
    setIsHolding(false);
    setRotateY(0);
  };

  // Parallax transforms for different layers
  const glowX1 = useTransform(mouseX, (x) => x * -0.05);
  const glowY1 = useTransform(mouseY, (y) => y * -0.05);

  const glowX2 = useTransform(mouseX, (x) => x * 0.04);
  const glowY2 = useTransform(mouseY, (y) => y * 0.04);

  const badgeX1 = useTransform(mouseX, (x) => x * 0.08);
  const badgeY1 = useTransform(mouseY, (y) => y * 0.08);

  const badgeX2 = useTransform(mouseX, (x) => x * -0.08);
  const badgeY2 = useTransform(mouseY, (y) => y * -0.08);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring" as const, stiffness: 80, damping: 16 } 
    },
  };

  const stats = [
    { label: "Age Group", value: "8–14 Years", icon: Users, color: "text-accent-blue" },
    { label: "Duration", value: "4 Weeks", icon: Calendar, color: "text-accent-orange" },
    { label: "Mode", value: "Online Live", icon: Monitor, color: "text-accent-lime" },
    { label: "Fee", value: "₹2,999", icon: ShieldAlert, color: "text-accent-orange" },
  ];

  return (
    <section 
      id="home" 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-36 pb-20 flex items-center overflow-hidden cyber-grid cursor-default"
    >
      
      {/* Parallax Background Glowing Spotlights */}
      <motion.div 
        style={{ x: glowX1, y: glowY1 }}
        className="absolute top-[-10%] left-[20%] w-[700px] h-[700px] bg-gradient-to-br from-accent-orange/10 via-accent-blue/10 to-transparent rounded-full blur-[140px] pointer-events-none" 
      />
      <motion.div 
        style={{ x: glowX2, y: glowY2 }}
        className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-accent-orange/5 rounded-full blur-[120px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Typographic Details */}
          <motion.div 
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tag Badge */}
            <motion.div 
              variants={itemVariants} 
              className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent-orange animate-pulse shadow-[0_0_10px_#FF5500]" />
              <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase">
                SUMMER 2026 CAMPAIGN
              </span>
            </motion.div>

            {/* Apple/Linear bold heading */}
            <motion.h1 
              variants={itemVariants} 
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.05] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
            >
              AI & Robotics <br />
              <span className="bg-gradient-to-r from-accent-orange to-accent-blue bg-clip-text text-transparent glow-text-orange">
                Summer Workshop
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-text-muted max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed font-medium"
            >
              An immersive 4-week online engineering curriculum designed for kids aged 8–14. Write live algorithms, build virtual smart infrastructure, and configure real neural logic gates.
            </motion.p>

            {/* Premium Stripe/Linear CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold bg-white text-bg-main hover:bg-slate-100 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:-translate-y-0.5"
              >
                Enroll Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#curriculum"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] text-white transition-all duration-300"
              >
                View Curriculum
              </a>
            </motion.div>

            {/* Stats Dashboard Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/[0.05]"
            >
              {stats.map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md hover:border-white/[0.08] transition-all duration-300">
                  <stat.icon className={`h-4.5 w-4.5 ${stat.color} mb-3`} />
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider">{stat.label}</p>
                  <p className="text-sm sm:text-base font-bold text-white mt-1">{stat.value}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Layered 3D Hologram Robot & Floating Badges */}
          <motion.div
            className="lg:col-span-5 flex justify-center items-center relative"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, type: "spring" }}
          >
            {/* Holographic light projector halo */}
            <div className="absolute w-[360px] h-[360px] bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />

            {/* Interactive Parallax Glass Badge 1 (Left) */}
            <motion.div 
              style={{ x: badgeX1, y: badgeY1 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute left-[-10px] top-[40px] z-20 glass-panel rounded-2xl p-4 border border-white/[0.06] shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center space-x-3 pointer-events-none"
            >
              <div className="p-2 rounded-xl bg-accent-orange/10 text-accent-orange border border-accent-orange/20">
                <Calendar className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[8px] font-bold text-text-muted uppercase block">START DATE</span>
                <span className="text-xs font-bold text-white block">July 15</span>
              </div>
            </motion.div>

            {/* Interactive Parallax Glass Badge 2 (Right) */}
            <motion.div 
              style={{ x: badgeX2, y: badgeY2 }}
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute right-[-10px] bottom-[80px] z-20 glass-panel rounded-2xl p-4 border border-white/[0.06] shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center space-x-3 pointer-events-none"
            >
              <div className="p-2 rounded-xl bg-accent-lime/10 text-accent-lime border border-accent-lime/20">
                <Award className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[8px] font-bold text-text-muted uppercase block">CERTIFIED</span>
                <span className="text-xs font-bold text-white block">STEM Program</span>
              </div>
            </motion.div>

            {/* Robot Model */}
            <div 
              onMouseDown={handleDragStart}
              onMouseMove={handleDragMove}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={handleDragStart}
              onTouchMove={handleDragMove}
              onTouchEnd={handleDragEnd}
              className="relative w-full max-w-[420px] aspect-square flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            >
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full drop-shadow-[0_10px_50px_rgba(0,229,255,0.15)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Neon Glow filters */}
                  <filter id="hologram-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Dark Metallic textures */}
                  <linearGradient id="robot-metal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#222" />
                    <stop offset="50%" stopColor="#151515" />
                    <stop offset="100%" stopColor="#0D0D0D" />
                  </linearGradient>

                  <linearGradient id="neon-orange-glow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF8800" />
                    <stop offset="100%" stopColor="#FF3300" />
                  </linearGradient>

                  <linearGradient id="neon-blue-glow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#0066FF" />
                  </linearGradient>

                  <linearGradient id="holo-beam" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="rgba(0, 229, 255, 0.4)" />
                    <stop offset="100%" stopColor="rgba(0, 229, 255, 0)" />
                  </linearGradient>
                </defs>

                {/* Hologram Base Projector grid */}
                <ellipse cx="250" cy="410" rx="90" ry="25" fill="#111111" stroke="#00E5FF" strokeWidth="2.5" />
                <ellipse cx="250" cy="410" rx="80" ry="20" fill="none" stroke="rgba(0,229,255,0.3)" strokeWidth="1" strokeDasharray="5 5" />
                
                {/* Holographic Projection Ray beams */}
                <polygon points="170,410 330,410 290,260 210,260" fill="url(#holo-beam)" opacity="0.35" />

                {/* Rotating holographic track orbit rings */}
                <motion.circle
                  cx="250"
                  cy="250"
                  r="200"
                  stroke="url(#neon-blue-glow)"
                  strokeWidth="1.5"
                  strokeDasharray="20 40 10 30"
                  opacity="0.3"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                />

                <motion.circle
                  cx="250"
                  cy="250"
                  r="170"
                  stroke="url(#neon-orange-glow)"
                  strokeWidth="1"
                  strokeDasharray="40 15 5 15"
                  opacity="0.35"
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                />

                {/* Spinnable Holographic Robot Body (Rotates in Y-axis on drag) */}
                <motion.g
                  style={{
                    transformOrigin: "250px 250px",
                    transform: `perspective(1000px) rotateY(${rotateY}deg)`,
                    transition: isHolding ? "none" : "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                >
                  {/* Floating holographic robot body animation */}
                  <motion.g
                    animate={{ y: [0, -16, 0], rotate: [-1, 1, -1] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  >
                    {/* Floating shadow on projector platform */}
                    <ellipse cx="250" cy="385" rx="70" ry="12" fill="#000000" opacity="0.8" filter="url(#hologram-glow)" />

                    {/* Neck joint */}
                    <rect x="238" y="220" width="24" height="25" rx="4" fill="url(#robot-metal)" stroke="#333" strokeWidth="1" />

                    {/* Robot Head Core */}
                    <rect x="170" y="130" width="160" height="100" rx="35" fill="url(#robot-metal)" stroke="url(#neon-orange-glow)" strokeWidth="3" />
                    
                    {/* Digital screen */}
                    <rect x="182" y="142" width="136" height="76" rx="22" fill="#080808" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1.5" />

                    {/* Cyber Holographic Eyes */}
                    <motion.g
                      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                      transition={{ repeat: Infinity, duration: 4, times: [0, 0.45, 0.5, 0.55, 1] }}
                    >
                      {/* Glowing outer rings */}
                      <circle cx="218" cy="180" r="11" fill="#FF5500" opacity="0.3" filter="url(#hologram-glow)" />
                      <circle cx="282" cy="180" r="11" fill="#FF5500" opacity="0.3" filter="url(#hologram-glow)" />
                      
                      {/* Inner Pupils */}
                      <circle cx="218" cy="180" r="6" fill="#FF8800" />
                      <circle cx="282" cy="180" r="6" fill="#FF8800" />
                    </motion.g>

                    {/* Side antenna details */}
                    <rect x="156" y="160" width="14" height="40" rx="6" fill="#111" stroke="#333" />
                    <rect x="330" y="160" width="14" height="40" rx="6" fill="#111" stroke="#333" />

                    {/* Top Antenna */}
                    <path d="M 250 130 L 250 80" stroke="url(#neon-blue-glow)" strokeWidth="2.5" />
                    <circle cx="250" cy="74" r="8" fill="#00E5FF" filter="url(#hologram-glow)" />

                    {/* Robot Torso */}
                    <rect x="160" y="245" width="180" height="120" rx="30" fill="url(#robot-metal)" stroke="url(#neon-blue-glow)" strokeWidth="3" />

                    {/* Circuit traces inside chest */}
                    <rect x="180" y="265" width="140" height="80" rx="15" fill="#0A0A0A" stroke="rgba(255,255,255,0.03)" />
                    <path d="M 200 290 H 300 M 215 305 H 285 M 235 320 H 265" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
                    <circle cx="250" cy="305" r="5" fill="#FF5500" filter="url(#hologram-glow)" />

                    {/* Left Arm */}
                    <motion.g
                      animate={{ rotate: [-6, 6, -6] }}
                      style={{ transformOrigin: "155px 270px" }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                      <path d="M 160 270 Q 115 290 125 335" stroke="url(#robot-metal)" strokeWidth="7" strokeLinecap="round" fill="none" />
                      <circle cx="125" cy="335" r="6" fill="#00E5FF" />
                    </motion.g>

                    {/* Right Arm */}
                    <motion.g
                      animate={{ rotate: [6, -6, 6] }}
                      style={{ transformOrigin: "345px 270px" }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                      <path d="M 340 270 Q 385 290 375 335" stroke="url(#robot-metal)" strokeWidth="7" strokeLinecap="round" fill="none" />
                      <circle cx="375" cy="335" r="6" fill="#00E5FF" />
                    </motion.g>
                  </motion.g>
                </motion.g>

                {/* Floating digital particles */}
                <motion.g
                  animate={{ y: [12, -12, 12], opacity: [0.3, 0.9, 0.3] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                >
                  <circle cx="90" cy="140" r="4" fill="#00E5FF" filter="url(#hologram-glow)" />
                  <circle cx="410" cy="180" r="3" fill="#FF5500" />
                </motion.g>
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
