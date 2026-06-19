"use client";

import React, { useState, useEffect } from "react";
import { Flame, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function LimitedSeats() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-07-15T00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <section className="relative py-12 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative overflow-hidden rounded-[32px] p-8 sm:p-12 glass-panel border border-white/[0.04] shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          {/* Subtle background glow spotlights */}
          <div className="absolute right-[-10%] top-[-20%] w-[300px] h-[300px] bg-accent-orange/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute left-[-10%] bottom-[-20%] w-[300px] h-[300px] bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Urgency Details Left */}
            <div className="lg:col-span-6 space-y-6 text-center sm:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-accent-orange/10 border border-accent-orange/20 text-accent-orange font-bold text-xs uppercase tracking-wider">
                <Flame className="h-4 w-4 fill-accent-orange text-accent-orange animate-bounce" />
                <span>Only 8 Seats Left</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tighter leading-tight">
                Batch Capacity Reached <br />
                <span className="text-slate-400 text-2xl font-bold">Register today to secure entry.</span>
              </h3>

              {/* Urgency Progress Bar */}
              <div className="space-y-2.5 max-w-sm mx-auto sm:mx-0">
                <div className="flex items-center justify-between text-xs font-bold text-text-muted">
                  <span>Seats Filled: 42/50</span>
                  <span className="text-accent-orange">84% Capacity</span>
                </div>
                <div className="h-2 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/[0.04]">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "84%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-orange rounded-full relative"
                  >
                    <div className="absolute top-0 right-0 h-full w-2 bg-white blur-[2px] animate-pulse" />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Countdown Grid Right */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end space-y-6">
              <div className="flex items-center space-x-2 text-text-muted">
                <Clock className="h-4 w-4 text-accent-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Batch Starts In
                </span>
              </div>

              {/* Digit containers */}
              <div className="flex space-x-3 sm:space-x-4">
                {timeUnits.map((unit, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-2xl bg-white/[0.01] border border-white/[0.05] font-extrabold text-xl sm:text-2xl text-white tracking-wide shadow-2xl">
                      {String(unit.value).padStart(2, "0")}
                    </div>
                    <span className="text-[10px] text-text-muted mt-2 font-bold uppercase tracking-wider">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold bg-white text-bg-main hover:bg-slate-200 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:-translate-y-0.5"
              >
                Reserve Your Seat
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
