"use client";

import React from "react";
import { Cpu, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-bg-main border-t border-white/5 pt-16 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Dynamic ambient decoration */}
      <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Logo Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <div className="p-2 bg-primary-purple/10 rounded-xl">
                <Cpu className="h-6 w-6 text-accent-cyan" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white">
                KIDROVE
              </span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              We empower young minds with interactive STEM programs, robotics lab kits, and artificial intelligence tracks to build the next generation of creators.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200" aria-label="Twitter">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200" aria-label="Github">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </a>
              <a href="#" className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200" aria-label="Linkedin">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Home</a></li>
                <li><a href="#details" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Details</a></li>
                <li><a href="#curriculum" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Curriculum</a></li>
                <li><a href="#outcomes" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Outcomes</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Program Tracks</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Age 8-10 Labs</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Age 11-14 Logic</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Advanced AI Club</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200">Mentorship Group</a></li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Info</h4>
              <ul className="space-y-2">
                <li className="text-slate-400 text-xs sm:text-sm">support@kidrove.com</li>
                <li className="text-slate-400 text-xs sm:text-sm">+91 98765 43210</li>
                <li className="text-slate-400 text-xs sm:text-sm">Bangalore, Karnataka, India</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; 2026 Kidrove STEM Learning Systems Pvt Ltd. All rights reserved.
          </p>
          <p className="text-xs text-text-muted flex items-center">
            Designed with <Heart className="h-3.5 w-3.5 mx-1 text-red-500 fill-red-500" /> for Kidrove Summer Campaigns.
          </p>
        </div>

      </div>
    </footer>
  );
}
