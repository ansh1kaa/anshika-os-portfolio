'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Archive, ShieldAlert, Cpu, Sparkles, X, ChevronRight } from 'lucide-react';
import { sound } from '@/utils/sound';

interface Mission {
  id: string;
  number: string;
  name: string;
  sector: string;
  status: 'SUCCESS' | 'ACTIVE';
  overview: string;
  technologies: string[];
  features: string[];
  challenges: string;
  learnings: string;
  coordinates: string;
}

const MISSIONS: Mission[] = [
  {
    id: 'crm',
    number: 'MISSION 01',
    name: 'CRM System',
    sector: 'ENTERPRISE OPERATIONS',
    status: 'SUCCESS',
    overview: 'A robust, cyber-enhanced Customer Relationship Management system designed to seamlessly catalog operations, automate workflows, and synchronize client telemetry across complex server nodes.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React', 'Tailwind CSS'],
    features: [
      'Comprehensive profile index logging client operations.',
      'Secured node authentication (JWT encryption matrices).',
      'Automated transaction alerts and telemetry logging.',
      'Responsive operations panel for tracking reactor/client states.'
    ],
    challenges: 'Ensuring seamless synchronization of concurrent transaction logs across multi-node pipelines during peak server utilization.',
    learnings: 'Engineered advanced connection pools, transactional isolation protocols, and caching pipelines in Spring Boot to avoid core deadlocks.',
    coordinates: 'RA: 05h 35m // DEC: -05° 23′ (ORION SECTOR)'
  },
  {
    id: 'event',
    number: 'MISSION 02',
    name: 'Event Management System',
    sector: 'SCHEDULING PROTOCOLS',
    status: 'SUCCESS',
    overview: 'An advanced command operations scheduler designed to oversee, structure, and orchestrate complex orbital assemblies, ticket allocations, and real-time operations telemetry.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'MySQL', 'RESTful Endpoints'],
    features: [
      'Real-time seating coordinate allocation matrix.',
      'Dynamic ticket billing engine with digital receipts.',
      'Cyber-scheduler mapping operations with automated deadlines.',
      'Full administrative panel containing diagnostic operations.'
    ],
    challenges: 'Managing instantaneous seat mapping coordinates and preventing double-bookings when hundreds of nodes submit transmissions at once.',
    learnings: 'Implemented optimistic locking patterns on the database layers and optimized React client component re-rendering using memoized selector rings.',
    coordinates: 'RA: 18h 36m // DEC: +38° 47′ (LYRA CLOUD)'
  },
  {
    id: 'hate-speech',
    number: 'MISSION 03',
    name: 'Hate Speech Detection System',
    sector: 'NEURAL COMMUNICATIONS',
    status: 'SUCCESS',
    overview: 'A quantum neural intelligence text parser that analyzes satellite radio communications, logs anomalies, and flags digital transmissions containing high-frequency hostility or hate indicators.',
    technologies: ['Python', 'Natural Language Processing', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter'],
    features: [
      'Tokenization algorithms filtering hostile syntax anomalies.',
      'TF-IDF text feature projection matrices.',
      'Multiple trained classifiers (Random Forest, SVM, Naive Bayes).',
      'Real-time text parser logs generating dynamic safety rating.'
    ],
    challenges: 'Handling lexical ambiguities and subtle sarcasm inside unstructured digital feeds, which caused false warning logs.',
    learnings: 'Refined tokenization weights using custom corpus dictionaries and balanced classification thresholds using robust precision-recall matrices.',
    coordinates: 'RA: 19h 50m // DEC: +08° 52′ (AQUILA HUB)'
  },
  {
    id: 'watch-store',
    number: 'MISSION 04',
    name: 'Watch Store Prediction System',
    sector: 'FINANCIAL TELEMETRY',
    status: 'SUCCESS',
    overview: 'A mathematical data intelligence predictor designed to forecast planetary watch retail velocities, analyze inventory transit volumes, and predict seasonal market fluctuations.',
    technologies: ['Machine Learning Basics', 'Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Linear Regression'],
    features: [
      'Multi-variable regression models mapping sales history patterns.',
      'Automated data pruning cleaning outlier telemetry.',
      'Correlation metrics calculating seasonal trend vectors.',
      'Interactive dashboard for simulated inventory planning.'
    ],
    challenges: 'Compensating for sudden, extreme anomalies caused by planetary supply line disruptions (outliers in dataset).',
    learnings: 'Utilized robust scaling filters, L1/L2 regularization models to penalize noise, and integrated Pandas cleaning layers for dataset normalization.',
    coordinates: 'RA: 16h 41m // DEC: -48° 45′ (SCORPIUS REGION)'
  },
  {
    id: 'weather',
    number: 'MISSION 05',
    name: 'Weather Application',
    sector: 'ATMOSPHERIC SENSORS',
    status: 'SUCCESS',
    overview: 'A lightweight atmospheric scanner providing instantaneous, real-time meteorological reports, planetary climate warnings, and geographic coordinate predictions using satellite telemetry feeds.',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs', 'Postman'],
    features: [
      'Dynamic environmental weather dashboard cards changing on ambient data.',
      'Precise geolocation meteorological lookup.',
      'Interactive forecast chart displaying pressure and humidity.',
      'Quick search caching previously analyzed sectors.'
    ],
    challenges: 'Handling inconsistent response shapes and API latency failures from public climate array satellites.',
    learnings: 'Structured comprehensive fallback states, loading skeletons, and integrated Postman API testing scripts to profile payload response schemas.',
    coordinates: 'RA: 06h 45m // DEC: -16° 42′ (CANIS MAJ_A)'
  }
];

