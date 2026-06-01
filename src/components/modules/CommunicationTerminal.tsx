'use client';

import React, { useState } from 'react';
import { Mail, Phone, Send, Terminal, ShieldCheck, RefreshCw } from 'lucide-react';
import { sound } from '@/utils/sound';
import confetti from 'canvas-confetti';

export default function CommunicationTerminal() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [transmitting, setTransmitting] = useState(false);
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = () => {
    sound.playHover();
  };

  const transmitTelemetry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      sound.playAlert();
      alert('TELEMETRY INCORRECT: Please populate all transceiver coordinates.');
      return;
    }

    setTransmitting(true);
    setCompleted(false);
    setTransmissionLogs([]);
    sound.playClick();

    // Simulated terminal transmission steps
    const steps = [
      { text: '> INITIALIZING TRANSCEIVER SATELLITE... [OK]', delay: 400 },
      { text: '> RESOLVING PLANETARY COORDINATES (EARTH)... [FOUND]', delay: 600 },
      { text: '> PACKETING TELEMETRY PAYLOAD... [COMPILING]', delay: 500 },
      { text: `> SENDER: ${formData.name.toUpperCase()} <${formData.email.toUpperCase()}>`, delay: 300 },
      { text: '> ROUTING TRANSMISSION THROUGH DEEP SPACE ANTENNAS...', delay: 700 },
      { text: '> BROADCASTING ENCRYPTED FREQUENCY... [OK]', delay: 600 },
      { text: '> TELEMETRY HANDSHAKE WITH SATELLITE CORE SECURED.', delay: 400 },
      { text: '> UPLOADING TRANSMISSION REPORT TO ANSHIKA PANDEY...', delay: 500 },
      { text: '> SUCCESS: TELEMETRY TRANSMISSION SECURELY LOGGED!', delay: 300 },
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => {
        setTimeout(() => {
          setTransmissionLogs((prev) => [...prev, steps[i].text]);
          
          if (steps[i].text.includes('SUCCESS')) {
            sound.playTransmission();
          } else {
            sound.playDiagBeep(1500 + i * 100, 0.05, 0.015);
          }
          resolve(true);
        }, steps[i].delay);
      });
    }

    // Trigger glowing digital confetti celebration for premium wow effect
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.8 },
      colors: ['#00f0ff', '#0066ff', '#8b5cf6', '#ffffff'],
    });

    setTransmitting(false);
    setCompleted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const resetTerminal = () => {
    sound.playClick();
    setCompleted(false);
    setTransmissionLogs([]);
  };

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Module Title */}
      <div className="cyber-header-tag pb-2 mb-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-cyber-cyan" />
          <span className="text-white text-base tracking-widest uppercase font-bold">
            COMMUNICATION TERMINAL // SECURE_TRANSCEIVER
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyber-cyan/50 tracking-wider">
          LINK: READY
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Digital Coordinate Beacons Links (left side) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-around space-y-4">
          <div className="bg-space-navy/55 border border-cyber-cyan/15 rounded p-4 mb-2">
            <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block mb-1">
              SYSTEM COORDINATES (BEACONS):
            </span>
            <p className="font-mono text-[11px] text-slate-400">
              CLICK SECURE CHANNELS BELOW TO CONNECT DIRECTLY TO NEURAL BEACONS OR OUTREACH REGISTERS.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email Beacon */}
            <a 
              href="mailto:pandeyanshika781@gmail.com" 
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="cyber-panel cyber-corners p-4 bg-space-black/75 rounded flex flex-col justify-between border-cyan-500/10 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              <Mail className="w-6 h-6 text-cyber-cyan mb-3 animate-pulse" />
              <div>
                <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block">EMAIL CORE:</span>
                <span className="font-mono text-xs text-white font-bold block truncate">pandeyanshika781@gmail.com</span>
              </div>
            </a>

            {/* Phone Beacon */}
            <a 
              href="tel:+917037035262" 
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="cyber-panel cyber-corners p-4 bg-space-black/75 rounded flex flex-col justify-between border-cyan-500/10 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              <Phone className="w-6 h-6 text-cyber-cyan mb-3 animate-pulse" />
              <div>
                <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block">COMM LINE:</span>
                <span className="font-mono text-xs text-white font-bold block">+91 7037035262</span>
              </div>
            </a>

            {/* LinkedIn Beacon */}
            <a 
              href="https://www.linkedin.com/in/anshika-pandey-238a52289/" 
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="cyber-panel cyber-corners p-4 bg-space-black/75 rounded flex flex-col justify-between border-cyan-500/10 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              <svg className="w-6 h-6 text-cyber-cyan mb-3 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <div>
                <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block">LINKEDIN BRIDGE:</span>
                <span className="font-mono text-xs text-white font-bold block">anshika-pandey</span>
              </div>
            </a>

            {/* GitHub Beacon */}
            <a 
              href="https://github.com/ansh1kaa" 
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="cyber-panel cyber-corners p-4 bg-space-black/75 rounded flex flex-col justify-between border-cyan-500/10 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
              <svg className="w-6 h-6 text-cyber-cyan mb-3 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              <div>
                <span className="font-mono text-[8px] text-cyber-cyan/55 tracking-wider block">GITHUB CODEPORTS:</span>
                <span className="font-mono text-xs text-white font-bold block">ansh1kaa</span>
              </div>
            </a>
          </div>
        </div>

        {/* Telemetry Transmitter Console Form (right side) */}
        <div className="col-span-1 lg:col-span-7 cyber-panel cyber-corners p-6 bg-space-black/90 rounded-lg border-cyan-500/15 flex flex-col justify-between relative overflow-hidden">
          <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '8px 0 0 8px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6, transform: 'rotate(90deg)' }} />
          
          <div className="absolute inset-0 scanline-grid opacity-20 pointer-events-none" />
          <div className="cyber-scanner animate-scanline opacity-10" />

          {/* Core Telemetry Input Form */}
          {!transmitting && !completed && (
            <form onSubmit={transmitTelemetry} className="space-y-4">
              <span className="font-mono text-[9px] text-cyber-cyan/70 tracking-widest font-bold block mb-1">
                [INTERSTELLAR TRANSCEIVER PORT]:
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-slate-500 uppercase block">Sender Identity Name:</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    placeholder="ENTER IDENTITY..."
                    className="w-full cyber-input text-xs px-3.5 py-2.5 rounded"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-slate-500 uppercase block">Transmission Target Email:</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    placeholder="ENTER CHANNELS..."
                    className="w-full cyber-input text-xs px-3.5 py-2.5 rounded"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[9px] text-slate-500 uppercase block">Transmission Message Telemetry:</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  rows={4}
                  placeholder="POPULATE TELEMETRY PACKET LOG..."
                  className="w-full cyber-input text-xs px-3.5 py-2.5 rounded resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full cyber-btn py-3.5 font-bold text-xs tracking-widest rounded flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                SEND TRANSMISSION SECURELY
              </button>
            </form>
          )}

          {/* Scanning / Transmitting Animation Logs */}
          {transmitting && (
            <div className="flex-1 flex flex-col justify-center py-6 space-y-4">
              <div className="flex items-center space-x-3 text-cyber-cyan animate-pulse justify-center">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span className="font-orbitron text-xs font-bold tracking-widest">TRANSMITTING TELEMETRY DATAFEED...</span>
              </div>
              <div className="w-full h-1 bg-space-navy border border-cyber-cyan/15 rounded overflow-hidden">
                <div className="h-full bg-cyber-cyan animate-pulse w-4/5" />
              </div>
              <div className="bg-space-navy/55 border border-cyber-cyan/15 rounded p-4 font-mono text-[10px] space-y-1 max-h-40 overflow-y-auto">
                {transmissionLogs.map((log, idx) => (
                  <div key={idx} className="text-cyan-400">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Transmission Success Screen */}
          {completed && (
            <div className="flex-1 flex flex-col justify-center items-center text-center py-6 space-y-6 z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/5 border border-emerald-500/30 flex items-center justify-center glow-cyan mb-2 animate-bounce">
                <ShieldCheck className="w-9 h-9 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h3 className="font-orbitron text-base font-bold text-white tracking-widest">TRANSMISSION LOAD SUCCESSFUL</h3>
                <p className="font-mono text-[10px] text-slate-400 max-w-sm">
                  YOUR PACKETS WERE PROPERLY ROUTED THROUGH THE DEEP SPACE SATELLITE NETWORK. ANSHIKA PANDEY WILL LOG YOUR TELEMETRY SHORTLY.
                </p>
              </div>

              <div className="w-full bg-space-navy/55 border border-cyber-cyan/15 rounded p-4 text-left max-h-36 overflow-y-auto">
                <span className="font-mono text-[8px] text-slate-500 block mb-1">TRANSMISSION DUMP LOG:</span>
                {transmissionLogs.map((log, idx) => (
                  <div key={idx} className="font-mono text-[9px] text-emerald-400 leading-snug">
                    {log}
                  </div>
                ))}
              </div>

              <button
                onClick={resetTerminal}
                className="cyber-btn py-2 px-6 font-bold text-[10px] tracking-wider rounded cursor-pointer"
              >
                BOOT TRANSCEIVER RE-LINK
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
