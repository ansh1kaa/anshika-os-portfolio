'use client';

import React, { useEffect, useState } from 'react';
import { sound } from '@/utils/sound';
import { Terminal, Shield, Cpu, Radio, ChevronRight } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  { text: 'INITIALIZING ANSHIKA OS [v1.0.0]...', type: 'info', delay: 100 },
  { text: 'MOUNTING ADVANCED NEURAL COGNITION SYSTEM...', type: 'info', delay: 150 },
  { text: 'VERIFYING SYSTEM ARCHITECTURE: AMD64-QUANTUM-IV...', type: 'success', delay: 200 },
  { text: 'CONNECTING COGNITIVE SUB-PROCESSORS... [8 CORES ONLINE]', type: 'success', delay: 150 },
  { text: 'INITIALIZING DEEP SPACE PARTICLE RENDERER...', type: 'info', delay: 100 },
  { text: 'ESTABLISHING INTERSTELLAR TELEMETRY CONNECTION...', type: 'info', delay: 250 },
  { text: 'CONNECTING TO SATELLITE: SAT-01_ANSHIKA... ESTABLISHED [LAT: 26.22° / LON: 78.18°]', type: 'success', delay: 300 },
  { text: 'LOADING PROJECT DATABASE & REPOSITORY CORES...', type: 'info', delay: 150 },
  { text: 'DECRYPTING COMPLETED MISSIONS: CRM, EVENT, WEATHER, SPEECH, WATCH... [OK]', type: 'success', delay: 200 },
  { text: 'LOADING COMPONENT: TECHNOLOGY LAB ORBITAL NODE COMPILER...', type: 'info', delay: 120 },
  { text: 'INITIALIZING STATIONS: PR LEADER, DATA SCIENTIST, WEB OP... SYNCHRONIZED', type: 'success', delay: 220 },
  { text: 'AUTHENTICATING ENCRYPTED SECURITY PASSCODE...', type: 'warning', delay: 150 },
  { text: 'SCANNING BIO-METRICS... SUBJECT: ANSHIKA PANDEY', type: 'info', delay: 300 },
  { text: 'CREDENTIAL STATUS: ACADEMIC ENGINEER (B.TECH CSE / 2023-2027) ... AUTHORIZED', type: 'success', delay: 200 },
  { text: 'CREATING SECURE TERMINAL TRANSMISSION CHANNELS...', type: 'info', delay: 100 },
  { text: 'DECRYPTING CORE MODULES... 100% COMPLETE', type: 'success', delay: 150 },
  { text: 'STATUS: ALL CORES OPERATIONAL. READY FOR ENGAGEMENT.', type: 'info', delay: 180 },
  { text: 'SYSTEM RECONCILIATION COMPLETE.', type: 'info', delay: 100 },
  { text: 'ACCESS GRANTED', type: 'access', delay: 400 },
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [clickedToBoot, setClickedToBoot] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showAccessGranted, setShowAccessGranted] = useState(false);
  const [fadeBoot, setFadeBoot] = useState(false);

  const startBoot = () => {
    setClickedToBoot(true);
    sound.playClick();
    sound.playDiagBeep(800, 0.12, 0.03);
  };

  useEffect(() => {
    if (!clickedToBoot) return;

    if (currentLogIndex < BOOT_LOGS.length) {
      const currentItem = BOOT_LOGS[currentLogIndex];
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, currentItem.text]);
        
        // Play diagnostic ticking sound based on log type
        if (currentItem.type === 'success') {
          sound.playDiagBeep(1800, 0.04, 0.015);
        } else if (currentItem.type === 'warning') {
          sound.playDiagBeep(1200, 0.08, 0.02);
        } else if (currentItem.type === 'access') {
          sound.playDiagBeep(2200, 0.25, 0.04);
        } else {
          sound.playDiagBeep(1400, 0.03, 0.01);
        }

        // Increment progress bar
        setProgress(Math.floor(((currentLogIndex + 1) / BOOT_LOGS.length) * 100));
        setCurrentLogIndex((prev) => prev + 1);
      }, currentItem.delay);

      return () => clearTimeout(timer);
    } else {
      // Boot logs complete
      setShowAccessGranted(true);
      sound.playBootChime();

      // Initiate dashboard transition
      const transitionTimer = setTimeout(() => {
        setFadeBoot(true);
        const completeTimer = setTimeout(() => {
          onComplete();
        }, 1000); // Allow fade out animation
        return () => clearTimeout(completeTimer);
      }, 1500);

      return () => clearTimeout(transitionTimer);
    }
  }, [clickedToBoot, currentLogIndex]);

  // Handle scroll down inside terminal box
  useEffect(() => {
    const el = document.getElementById('boot-terminal-log');
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [logs]);

  if (!clickedToBoot) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center space-container scanline-grid px-4">
        {/* Futuristic Grid Outline */}
        <div className="absolute inset-4 border border-cyber-cyan/15 rounded-lg pointer-events-none" />
        <div className="absolute inset-8 border border-cyber-blue/10 rounded-lg pointer-events-none" />
        <div className="cyber-scanner animate-scanline" />

        {/* Ambient HUD stats in corners */}
        <div className="absolute top-8 left-8 text-xs font-mono text-cyber-cyan/40 tracking-wider hidden sm:block">
          SYS.LOG: OFFLINE // SYS_REACTOR: STANDBY
        </div>
        <div className="absolute top-8 right-8 text-xs font-mono text-cyber-cyan/40 tracking-wider hidden sm:block">
          SECTOR: SPACE-COCKPIT_IV_SECURE
        </div>

        <div className="cyber-panel cyber-corners max-w-md w-full p-8 text-center bg-space-black/95 rounded-lg border-cyber-cyan/25 flex flex-col items-center z-10 shadow-[0_0_50px_rgba(0,102,255,0.2)]">
          <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
          <span className="corner-bottom-right" style={{ bottom: '-1px', right: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6, transform: 'rotate(-90deg)' }} />
          
          <div className="w-16 h-16 rounded-full bg-cyber-cyan/5 border border-cyber-cyan/30 flex items-center justify-center mb-6 animate-pulse glow-cyan">
            <Cpu className="w-8 h-8 text-cyber-cyan animate-flicker" />
          </div>

          <h1 className="font-orbitron text-2xl font-black text-white tracking-widest mb-2 text-glow-cyan">
            ANSHIKA OS
          </h1>
          <p className="font-mono text-xs text-cyber-cyan/70 tracking-widest mb-8 uppercase">
            Deep-Space AI Command Port [v1.0.0]
          </p>

          <div className="w-full text-left font-mono text-xs text-slate-400 bg-space-navy/60 border border-cyber-blue/20 rounded p-4 mb-8 space-y-1">
            <div className="flex items-center text-cyber-red/80 font-bold">
              <Shield className="w-3.5 h-3.5 mr-2 shrink-0 animate-pulse" />
              <span>WARNING: SECURITY CLASSIFIED CONTENT</span>
            </div>
            <div className="pt-2 text-[10px] leading-relaxed text-slate-500">
              THIS PORTAL LINKS TO THE EXPERIMENTAL SATELLITE COMMAND TELEMETRY AND PROFESSIONAL CHRONOLOGY DOSSIER OF ENGINEER ANSHIKA PANDEY. UNAUTHORIZED ATTEMPTS WILL BE INDEXED.
            </div>
          </div>

          <button
            onClick={startBoot}
            className="w-full cyber-btn py-3.5 px-6 font-bold text-sm tracking-widest rounded flex items-center justify-center gap-3"
          >
            <Radio className="w-4 h-4 text-cyber-cyan animate-pulse" />
            INITIALIZE QUANTUM LINK
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020205] transition-all duration-1000 ease-in-out px-4 ${
        fadeBoot ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 scanline-grid pointer-events-none opacity-40" />
      <div className="cyber-scanner animate-scanline opacity-20" />

      <div className="max-w-2xl w-full flex flex-col space-y-4">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-cyber-cyan/20 pb-2">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span className="font-mono text-xs text-cyber-cyan tracking-wider font-bold">
              ANSHIKA_OS_BOOT_DIAGNOSTIC
            </span>
          </div>
          <span className="font-mono text-[10px] text-cyber-cyan/40">
            CONNECTIVITY: 100GBPS_QUANTUM
          </span>
        </div>

        {/* Terminal Text Area */}
        <div 
          id="boot-terminal-log"
          className="w-full h-80 bg-space-navy/55 border border-cyber-cyan/15 rounded-lg p-6 font-mono text-xs space-y-2 overflow-y-auto shadow-inner"
        >
          {logs.map((log, index) => {
            const isSuccess = log.includes('OK') || log.includes('ONLINE') || log.includes('AUTHORIZED') || log.includes('VERIFIED');
            const isWarning = log.includes('WARNING');
            const isAccess = log.includes('ACCESS GRANTED');

            let textColor = 'text-cyan-400/90';
            if (isSuccess) textColor = 'text-emerald-400 font-medium';
            if (isWarning) textColor = 'text-amber-400 font-bold';
            if (isAccess) textColor = 'text-white text-base font-black tracking-widest text-glow-cyan py-2 flex items-center justify-center';

            return (
              <div key={index} className={`flex items-start ${textColor}`}>
                {!isAccess && <ChevronRight className="w-3.5 h-3.5 mr-1.5 shrink-0 text-cyber-cyan/40 mt-0.5" />}
                <span>{log}</span>
              </div>
            );
          })}
          {!showAccessGranted && (
            <div className="flex items-center text-cyber-cyan animate-pulse">
              <span className="inline-block w-2 h-4 bg-cyber-cyan ml-1 animate-flicker" />
            </div>
          )}
        </div>

        {/* Loading Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-cyber-cyan/60 tracking-widest">
            <span>MAIN TELEMETRY SYNCHRONIZATION</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-space-navy/80 rounded border border-cyber-cyan/10 overflow-hidden relative shadow-[0_0_10px_rgba(0,102,255,0.05)]">
            <div 
              className="h-full bg-gradient-to-r from-cyber-blue to-cyber-cyan transition-all duration-100 ease-out shadow-[0_0_12px_rgba(0,240,255,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