export default function MissionArchive() {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const handleMouseEnter = () => {
    sound.playHover();
  };

  const openMission = (mission: Mission) => {
    sound.playClick();
    sound.playScan();
    setSelectedMission(mission);
  };

  const closeMission = () => {
    sound.playClick();
    setSelectedMission(null);
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Module Title */}
      <div className="cyber-header-tag pb-2 mb-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Archive className="w-5 h-5 text-cyber-cyan" />
          <span className="text-white text-base tracking-widest uppercase font-bold">
            MISSION ARCHIVE // DECRYPTED_RECORDS
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyber-cyan/50 tracking-wider">
          DATABASE: SYNCHRONIZED
        </span>
      </div>

      {/* Grid of Missions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {MISSIONS.map((m) => (
          <div 
            key={m.id}
            onMouseEnter={handleMouseEnter}
            onClick={() => openMission(m)}
            className="cyber-panel cyber-corners p-5 bg-space-black/75 rounded cursor-pointer group flex flex-col justify-between space-y-4 hover:scale-[1.02] border-cyan-500/15"
          >
            {/* Sci-fi corners */}
            <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
            
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-cyber-cyan/80 tracking-widest">{m.number}</span>
                <span className="text-emerald-400 font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/5 border border-emerald-500/20">
                  {m.status}
                </span>
              </div>
              <h3 className="font-orbitron text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors tracking-wide leading-tight">
                {m.name}
              </h3>
              <p className="font-mono text-[9px] text-slate-500 tracking-wider">
                SECTOR: {m.sector}
              </p>
            </div>

            <div className="border-t border-cyber-cyan/10 pt-3 flex items-center justify-between">
              <span className="font-mono text-[9px] text-cyber-cyan group-hover:text-glow-cyan transition-all flex items-center gap-1">
                ACCESS SYSTEM REPORTS <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Holographic Dossier Expanded Modal Overlay */}
      <AnimatePresence>
        {selectedMission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-space-black/85 backdrop-filter backdrop-blur-md p-4 overflow-y-auto">
            {/* Click outside to close */}
            <div className="absolute inset-0 pointer-events-auto" onClick={closeMission} />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateY: -15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl cyber-panel cyber-corners bg-space-black/95 p-6 md:p-8 rounded-lg border-cyber-cyan/35 shadow-[0_0_60px_rgba(0,240,255,0.25)] z-10 scanline-grid relative"
            >
              {/* Interactive borders */}
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              
              <div className="cyber-scanner animate-scanline opacity-10" />

              {/* Close Button */}
              <button 
                onClick={closeMission}
                className="absolute top-5 right-5 w-8 h-8 rounded border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors z-20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Dossier Content */}
              <div className="space-y-6">
                {/* Header */}
                <div className="border-b border-cyber-cyan/20 pb-4 space-y-1 pr-8">
                  <div className="flex items-center space-x-2 text-xs font-mono text-cyber-cyan tracking-widest font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                    <span>{selectedMission.number} // TELEMETRY REPORT</span>
                  </div>
                  <h2 className="font-orbitron text-2xl font-black text-white text-glow-cyan tracking-wider">
                    {selectedMission.name}
                  </h2>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] text-slate-500">
                    <span>COORDINATES: {selectedMission.coordinates}</span>
                    <span>SECTOR: {selectedMission.sector}</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="space-y-4 font-mono text-xs">
                  {/* Overview */}
                  <div className="space-y-1.5">
                    <span className="text-cyber-cyan/70 tracking-widest font-bold block">[01] MISSION OVERVIEW:</span>
                    <p className="text-slate-300 leading-relaxed text-justify bg-space-navy/40 border border-cyber-blue/15 rounded p-3">
                      {selectedMission.overview}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-2">
                    <span className="text-cyber-cyan/70 tracking-widest font-bold block">[02] CORE ENGINES / STACK:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedMission.technologies.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="bg-cyber-cyan/10 border border-cyber-cyan/30 text-white rounded px-2.5 py-1 text-[10px] flex items-center space-x-1.5 font-bold"
                        >
                          <Cpu className="w-3 h-3 text-cyber-cyan" />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <span className="text-cyber-cyan/70 tracking-widest font-bold block">[03] PRIMARY PAYLOAD CAPABILITIES:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-1">
                      {selectedMission.features.map((f, idx) => (
                        <li key={idx} className="flex items-start text-slate-300 text-[11px] leading-snug">
                          <span className="text-cyber-cyan mr-2 shrink-0 font-bold">»</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical Hurdles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-cyber-cyan/15 pt-4">
                    <div className="space-y-1 bg-cyber-red/5 border border-cyber-red/20 rounded p-3">
                      <div className="flex items-center space-x-1.5 text-cyber-red/80 font-bold mb-1 text-[11px]">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>[04] STRUCTURAL BOTTLENECK</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed text-justify">
                        {selectedMission.challenges}
                      </p>
                    </div>

                    <div className="space-y-1 bg-cyber-green/5 border border-cyber-green/20 rounded p-3">
                      <div className="flex items-center space-x-1.5 text-cyber-green/80 font-bold mb-1 text-[11px]">
                        <Cpu className="w-3.5 h-3.5 text-cyber-green" />
                        <span>[05] SYSTEM RESOLUTION</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed text-justify">
                        {selectedMission.learnings}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="border-t border-cyber-cyan/20 pt-4 flex items-center justify-between font-mono text-[9px] text-slate-500">
                  <span>TELEMETRY_LOG: ENCRYPTED // ANSHIKA_OS</span>
                  <button 
                    onClick={closeMission}
                    className="cyber-btn py-1.5 px-4 text-[10px] rounded cursor-pointer"
                  >
                    CLOSE CORES
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
