'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Beaker, Code, Server, BrainCircuit, Wrench } from 'lucide-react';
import { sound } from '@/utils/sound';

interface Skill {
  name: string;
  category: 'programming' | 'backend' | 'ai' | 'tools';
}

const SKILLS: Skill[] = [
  // Programming
  { name: 'Java', category: 'programming' },
  { name: 'Python', category: 'programming' },
  { name: 'JavaScript', category: 'programming' },
  { name: 'HTML', category: 'programming' },
  { name: 'CSS', category: 'programming' },
  { name: 'SQL', category: 'programming' },
  // Backend
  { name: 'Spring Boot', category: 'backend' },
  { name: 'React', category: 'backend' },
  { name: 'MySQL', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  // AI & Data
  { name: 'ML Basics', category: 'ai' },
  { name: 'NLP Basics', category: 'ai' },
  { name: 'Pandas', category: 'ai' },
  { name: 'NumPy', category: 'ai' },
  { name: 'Scikit-learn', category: 'ai' },
  // Tools
  { name: 'GitHub', category: 'tools' },
  { name: 'VS Code', category: 'tools' },
  { name: 'Postman', category: 'tools' },
  { name: 'Jupyter', category: 'tools' },
];

export default function TechnologyLab() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'programming', name: 'PROGRAMMING CORES', icon: Code, color: '#00f0ff' },
    { id: 'backend', name: 'BACKEND SYSTEMS', icon: Server, color: '#0066ff' },
    { id: 'ai', name: 'AI & DATA INTEL', icon: BrainCircuit, color: '#8b5cf6' },
    { id: 'tools', name: 'STATION TOOLKITS', icon: Wrench, color: '#10b981' }
  ];

  const handleMouseEnterCategory = (catId: string) => {
    sound.playHover();
    setActiveCategory(catId);
  };

  const handleMouseLeaveCategory = () => {
    setActiveCategory(null);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angleOffset = 0;

    // Define positions of skill nodes
    const skillNodes = SKILLS.map((skill, index) => {
      // Determine orbital radii based on category
      let radius = 55;
      let orbitSpeed = 0.006;
      if (skill.category === 'backend') {
        radius = 85;
        orbitSpeed = -0.004; // Reverse direction
      } else if (skill.category === 'ai') {
        radius = 115;
        orbitSpeed = 0.0035;
      } else if (skill.category === 'tools') {
        radius = 145;
        orbitSpeed = -0.0025;
      }

      // Stagger nodes around the circle
      const baseAngle = (index * 360 / SKILLS.length) * Math.PI / 180;

      return {
        ...skill,
        radius,
        orbitSpeed,
        angle: baseAngle,
        currentX: 0,
        currentY: 0,
        size: 3.5,
        glowIntensity: 1,
      };
    });

    const updateAndDraw = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw glowing central reactor nucleus
      const nucleusRadius = 24;
      const reactorGlow = ctx.createRadialGradient(
        centerX, centerY, 2,
        centerX, centerY, nucleusRadius * 1.5
      );
      reactorGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      reactorGlow.addColorStop(0.3, 'rgba(0, 240, 255, 0.55)');
      reactorGlow.addColorStop(0.8, 'rgba(0, 102, 255, 0.15)');
      reactorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = reactorGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, nucleusRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Reactor nuclear core details (rotating tiny core brackets)
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
      ctx.lineWidth = 1;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angleOffset * 2.5);
      ctx.beginPath();
      ctx.arc(0, 0, nucleusRadius - 3, 0, Math.PI * 0.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, nucleusRadius - 3, Math.PI, Math.PI * 1.45);
      ctx.stroke();
      ctx.restore();

      // Core Nuclear Title text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = 'bold 7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AI_CORE', centerX, centerY + 2.5);

      // 2. Draw Concentric Orbital Track Rings
      const trackRadii = [55, 85, 115, 145];
      const categoriesList = ['programming', 'backend', 'ai', 'tools'];
      
      trackRadii.forEach((r, idx) => {
        const cat = categoriesList[idx];
        const isHighlighted = activeCategory === cat;
        
        ctx.strokeStyle = isHighlighted 
          ? 'rgba(0, 240, 255, 0.35)' 
          : 'rgba(0, 240, 255, 0.04)';
        ctx.lineWidth = isHighlighted ? 1.5 : 0.7;
        
        // Pulsing active effect
        if (isHighlighted) {
          ctx.setLineDash([4, 6]);
        }
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]); // Reset
      });

      // 3. Update and render Skill Nodes
      let hoveredNode: typeof skillNodes[0] | null = null;
      angleOffset += 0.01;

      skillNodes.forEach((node) => {
        // Orbit update
        node.angle += node.orbitSpeed;
        
        // Calculate Cartesian coordinates
        node.currentX = centerX + node.radius * Math.cos(node.angle);
        node.currentY = centerY + node.radius * Math.sin(node.angle);

        // Check if mouse is hovering over node
        const mouseCanvasX = mousePos.current.x;
        const mouseCanvasY = mousePos.current.y;
        const distance = Math.hypot(node.currentX - mouseCanvasX, node.currentY - mouseCanvasY);
        
        const isCatActive = activeCategory === node.category;
        const isSelected = selectedSkill === node.name;
        
        let color = '#ffffff';
        if (node.category === 'programming') color = '#00f0ff';
        else if (node.category === 'backend') color = '#0066ff';
        else if (node.category === 'ai') color = '#8b5cf6';
        else if (node.category === 'tools') color = '#10b981';

        // Check hover bounding radius
        if (distance < 12) {
          hoveredNode = node;
          node.glowIntensity = 2.5;
          node.size = 6;
        } else {
          node.glowIntensity = isCatActive || isSelected ? 2.0 : 0.8;
          node.size = isCatActive || isSelected ? 5.5 : 3.5;
        }

        // Draw laser connector line to core if highlighted/hovered
        if (hoveredNode === node || isCatActive || isSelected) {
          ctx.strokeStyle = `${color}33`;
          ctx.lineWidth = hoveredNode === node ? 1.2 : 0.6;
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(node.currentX, node.currentY);
          ctx.stroke();
        }

        // Draw skill node point glow
        ctx.shadowBlur = node.glowIntensity * 7;
        ctx.shadowColor = color;
        ctx.fillStyle = isCatActive || isSelected ? '#ffffff' : color;
        ctx.globalAlpha = isCatActive || isSelected || hoveredNode === node ? 1.0 : 0.5;
        
        ctx.beginPath();
        ctx.arc(node.currentX, node.currentY, node.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0; // reset
        ctx.globalAlpha = 1.0;

        // Draw tiny text label below nodes if highlighted/hovered
        if (isCatActive || hoveredNode === node || isSelected) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '8px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(node.name, node.currentX, node.currentY + 12);
        }
      });

      // 4. Render big HUD readout text at the center bottom if a node is hovered
      if (hoveredNode) {
        const node = hoveredNode as typeof skillNodes[0];
        
        // Draw bracket borders for text
        ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
        ctx.font = 'bold 10px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText(`[ ${node.name.toUpperCase()} ]`, centerX, centerY + radiusHUDOffset);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.font = '7px monospace';
        ctx.fillText(`SYS_NODE: ${node.category.toUpperCase()}`, centerX, centerY + radiusHUDOffset + 10);
      }

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    // Track mouse on canvas coordinates
    const mousePos = { current: { x: -1000, y: -1000 } };
    const radiusHUDOffset = 180; // Distance to render HUD text at the bottom

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      // Calculate Canvas pixels based on canvas backing dimensions
      mousePos.current.x = (e.clientX - rect.left) * (canvas.width / rect.width);
      mousePos.current.y = (e.clientY - rect.top) * (canvas.height / rect.height);

      // Track active node under hover to play subtle tick
      let hoveredAny = false;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      skillNodes.forEach((node) => {
        const distance = Math.hypot(node.currentX - mousePos.current.x, node.currentY - mousePos.current.y);
        if (distance < 12) {
          hoveredAny = true;
          if (selectedSkill !== node.name) {
            setSelectedSkill(node.name);
            sound.playHover();
          }
        }
      });

      if (!hoveredAny) {
        setSelectedSkill(null);
      }
    };

    const handleMouseLeave = () => {
      mousePos.current.x = -1000;
      mousePos.current.y = -1000;
      setSelectedSkill(null);
    };

    // Responsive Canvas Resizing within container
    const resizeCanvas = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvas.width = rect.width * 2; // high DPI backup
        canvas.height = rect.height * 2;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.scale(2, 2);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    updateAndDraw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [activeCategory, selectedSkill]);

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Module Title */}
      <div className="cyber-header-tag pb-2 mb-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Beaker className="w-5 h-5 text-cyber-cyan" />
          <span className="text-white text-base tracking-widest uppercase font-bold">
            TECHNOLOGY LAB // SKILL REACTOR
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyber-cyan/50 tracking-wider">
          REACTOR: ONLINE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Category filtering list (left side) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-center space-y-4">
          <div className="bg-space-navy/55 border border-cyber-cyan/15 rounded p-4 mb-4">
            <span className="font-mono text-[9px] text-cyber-cyan/60 tracking-wider uppercase block mb-1">
              SYSTEM COMMAND FEED:
            </span>
            <p className="font-mono text-[11px] text-slate-400 leading-relaxed">
              HOVER OVER CATEGORY PODS TO IGNITE ORBITAL ACCELERATIONS OR MOUSE-SCAN INDIVIDUAL QUANTUM SKILL CORE NODES TO EXTRACT BIO-METRICS.
            </p>
          </div>

          <div className="space-y-3.5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => handleMouseEnterCategory(cat.id)}
                  onMouseLeave={handleMouseLeaveCategory}
                  className={`cyber-panel cyber-corners p-4 bg-space-black/75 rounded cursor-pointer transition-all duration-300 flex items-center justify-between border-cyan-500/10 ${
                    isActive ? 'scale-[1.03]' : ''
                  }`}
                  style={{ borderColor: isActive ? `${cat.color}66` : 'rgba(0, 240, 255, 0.15)' }}
                >
                  <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '6px', height: '6px', borderColor: cat.color, borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
                  
                  <div className="flex items-center space-x-3.5">
                    <div 
                      className="w-9 h-9 rounded flex items-center justify-center border border-dashed text-white transition-colors"
                      style={{ 
                        backgroundColor: `${cat.color}0a`, 
                        borderColor: `${cat.color}40`,
                        color: cat.color
                      }}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-orbitron text-xs font-bold text-white tracking-wider">
                        {cat.name}
                      </h4>
                      {/* Skill names list listed horizontally inside */}
                      <p className="font-mono text-[9px] text-slate-500 max-w-xs mt-0.5 leading-snug">
                        {SKILLS.filter(s => s.category === cat.id).map(s => s.name).join(' • ')}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[9px] font-bold text-cyber-cyan/50">
                    {isActive ? '[ACCELERATED]' : '[READY]'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Skill Reactor Canvas (right side) */}
        <div 
          ref={containerRef}
          className="col-span-1 lg:col-span-7 cyber-panel cyber-corners bg-space-black/85 rounded-lg flex items-center justify-center p-6 border-cyan-500/15 overflow-hidden"
          style={{ minHeight: '380px', maxHeight: '420px' }}
        >
          {/* Top bracket indicators */}
          <span className="corner-bottom-left" style={{ bottom: '-1px', left: '-1px', borderWidth: '0 0 2px 2px', width: '8px', height: '8px', borderColor: '#00f0ff', borderStyle: 'solid', pointerEvents: 'none', opacity: 0.6 }} />
          
          <div className="absolute inset-0 scanline-grid opacity-20 pointer-events-none" />
          <div className="cyber-scanner animate-scanline opacity-10" />

          {/* Canvas Rendering */}
          <canvas ref={canvasRef} className="block relative z-10" />
        </div>
      </div>
    </div>
  );
}
