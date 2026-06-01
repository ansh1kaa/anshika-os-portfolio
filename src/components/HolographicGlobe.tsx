'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export default function HolographicGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse responsive tilt coordinates
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [dimensions, setDimensions] = useState({ width: 320, height: 320 });

  useEffect(() => {
    // Resize handler
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const size = Math.min(rect.width, rect.height, 420);
        setDimensions({ width: size, height: size });
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotationY = 0;
    let rotationX = 0.35; // Default tilt angle

    // Globe Radius based on canvas size
    const radius = Math.min(canvas.width, canvas.height) * 0.36;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Mouse movement listener on screen
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      mouseRef.current.targetX = x * 0.4; // Max horizontal tilt limit
      mouseRef.current.targetY = y * 0.4; // Max vertical tilt limit
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Generate longitude and latitude wireframe paths
    const generateLatitudeLine = (latDeg: number, pointCount: number = 72): Point3D[] => {
      const latRad = (latDeg * Math.PI) / 180;
      const points: Point3D[] = [];
      const latR = radius * Math.cos(latRad);
      const y = radius * Math.sin(latRad);

      for (let i = 0; i < pointCount; i++) {
        const lonRad = (i * 2 * Math.PI) / pointCount;
        points.push({
          x: latR * Math.sin(lonRad),
          y: y,
          z: latR * Math.cos(lonRad),
        });
      }
      return points;
    };

    const generateLongitudeLine = (lonDeg: number, pointCount: number = 72): Point3D[] => {
      const lonRad = (lonDeg * Math.PI) / 180;
      const points: Point3D[] = [];

      for (let i = 0; i < pointCount; i++) {
        const latRad = (i * 2 * Math.PI) / pointCount;
        points.push({
          x: radius * Math.cos(latRad) * Math.sin(lonRad),
          y: radius * Math.sin(latRad),
          z: radius * Math.cos(latRad) * Math.cos(lonRad),
        });
      }
      return points;
    };

    // Precompute the rings
    const latitudeLines = [-60, -40, -20, 0, 20, 40, 60].map((lat) => generateLatitudeLine(lat));
    const longitudeLines = [0, 30, 60, 90, 120, 150].map((lon) => generateLongitudeLine(lon));

    // Satellite coordinate models
    const satellites = [
      { lat: 15, lon: 0, speed: 0.015, size: 4, color: '#00f0ff', name: 'SAT-01_ANSHIKA' },
      { lat: -30, lon: 120, speed: 0.008, size: 3.5, color: '#10b981', name: 'DAT-CORE_RECEPTOR' },
      { lat: 45, lon: 240, speed: 0.012, size: 3, color: '#8b5cf6', name: 'AI_TELEMETRY' }
    ];

    const rotatePoint = (pt: Point3D, rotX: number, rotY: number): Point3D => {
      // Rotate around Y axis (horizontal rotation)
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      let x1 = pt.x * cosY - pt.z * sinY;
      let z1 = pt.x * sinY + pt.z * cosY;

      // Rotate around X axis (vertical tilt)
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      let y2 = pt.y * cosX - z1 * sinX;
      let z2 = pt.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const drawLineSegment = (p1: Point3D, p2: Point3D, colorFront: string, colorBack: string, width: number) => {
      const avgZ = (p1.z + p2.z) / 2;
      
      ctx.beginPath();
      ctx.moveTo(centerX + p1.x, centerY + p1.y);
      ctx.lineTo(centerX + p2.x, centerY + p2.y);
      
      if (avgZ > 0) {
        // Front side: Bright and glowing
        ctx.strokeStyle = colorFront;
        ctx.lineWidth = width;
        ctx.stroke();
      } else {
        // Back side: Dark blue and thin (dashed look)
        ctx.strokeStyle = colorBack;
        ctx.lineWidth = width * 0.6;
        ctx.setLineDash([2, 5]);
        ctx.stroke();
        ctx.setLineDash([]); // Reset
      }
    };

    const updateAndRender = () => {
      // Smooth interpolation for mouse movements
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Auto rotation + mouse interaction offset
      rotationY += 0.0035;
      const currentRotY = rotationY + mouseRef.current.x;
      const currentRotX = rotationX + mouseRef.current.y;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw glowing blue central aura
      const radialGlow = ctx.createRadialGradient(
        centerX, centerY, 5,
        centerX, centerY, radius * 1.15
      );
      radialGlow.addColorStop(0, 'rgba(0, 102, 255, 0.15)');
      radialGlow.addColorStop(0.7, 'rgba(0, 240, 255, 0.04)');
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw tactical radar coordinate rings (faint HUD boundaries)
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
      ctx.lineWidth = 1;
      
      // Outer radar rings
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.45, 0, Math.PI * 2);
      ctx.stroke();

      // Draw horizontal and vertical HUD crosshairs
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
      ctx.lineWidth = 0.5;
      
      // Top HUD mark
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - radius * 1.4);
      ctx.lineTo(centerX, centerY - radius * 1.48);
      ctx.stroke();
      
      // Bottom HUD mark
      ctx.beginPath();
      ctx.moveTo(centerX, centerY + radius * 1.4);
      ctx.lineTo(centerX, centerY + radius * 1.48);
      ctx.stroke();

      // Left HUD mark
      ctx.beginPath();
      ctx.moveTo(centerX - radius * 1.4, centerY);
      ctx.lineTo(centerX - radius * 1.48, centerY);
      ctx.stroke();

      // Right HUD mark
      ctx.beginPath();
      ctx.moveTo(centerX + radius * 1.4, centerY);
      ctx.lineTo(centerX + radius * 1.48, centerY);
      ctx.stroke();

      // Draw compass text around the globe (very tiny tech style)
      ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('N 0.00°', centerX, centerY - radius * 1.22);
      ctx.fillText('S 180.00°', centerX, centerY + radius * 1.28);
      ctx.textAlign = 'right';
      ctx.fillText('W 90°', centerX - radius * 1.15, centerY + 3);
      ctx.textAlign = 'left';
      ctx.fillText('E 270°', centerX + radius * 1.15, centerY + 3);

      // Rotating compass ticks
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotationY * 0.2); // Slower counter-rotation
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
      ctx.beginPath();
      // Draw small dash ticks on the outer ring
      for (let a = 0; a < 360; a += 15) {
        const rad = (a * Math.PI) / 180;
        const outerR = radius * 1.35;
        const tickL = a % 90 === 0 ? 6 : 3;
        ctx.moveTo(outerR * Math.cos(rad), outerR * Math.sin(rad));
        ctx.lineTo((outerR - tickL) * Math.cos(rad), (outerR - tickL) * Math.sin(rad));
      }
      ctx.stroke();
      ctx.restore();

      // 3. Render back-side of the Globe first
      // Draw grid longitude lines
      longitudeLines.forEach((line) => {
        const rotatedLine = line.map((p) => rotatePoint(p, currentRotX, currentRotY));
        for (let i = 0; i < rotatedLine.length; i++) {
          const p1 = rotatedLine[i];
          const p2 = rotatedLine[(i + 1) % rotatedLine.length];
          // Only draw segment if it is in the back (avgZ <= 0)
          if ((p1.z + p2.z) / 2 <= 0) {
            drawLineSegment(p1, p2, 'rgba(0, 240, 255, 0.3)', 'rgba(0, 102, 255, 0.1)', 0.8);
          }
        }
      });

      // Draw grid latitude rings
      latitudeLines.forEach((line) => {
        const rotatedLine = line.map((p) => rotatePoint(p, currentRotX, currentRotY));
        for (let i = 0; i < rotatedLine.length; i++) {
          const p1 = rotatedLine[i];
          const p2 = rotatedLine[(i + 1) % rotatedLine.length];
          if ((p1.z + p2.z) / 2 <= 0) {
            drawLineSegment(p1, p2, 'rgba(0, 240, 255, 0.3)', 'rgba(0, 102, 255, 0.08)', 0.8);
          }
        }
      });

      // 4. Render front-side of the Globe
      // Draw grid longitude lines
      longitudeLines.forEach((line) => {
        const rotatedLine = line.map((p) => rotatePoint(p, currentRotX, currentRotY));
        for (let i = 0; i < rotatedLine.length; i++) {
          const p1 = rotatedLine[i];
          const p2 = rotatedLine[(i + 1) % rotatedLine.length];
          if ((p1.z + p2.z) / 2 > 0) {
            drawLineSegment(p1, p2, 'rgba(0, 240, 255, 0.38)', 'rgba(0, 102, 255, 0.08)', 1.0);
          }
        }
      });

      // Draw grid latitude rings
      latitudeLines.forEach((line) => {
        const rotatedLine = line.map((p) => rotatePoint(p, currentRotX, currentRotY));
        for (let i = 0; i < rotatedLine.length; i++) {
          const p1 = rotatedLine[i];
          const p2 = rotatedLine[(i + 1) % rotatedLine.length];
          if ((p1.z + p2.z) / 2 > 0) {
            drawLineSegment(p1, p2, 'rgba(0, 240, 255, 0.38)', 'rgba(0, 102, 255, 0.08)', 1.0);
          }
        }
      });

      // 5. Draw Orbiting Satellites with glowing points and telemetric titles
      satellites.forEach((sat) => {
        // Increment satellite longitude by its orbital speed
        sat.lon += sat.speed * 180 / Math.PI; // Convert speed in rads to degrees per frame
        if (sat.lon >= 360) sat.lon -= 360;

        // Calculate satellite's 3D position relative to center of the globe
        const latRad = (sat.lat * Math.PI) / 180;
        const lonRad = (sat.lon * Math.PI) / 180;
        const satDist = radius * 1.25; // Floating height above surface

        const satX = satDist * Math.cos(latRad) * Math.sin(lonRad);
        const satY = satDist * Math.sin(latRad);
        const satZ = satDist * Math.cos(latRad) * Math.cos(lonRad);

        const rotatedSat = rotatePoint({ x: satX, y: satY, z: satZ }, currentRotX, currentRotY);
        const scrX = centerX + rotatedSat.x;
        const scrY = centerY + rotatedSat.y;

        // Draw orbital track path (thin circle, split into front/back hemisphere)
        ctx.strokeStyle = rotatedSat.z > 0 ? 'rgba(0, 240, 255, 0.08)' : 'rgba(0, 102, 255, 0.03)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        // Generate orbital path points
        const orbitPoints: Point3D[] = [];
        for (let a = 0; a < 360; a += 10) {
          const aRad = (a * Math.PI) / 180;
          orbitPoints.push({
            x: satDist * Math.cos(latRad) * Math.sin(aRad),
            y: satDist * Math.sin(latRad),
            z: satDist * Math.cos(latRad) * Math.cos(aRad)
          });
        }
        
        ctx.beginPath();
        orbitPoints.forEach((pt, idx) => {
          const rotPt = rotatePoint(pt, currentRotX, currentRotY);
          if (idx === 0) ctx.moveTo(centerX + rotPt.x, centerY + rotPt.y);
          else ctx.lineTo(centerX + rotPt.x, centerY + rotPt.y);
        });
        ctx.closePath();
        ctx.stroke();

        // Render satellite nodes
        if (rotatedSat.z > 0) {
          // Front satellite: Glowing node + telemetry line
          ctx.shadowBlur = 10;
          ctx.shadowColor = sat.color;
          ctx.fillStyle = sat.color;
          ctx.beginPath();
          ctx.arc(scrX, scrY, sat.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // Reset

          // Draw radar detection circle surrounding the satellite
          ctx.strokeStyle = `${sat.color}33`; // 20% opacity
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(scrX, scrY, 14, 0, Math.PI * 2);
          ctx.stroke();

          // Connect transmission laser pointer back to center globe projection surface (very faint)
          const surfacePoint = rotatePoint({
            x: radius * Math.cos(latRad) * Math.sin(lonRad),
            y: radius * Math.sin(latRad),
            z: radius * Math.cos(latRad) * Math.cos(lonRad)
          }, currentRotX, currentRotY);

          ctx.strokeStyle = `${sat.color}44`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(scrX, scrY);
          ctx.lineTo(centerX + surfacePoint.x, centerY + surfacePoint.y);
          ctx.stroke();

          // Floating telemetry tag overlay
          ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
          ctx.font = '7px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(sat.name, scrX + 18, scrY - 2);

          // Small telemetry coordinates
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.fillText(`ALT:${Math.floor(satDist)}km  LAT:${Math.floor(sat.lat)}°`, scrX + 18, scrY + 6);
        } else {
          // Back satellite: Faint dot
          ctx.fillStyle = 'rgba(0, 102, 255, 0.2)';
          ctx.beginPath();
          ctx.arc(scrX, scrY, sat.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 6. Visual scanline indicator traversing the globe (CRT radar scan vibe)
      const scanY = centerY + Math.sin(rotationY * 1.5) * radius * 0.95;
      const widthAtScanY = Math.sqrt(Math.max(0, radius * radius - Math.pow(Math.sin(rotationY * 1.5) * radius, 2)));

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - widthAtScanY, scanY);
      ctx.lineTo(centerX + widthAtScanY, scanY);
      ctx.stroke();

      // Glowing dot indicators at intersections of scanning laser
      if (widthAtScanY > 5) {
        ctx.fillStyle = '#00f0ff';
        ctx.beginPath();
        ctx.arc(centerX - widthAtScanY, scanY, 1.5, 0, Math.PI * 2);
        ctx.arc(centerX + widthAtScanY, scanY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(updateAndRender);
    };

    updateAndRender();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [dimensions]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex items-center justify-center crt-reflection relative"
      style={{ minHeight: '260px' }}
    >
      <canvas 
        ref={canvasRef} 
        width={dimensions.width} 
        height={dimensions.height}
        className="block drop-shadow-[0_0_35px_rgba(0,102,255,0.15)] animate-flicker"
      />
    </div>
  );
}
