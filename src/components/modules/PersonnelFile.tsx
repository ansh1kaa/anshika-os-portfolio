'use client';

import React from 'react';
import { User, BookOpen, GraduationCap, Heart, Activity, Globe, Compass } from 'lucide-react';
import { sound } from '@/utils/sound';

export default function PersonnelFile() {
  const handleMouseEnter = () => {
    sound.playHover();
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Module Title */}
      <div className="cyber-header-tag pb-2 mb-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <User className="w-5 h-5 text-cyber-cyan" />
          <span className="text-white text-base tracking-widest uppercase font-bold">
            PERSONNEL FILE // CLASS_A-04
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyber-cyan/50 tracking-wider">
          STATUS: ACTIVE_DUTY
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Holographic Security Avatar Card (left side) */}
        <div 
          onMouseEnter={handleMouseEnter}
          className="col-span-1 md:col-span-4 cyber-panel cyber-corners p-5 bg-space-black/85 flex flex-col items-center justify-center text-center relative overflow-hidden"
          style={{ minHeight: '300px' }}
        >
          {/* Top bracket indicators */}
          <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
          
          <div className="absolute inset-0 scanline-grid opacity-20 pointer-events-none" />
          <div className="cyber-scanner animate-scanline opacity-30" />

          {/* Glowing HUD circular frame for profile */}
          <div className="w-36 h-36 rounded-full border-2 border-dashed border-cyber-cyan/30 flex items-center justify-center relative mb-4 p-1 animate-pulse-slow">
            {/* Spinning coordinate ring */}
            <div className="absolute inset-0 rounded-full border border-cyber-blue/40 border-t-transparent animate-spin" style={{ animationDuration: '6s' }} />
            <div className="absolute inset-1 rounded-full border border-cyber-cyan/35 border-b-transparent animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />

            {/* Glowing biometric visualizer: high-tech outline of an astronaut avatar */}
            <div className="w-full h-full rounded-full bg-space-navy/70 border border-cyber-cyan/20 flex items-center justify-center overflow-hidden relative">
              <User className="w-20 h-20 text-cyber-cyan/50 animate-flicker" />
              
              {/* Radar scanner ray sweep overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-cyber-cyan/15 to-transparent h-1/2 w-full top-0 animate-bounce pointer-events-none" style={{ animationDuration: '4s' }} />
            </div>
          </div>

          <div className="space-y-1 z-10">
            <h3 className="font-orbitron text-lg font-bold text-white text-glow-cyan tracking-wide">
              A. PANDEY
            </h3>
            <p className="font-mono text-[9px] text-cyber-cyan tracking-widest uppercase">
              SECTOR: DEEP-SPACE DATACORE
            </p>
          </div>

          {/* Heart rate monitor telemetry graph */}
          <div className="w-full mt-5 px-2">
            <div className="flex items-center justify-between font-mono text-[8px] text-cyber-cyan/50 mb-1">
              <span className="flex items-center"><Activity className="w-2.5 h-2.5 mr-1 text-cyber-red animate-pulse" /> BIOLOGIC FEED: 72 BPM</span>
              <span>SYNCHRONIZATION: 98%</span>
            </div>
            {/* SVG ECG graph drawing */}
            <div className="w-full h-8 bg-space-navy/40 border border-cyber-cyan/10 rounded overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path 
                  d="M 0,10 L 20,10 L 25,2 L 30,18 L 35,10 L 55,10 L 60,10 L 63,2 L 67,18 L 71,10 L 100,10" 
                  fill="none" 
                  stroke="#00f0ff" 
                  strokeWidth="1"
                  className="animate-pulse"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Telemetry metadata files (right side) */}
        <div className="col-span-1 md:col-span-8 flex flex-col space-y-4">
          <div className="cyber-panel p-6 bg-space-black/75 rounded-lg flex-1 space-y-4">
            {/* Biography details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block">Personnel Name:</span>
                <span className="font-orbitron text-sm text-white font-medium flex items-center">
                  Anshika Pandey
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block">Operational Class:</span>
                <span className="font-orbitron text-sm text-cyber-cyan font-medium flex items-center">
                  AI Developer | Full Stack
                </span>
              </div>

              <div className="space-y-1 col-span-1 sm:col-span-2">
                <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block">Institutional Academy:</span>
                <span className="font-orbitron text-xs text-white/90 flex items-center gap-1.5 leading-snug">
                  <GraduationCap className="w-4 h-4 text-cyber-cyan shrink-0" />
                  B.Tech Computer Science Engineering <br/>
                  ITM University, Gwalior (2023 - 2027)
                </span>
              </div>

              <div className="space-y-1 col-span-1 sm:col-span-2">
                <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block">Operational Core Interests:</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['AI & Machine Learning', 'Natural Language Processing (NLP)', 'Full Stack Web Architecture', 'Practical Data Mining'].map((interest, i) => (
                    <span 
                      key={i} 
                      className="font-mono text-[9px] text-white bg-cyber-blue/15 border border-cyber-cyan/25 rounded px-2 py-0.5"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1 col-span-1 sm:col-span-2">
                <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block">Current Command Focus:</span>
                <span className="font-mono text-xs text-emerald-400 flex items-center gap-1.5 font-bold">
                  <Compass className="w-3.5 h-3.5 text-emerald-400 animate-spin" style={{ animationDuration: '4s' }} />
                  EXPLORING ADVANCED SYSTEM ARCHITECTURES & BUILDING DEEP INTELLIGENT APPLICATIONS
                </span>
              </div>
            </div>

            <div className="border-t border-cyber-cyan/15 pt-4">
              <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block mb-1.5">TRANSMITTED PERSONAL LOG:</span>
              <p className="font-mono text-xs text-slate-300 leading-relaxed bg-space-navy/35 border border-cyber-blue/15 rounded p-3 text-justify">
                "Computer Science student heavily interested in AI, Natural Language Processing, machine learning models, and complex full-stack web architectures. 
                Passionate about solving tangible, real-world computational bottlenecks through robust technical deployments, continuously learning new development toolkits, and analyzing complex data pipelines."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
