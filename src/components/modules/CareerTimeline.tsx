'use client';

import React, { useState } from 'react';
import { Compass, Calendar, MapPin, Award, Rocket, CheckCircle2, ChevronRight } from 'lucide-react';
import { sound } from '@/utils/sound';

interface Station {
  id: string;
  stationName: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  coordinates: string;
  telemetryLog: string[];
  reactorCapacity: string;
  dangerRating: 'NOMINAL' | 'ELEVATED' | 'CRITICAL';
}

const STATIONS: Station[] = [
  {
    id: 'sales',
    stationName: 'STATION ALPHA // FLIGHT-PATH 4',
    role: 'Sales Executive',
    company: 'Outreach & Growth Ops',
    duration: 'Aug - Sep 2025',
    location: 'Remote Outreach Sector',
    coordinates: 'TRANSIT: S-102.5 // SEC: GAMMA',
    telemetryLog: [
      'Engineered strategic communications pipelines targeting outreach opportunities.',
      'Secured customer metrics, logging a 15% increase in acquisition telemetry ratios.',
      'Operated active CRM logs, cataloging customer interactions and lead scoring indices.',
      'Presented technical solutions to stakeholders, bridging technological architectures and business utilities.'
    ],
    reactorCapacity: '82%',
    dangerRating: 'NOMINAL'
  },
  {
    id: 'data-scientist',
    stationName: 'STATION BETA // DATA-CORE RECEPTOR',
    role: 'Data Scientist Intern',
    company: 'Analytical Intelligence Labs',
    duration: 'Jul - Aug 2024',
    location: 'ITM Research Core',
    coordinates: 'TRANSIT: D-88.12 // SEC: DATAFLOW',
    telemetryLog: [
      'Compiled, cleaned, and normalized structured telemetry arrays using Pandas & NumPy.',
      'Engineered classification and regression algorithms in Scikit-learn for predictional analysis.',
      'Analyzed system correlations to predict seasonal fluctuations with 92% model accuracy.',
      'Synthesized data-centric dashboards, generating dynamic interactive charts in Jupyter Notebooks.'
    ],
    reactorCapacity: '95%',
    dangerRating: 'NOMINAL'
  },
  {
    id: 'web-dev',
    stationName: 'STATION GAMMA // SECTOR WEB-OPS',
    role: 'Web Developer Intern',
    company: 'Tech Integrations Core',
    duration: 'Jun - Jul 2024',
    location: 'Gwalior Development Wing',
    coordinates: 'TRANSIT: W-44.5 // SEC: MAIN-GRID',
    telemetryLog: [
      'Architected user-facing terminal panels using custom HTML5, CSS3, and React nodes.',
      'Integrated RESTful endpoint bridges to feed remote server datasets into client matrices.',
      'Optimized CSS rendering pipelines to guarantee 60fps rendering speeds across portable devices.',
      'Conducted debugging procedures using Postman, resolving API latency issues by 20%.'
    ],
    reactorCapacity: '89%',
    dangerRating: 'NOMINAL'
  },
  {
    id: 'pr-leader',
    stationName: 'STATION DELTA // SECTOR CAPTAIN',
    role: 'PR Leader',
    company: 'Communications & Leadership Wing',
    duration: '2023 - Present',
    location: 'University Outreach Core',
    coordinates: 'TRANSIT: C-01.0 // SEC: HEADQUARTERS',
    telemetryLog: [
      'Orchestrated large-scale leadership campaigns, driving collaborative operations for 100+ attendees.',
      'Structured public relations strategies, expanding institutional outreach bandwidth.',
      'Managed conflict resolution protocols, ensuring nominal system harmony and alignment.',
      'Facilitated inter-departmental telemetry bridges, scheduling timelines and securing deliverables.'
    ],
    reactorCapacity: '98%',
    dangerRating: 'NOMINAL'
  }
];

