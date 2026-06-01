'use client';

import React, { useEffect, useState } from 'react';
import HolographicGlobe from './HolographicGlobe';
import PersonnelFile from './modules/PersonnelFile';
import MissionArchive from './modules/MissionArchive';
import TechnologyLab from './modules/TechnologyLab';
import CareerTimeline from './modules/CareerTimeline';
import CommunicationTerminal from './modules/CommunicationTerminal';
import { sound } from '@/utils/sound';
import { Volume2, VolumeX, ShieldAlert, Cpu, Activity, Clock, Server, Monitor } from 'lucide-react';

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState('');
  const [cpuLoad, setCpuLoad] = useState(28);
  const [reactorTemp, setReactorTemp] = useState(42.5);
  const [muted, setMuted] = useState(false);

  // Update dynamic telemetry variables in real time
  useEffect(() => {
    setMuted(sound.getIsMuted());

    const updateClock = () => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };

    updateClock();
    const clockInterval = setInterval(updateClock, 1000);

    const telemetryInterval = setInterval(() => {
      // Simulate active computer system flux
      setCpuLoad(Math.floor(25 + Math.random() * 15));
      setReactorTemp(Number((40 + Math.random() * 5).toFixed(1)));
    }, 4000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(telemetryInterval);
    };
  }, []);

  const toggleMute = () => {
    const isMuted = sound.toggleMute();
    setMuted(isMuted);
    sound.playClick();
  };

  const openModule = (modName: string) => {
    sound.playClick();
    sound.playScan();
    setActiveModule(modName);
  };

  const closeModule = () => {
    sound.playClick();
    setActiveModule(null);
  };

  const handleHover = () => {
    sound.playHover();
  };

  return (
    <div className="min-h-screen space-container scanline-grid crt-reflection text-white font-sans overflow-y-auto pb-12 flex flex-col">
      {/* Dynamic scanlines & holographic grid background overlay */}
      <div className="absolute inset-0 bg-[#020205] -z-20" />
      <div className="absolute inset-0 hologram-grid-bg opacity-15 -z-10 pointer-events-none" />
      <div className="cyber-scanner animate-scanline opacity-10" />

      {/* 🚀 Cockpit Header HUD */}
      <header className="w-full border-b border-cyber-cyan/15 bg-space-black/80 backdrop-filter backdrop-blur-md px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 sticky top-0 z-30 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
        {/* Left Stats: App Logo & System Processors */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse glow-cyan" />
            <h1 className="font-orbitron text-lg font-black tracking-widest text-glow-cyan animate-flicker">
              ANSHIKA OS
            </h1>
          </div>
          <div className="hidden sm:flex items-center space-x-2.5 border-l border-cyber-cyan/20 pl-4 font-mono text-[9px] text-slate-400">
            <span className="flex items-center"><Activity className="w-3.5 h-3.5 mr-1 text-cyber-cyan animate-pulse" /> NETWORK: STABLE [100GBPS]</span>
            <span className="flex items-center"><Server className="w-3.5 h-3.5 mr-1 text-cyber-blue" /> CORE: ACTIVE [4 REACTOR COMPILERS]</span>
          </div>
        </div>

        {/* Right Stats: Live Telemetry Feeds */}
        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[10px]">
          <div className="flex items-center space-x-1.5 bg-space-navy/55 border border-cyber-cyan/10 rounded px-2.5 py-1">
            <Clock className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span className="text-slate-400 tracking-wider">TIME:</span>
            <span className="text-white font-bold">{currentTime || '17:22:09'}</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-space-navy/55 border border-cyber-cyan/10 rounded px-2.5 py-1">
            <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="text-slate-400">CPU LOAD:</span>
            <span className="text-white font-bold">{cpuLoad}%</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-space-navy/55 border border-cyber-cyan/10 rounded px-2.5 py-1">
            <ShieldAlert className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="text-slate-400">TEMP:</span>
            <span className="text-white font-bold">{reactorTemp}°C</span>
          </div>

          {/* Sound Mute Switch */}
          <button
            onClick={toggleMute}
            onMouseEnter={handleHover}
            className={`flex items-center space-x-1 border px-3 py-1 rounded transition-all duration-300 font-bold cursor-pointer text-[9px] tracking-widest ${
              muted 
                ? 'border-cyber-red/30 bg-cyber-red/5 text-cyber-red hover:bg-cyber-red/15' 
                : 'border-cyber-cyan/30 bg-cyber-cyan/5 text-cyber-cyan hover:bg-cyber-cyan/15'
            }`}
          >
            {muted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>AUDIO_MUTED</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                <span>AUDIO_LIVE</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* 🌌 Cockpit Grid Layout */}
      <main className="max-w-7xl w-full mx-auto px-6 mt-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative">
        
        {/* LEFT COLUMN: Classified Biometrics (Personnel File) (Always visible/grounded) */}
        <section className="col-span-1 lg:col-span-4 flex flex-col justify-between">
          <div className="cyber-panel cyber-corners p-5 bg-space-black/85 rounded-lg border-cyan-500/10 h-full flex flex-col space-y-4 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
            <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
            
            <div className="flex-1 overflow-y-auto">
              <PersonnelFile />
            </div>

            {/* Sidebar Active Terminal Processes */}
            <div className="border-t border-cyber-cyan/15 pt-4 font-mono text-[9px] text-slate-500 space-y-1 bg-space-navy/20 p-3 rounded">
              <span className="text-cyber-cyan/60 block font-bold tracking-widest">[ACTIVE PROCESSES LOG]:</span>
              <div className="flex justify-between items-center text-[8px]">
                <span>» RENDERER_STARS.EXE</span>
                <span className="text-emerald-400 font-bold">60FPS // OK</span>
              </div>
              <div className="flex justify-between items-center text-[8px]">
                <span>» SATELLITE_LINK.SYS</span>
                <span className="text-emerald-400 font-bold">STABLE // OK</span>
              </div>
              <div className="flex justify-between items-center text-[8px]">
                <span>» QUANTUM_CORE_MEM.DAT</span>
                <span className="text-emerald-400 font-bold">256MB // NOMINAL</span>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Unified Globe Cockpit / Expanded Console Screen */}
        <section className="col-span-1 lg:col-span-8 flex flex-col items-stretch relative min-h-[500px]">
          
          {/* DEFAULT STATE: Glowing Holographic Globe in Background & Floating Navs */}
          {!activeModule ? (
            <div className="cyber-panel cyber-corners bg-space-black/75 rounded-lg border-cyan-500/10 flex-1 flex flex-col justify-between p-6 relative overflow-hidden shadow-[0_0_25px_rgba(0,0,0,0.5)]">
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              
              <div className="absolute inset-0 scanline-grid opacity-10 pointer-events-none" />
              
              {/* Spinning circular technical background radar frame behind globe */}
              <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-80 h-80 rounded-full border border-cyber-blue/15 border-dashed animate-orbit-cw" />
                <div className="absolute w-[360px] h-[360px] rounded-full border border-cyber-cyan/10 animate-orbit-ccw" />
              </div>

              {/* The Globe Canvas layer */}
              <div className="absolute inset-0 z-0 pointer-events-auto">
                <HolographicGlobe />
              </div>

              {/* Core Space Station Title Overlay (Centered top) */}
              <div className="text-center mt-4 space-y-1 relative z-10 pointer-events-none max-w-md mx-auto">
                <div className="inline-flex items-center space-x-1.5 bg-cyber-cyan/5 border border-cyber-cyan/20 px-3 py-0.5 rounded font-mono text-[9px] text-cyber-cyan tracking-widest uppercase">
                  <Monitor className="w-3 h-3 text-cyber-cyan" />
                  <span>DEEP SPACE AI COMMAND SPACE</span>
                </div>
                <h2 className="font-orbitron text-3xl font-black text-white text-glow-cyan tracking-widest leading-none pt-2">
                  ANSHIKA OS
                </h2>
                <h3 className="font-orbitron text-xs text-cyber-cyan font-bold tracking-widest uppercase pb-1">
                  AI Developer & Full Stack Developer
                </h3>
                <p className="font-mono text-[11px] text-slate-400 tracking-wide leading-relaxed pt-1.5 px-4">
                  Building intelligent systems and practical software solutions through AI, machine learning pipelines, and full-stack web architectures.
                </p>
              </div>

              {/* Floating Orbiting Command Navigation Buttons (Interactive pods) */}
              <div className="grid grid-cols-2 gap-4 max-w-lg w-full mx-auto mb-4 relative z-10">
                {/* Mission Archive */}
                <button
                  onClick={() => openModule('mission')}
                  onMouseEnter={handleHover}
                  className="cyber-panel cyber-corners p-4 bg-space-black/90 rounded text-center group border-cyan-500/10 hover:border-cyber-cyan/50 hover:scale-[1.03] cursor-pointer"
                >
                  <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '5px', height: '5px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
                  <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block mb-1">DECRYPT SECTOR 01</span>
                  <h4 className="font-orbitron text-xs font-bold text-white group-hover:text-cyber-cyan text-glow-cyan tracking-widest uppercase">
                    📁 Mission Archive
                  </h4>
                </button>

                {/* Technology Lab */}
                <button
                  onClick={() => openModule('lab')}
                  onMouseEnter={handleHover}
                  className="cyber-panel cyber-corners p-4 bg-space-black/90 rounded text-center group border-cyan-500/10 hover:border-cyber-cyan/50 hover:scale-[1.03] cursor-pointer"
                >
                  <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '5px', height: '5px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
                  <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block mb-1">ACCELERATE CORE 02</span>
                  <h4 className="font-orbitron text-xs font-bold text-white group-hover:text-cyber-cyan text-glow-cyan tracking-widest uppercase">
                    🧪 Technology Lab
                  </h4>
                </button>

                {/* Career Timeline */}
                <button
                  onClick={() => openModule('timeline')}
                  onMouseEnter={handleHover}
                  className="cyber-panel cyber-corners p-4 bg-space-black/90 rounded text-center group border-cyan-500/10 hover:border-cyber-cyan/50 hover:scale-[1.03] cursor-pointer"
                >
                  <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '5px', height: '5px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
                  <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block mb-1">CALIBRATE FLIGHT 03</span>
                  <h4 className="font-orbitron text-xs font-bold text-white group-hover:text-cyber-cyan text-glow-cyan tracking-widest uppercase">
                    📡 Career Timeline
                  </h4>
                </button>

                {/* Communication Terminal */}
                <button
                  onClick={() => openModule('comm')}
                  onMouseEnter={handleHover}
                  className="cyber-panel cyber-corners p-4 bg-space-black/90 rounded text-center group border-cyan-500/10 hover:border-cyber-cyan/50 hover:scale-[1.03] cursor-pointer"
                >
                  <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '5px', height: '5px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
                  <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block mb-1">ROUTE TRANSMISSION 04</span>
                  <h4 className="font-orbitron text-xs font-bold text-white group-hover:text-cyber-cyan text-glow-cyan tracking-widest uppercase">
                    💬 Comm Terminal
                  </h4>
                </button>
              </div>

              {/* Dynamic bottom telemetry footer */}
              <div className="w-full flex justify-between font-mono text-[8px] text-slate-500 border-t border-cyber-cyan/10 pt-3 z-10 pointer-events-none">
                <span>ORBIT_ALTITUDE: 35,786 KM (GEOSTATIONARY)</span>
                <span>STATUS: SHIELD_DAMPENERS_100%</span>
                <span>SYS_GRID: SECURE // SEC: DEEP_SPACE_COCKPIT</span>
              </div>
            </div>
          ) : (
            /* ACTIVE MODULE CONSOLE PORT EXPANSION STATE */
            <div className="cyber-panel cyber-corners bg-space-black/95 rounded-lg border-cyber-cyan/35 flex-1 flex flex-col justify-between p-6 relative overflow-hidden shadow-[0_0_40px_rgba(0,102,255,0.25)] z-10 animate-flicker">
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '8px 0 0 8px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6, transform: 'rotate(90deg)' }} />
              
              <div className="absolute inset-0 scanline-grid opacity-15 pointer-events-none" />
              <div className="cyber-scanner animate-scanline opacity-10" />

              {/* Back / Close button for modular logs */}
              <button 
                onClick={closeModule}
                onMouseEnter={handleHover}
                className="absolute top-5 right-5 font-mono text-[10px] text-cyber-cyan bg-cyber-cyan/5 border border-cyber-cyan/35 px-4 py-1.5 rounded hover:bg-cyber-cyan/20 active:scale-[0.97] transition-all cursor-pointer tracking-widest font-bold z-20"
              >
                [ CLOSE CONSOLE ]
              </button>

              {/* Active Component Loader */}
              <div className="flex-1 overflow-y-auto pr-2 mt-8 z-10">
                {activeModule === 'mission' && <MissionArchive />}
                {activeModule === 'lab' && <TechnologyLab />}
                {activeModule === 'timeline' && <CareerTimeline />}
                {activeModule === 'comm' && <CommunicationTerminal />}
              </div>

              {/* Dynamic bottom telemetry footer inside open console */}
              <div className="w-full flex justify-between font-mono text-[8px] text-slate-500 border-t border-cyber-cyan/10 pt-3 mt-4 z-10 pointer-events-none">
                <span>ACTIVE_CON_STREAM // COMPILER: SpringBoot+NextJS</span>
                <button 
                  onClick={closeModule}
                  className="text-cyber-cyan hover:underline pointer-events-auto"
                >
                  DISCONNECT CONSOLE LINK
                </button>
                <span>SYS_GRID: ACTIVE // SEC: CORE_EXPANSION</span>
              </div>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}
