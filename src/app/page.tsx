'use client';

import React, { useState } from 'react';
import SpaceBackground from '@/components/SpaceBackground';
import BootSequence from '@/components/BootSequence';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="relative min-h-screen w-full select-none overflow-hidden bg-[#020205]">
      {/* 🌌 Twinkling Starfield and Space Grid (Persistent across states) */}
      <SpaceBackground />

      {/* 🖥️ Immersive Active Module */}
      {!booted ? (
        <BootSequence onComplete={() => setBooted(true)} />
      ) : (
        <Dashboard />
      )}
    </div>
  );
}