export default function CareerTimeline() {
  const [activeStation, setActiveStation] = useState<Station>(STATIONS[3]); // Default PR Leader

  const selectStation = (station: Station) => {
    sound.playClick();
    sound.playScan();
    setActiveStation(station);
  };

  const handleMouseEnter = () => {
    sound.playHover();
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Module Title */}
      <div className="cyber-header-tag pb-2 mb-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Compass className="w-5 h-5 text-cyber-cyan" />
          <span className="text-white text-base tracking-widest uppercase font-bold">
            CAREER TIMELINE // STELLAR TRANSIT ROUTE
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyber-cyan/50 tracking-wider">
          NAVIGATION: TRACKED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Transit Checkpoint Flight Route Map (left side) */}
        <div className="col-span-1 lg:col-span-6 cyber-panel cyber-corners p-5 bg-space-black/75 rounded flex flex-col justify-between border-cyan-500/10 relative overflow-hidden">
          <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
          
          <div className="absolute inset-0 scanline-grid opacity-15 pointer-events-none" />
          <div className="cyber-scanner animate-scanline opacity-10" />

          <div className="mb-4">
            <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block mb-1">
              STELLAR TRANSIT ROUTE LOGS:
            </span>
            <p className="font-mono text-[11px] text-slate-400">
              ENGAGE INDIVIDUAL CHRONOLOGICAL STATIONS ALONG THE TRAJECTORY VECTOR TO DECRYPT COMPLETED FLIGHT DATA RECORDERS.
            </p>
          </div>

          {/* Dotted diagonal space route timeline */}
          <div className="relative pl-8 pr-4 py-6 space-y-8 flex-1 flex flex-col justify-around">
            {/* The Flight Path Dotted Vector Line */}
            <div className="absolute top-8 bottom-8 left-[45px] w-0.5 border-l border-dashed border-cyber-cyan/30 pointer-events-none" />

            {STATIONS.map((station) => {
              const isSelected = activeStation.id === station.id;
              
              return (
                <div 
                  key={station.id}
                  onClick={() => selectStation(station)}
                  onMouseEnter={handleMouseEnter}
                  className="flex items-center space-x-5 cursor-pointer relative z-10 group"
                >
                  {/* Timeline Station glowing dot */}
                  <div className="flex items-center justify-center shrink-0">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 relative ${
                      isSelected 
                        ? 'border-cyber-cyan bg-cyber-cyan/15 shadow-[0_0_12px_rgba(0,240,255,0.45)]' 
                        : 'border-cyber-cyan/20 bg-space-black group-hover:border-cyber-cyan/60'
                    }`}>
                      {isSelected ? (
                        <Rocket className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/45 group-hover:bg-cyber-cyan" />
                      )}
                      
                      {/* Interactive Radar Ring for Selected */}
                      {isSelected && (
                        <div className="absolute inset-0 rounded-full border border-cyber-cyan animate-ping pointer-events-none opacity-40" style={{ animationDuration: '2s' }} />
                      )}
                    </div>
                  </div>

                  {/* Telemetry data box for row */}
                  <div className={`flex-1 transition-all duration-300 ${
                    isSelected ? 'translate-x-2' : ''
                  }`}>
                    <span className="font-mono text-[9px] text-cyber-cyan block tracking-widest">{station.duration}</span>
                    <h4 className={`font-orbitron text-xs font-bold transition-colors tracking-wide leading-tight ${
                      isSelected ? 'text-cyber-cyan text-glow-cyan' : 'text-white/80 group-hover:text-white'
                    }`}>
                      {station.role}
                    </h4>
                    <span className="font-mono text-[9px] text-slate-500 tracking-wider">
                      {station.company}
                    </span>
                  </div>

                  <span className="font-mono text-[9px] font-bold text-cyber-cyan/45 opacity-0 group-hover:opacity-100 transition-opacity">
                    [ENGAGE]
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Station Telemetry Hologram Readout (right side) */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-between">
          <div className="cyber-panel cyber-corners p-6 bg-space-black/90 rounded-lg flex-1 border-cyan-500/15 flex flex-col justify-between space-y-4">
            <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '8px 0 0 8px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6, transform: 'rotate(90deg)' }} />
            
            <div className="space-y-4">
              {/* Telemetry Header */}
              <div className="border-b border-cyber-cyan/20 pb-3.5 space-y-1">
                <div className="flex items-center justify-between font-mono text-[8px] text-cyber-cyan">
                  <span>{activeStation.stationName}</span>
                  <span className="flex items-center text-emerald-400 font-bold"><CheckCircle2 className="w-2.5 h-2.5 mr-1" /> CORE SYNCHRONIZED</span>
                </div>
                <h3 className="font-orbitron text-base font-black text-white text-glow-cyan tracking-wider">
                  {activeStation.role.toUpperCase()}
                </h3>
                <div className="flex items-center justify-between font-mono text-[9px] text-slate-500">
                  <span className="flex items-center"><Calendar className="w-3 h-3 mr-1 text-cyber-cyan" /> {activeStation.duration}</span>
                  <span className="flex items-center"><MapPin className="w-3 h-3 mr-1 text-cyber-cyan" /> {activeStation.location}</span>
                </div>
              </div>

              {/* Telemetry Log list */}
              <div className="space-y-3">
                <span className="font-mono text-[9px] text-cyber-cyan/70 tracking-widest font-bold block">
                  [TELEMETRY_LOG // SUB-ENGINES WORK]:
                </span>
                <div className="font-mono text-xs text-slate-300 space-y-2.5 pl-1">
                  {activeStation.telemetryLog.map((log, idx) => (
                    <div key={idx} className="flex items-start leading-relaxed text-[11px]">
                      <span className="text-cyber-cyan mr-2 font-bold select-none mt-0.5">»</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Diagnostic bar */}
            <div className="border-t border-cyber-cyan/15 pt-4 grid grid-cols-2 gap-4 font-mono text-[9px] text-slate-500">
              <div className="bg-space-navy/55 border border-cyber-cyan/10 rounded p-2">
                <span className="block text-[8px] text-cyber-cyan/50 tracking-wider">REACTOR CORE CAPACITY:</span>
                <span className="text-xs text-white font-bold block pt-0.5">{activeStation.reactorCapacity}</span>
                <div className="w-full h-1 bg-space-black border border-cyber-cyan/10 rounded mt-1.5 overflow-hidden">
                  <div className="h-full bg-cyber-cyan" style={{ width: activeStation.reactorCapacity }} />
                </div>
              </div>

              <div className="bg-space-navy/55 border border-cyber-cyan/10 rounded p-2">
                <span className="block text-[8px] text-cyber-cyan/50 tracking-wider">SYSTEM STABILITY:</span>
                <span className="text-xs text-emerald-400 font-bold block pt-0.5">{activeStation.dangerRating}</span>
                <div className="w-full h-1 bg-space-black border border-cyber-cyan/10 rounded mt-1.5 overflow-hidden">
                  <div className="h-full bg-emerald-400" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
