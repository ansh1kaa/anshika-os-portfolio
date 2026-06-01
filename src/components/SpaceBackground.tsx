'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  twinkleSpeed: number;
  opacity: number;
  opacityDirection: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  dx: number;
  dy: number;
  length: number;
  speed: number;
  opacity: number;
  active: boolean;
}

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    const starCount = 180;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      const colors = ['#00f0ff', '#0066ff', '#ffffff', '#e0f7fa', '#8b5cf6'];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.3,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          opacity: Math.random(),
          opacityDirection: Math.random() > 0.5 ? 1 : -1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // Initialize shooting stars
      shootingStars = Array.from({ length: 2 }, () => createShootingStar());
    };

    const createShootingStar = (): ShootingStar => {
      const isHorizontal = Math.random() > 0.5;
      return {
        x: Math.random() * canvas.width * 0.8,
        y: Math.random() * canvas.height * 0.4,
        dx: Math.random() * 4 + 4,
        dy: Math.random() * 2 + 2,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 10 + 15,
        opacity: 0,
        active: false,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates around center (-1 to 1)
      mouseRef.current.targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseRef.current.targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();

    const drawNebula = () => {
      // Large faint colorful radial gradient in the center
      const gradient = ctx.createRadialGradient(
        canvas.width / 2 + mouseRef.current.x * -20,
        canvas.height / 2 + mouseRef.current.y * -20,
        50,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.8
      );
      gradient.addColorStop(0, 'rgba(6, 10, 35, 0.45)');
      gradient.addColorStop(0.5, 'rgba(3, 4, 15, 0.25)');
      gradient.addColorStop(1, 'rgba(2, 2, 5, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const updateAndDraw = () => {
      // Smoothly interpolate mouse positions for parallax lag
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.fillStyle = '#020205';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawNebula();

      // Draw starry space network grids (very faint)
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.015)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      const gridSpacing = 80;
      const offsetX = (mouseRef.current.x * -10) % gridSpacing;
      const offsetY = (mouseRef.current.y * -10) % gridSpacing;

      for (let x = offsetX; x < canvas.width; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
      }
      for (let y = offsetY; y < canvas.height; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();

      // Render stars with parallax offsets
      stars.forEach((star) => {
        // Adjust star position based on parallax speed (closer stars move more)
        const parallaxFactor = star.size * 10;
        let drawX = star.x + mouseRef.current.x * -parallaxFactor;
        let drawY = star.y + mouseRef.current.y * -parallaxFactor;

        // Wrap around boundaries
        if (drawX < 0) drawX += canvas.width;
        if (drawX > canvas.width) drawX -= canvas.width;
        if (drawY < 0) drawY += canvas.height;
        if (drawY > canvas.height) drawY -= canvas.height;

        // Twinkle effect
        star.opacity += star.twinkleSpeed * star.opacityDirection;
        if (star.opacity >= 1) {
          star.opacity = 1;
          star.opacityDirection = -1;
        } else if (star.opacity <= 0.15) {
          star.opacity = 0.15;
          star.opacityDirection = 1;
        }

        // Draw star core
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw glowing aura for larger white/cyan stars
        if (star.size > 1.2 && star.opacity > 0.6) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.opacity * 0.3;
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.size * 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      ctx.globalAlpha = 1.0;

      // Handle shooting stars
      shootingStars.forEach((s) => {
        if (!s.active) {
          // 0.1% chance to trigger shooting star if inactive
          if (Math.random() < 0.0015) {
            Object.assign(s, createShootingStar());
            s.active = true;
          }
          return;
        }

        s.x += s.dx;
        s.y += s.dy;
        s.opacity += 0.08;
        if (s.opacity > 0.8) s.opacity = 0.8;

        // Fade out as it nears screen boundaries
        if (s.x > canvas.width || s.y > canvas.height) {
          s.active = false;
        }

        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.length * 0.7, s.y - s.length * 0.4);
        grad.addColorStop(0, `rgba(0, 240, 255, ${s.opacity})`);
        grad.addColorStop(0.2, `rgba(0, 102, 255, ${s.opacity * 0.6})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.length * 0.7, s.y - s.length * 0.4);
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 block -z-10 pointer-events-none" />;
}
