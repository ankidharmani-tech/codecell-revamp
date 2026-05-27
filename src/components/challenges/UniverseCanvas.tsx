"use client";

import { useEffect, useRef, useMemo } from "react";
import { UniverseConfig } from "@/data/challenges";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  angle: number;
  vAngle: number;
}

export default function UniverseCanvas({
  universe,
  isExpanded
}: {
  universe: UniverseConfig;
  isExpanded: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  
  // Create initial particles based on style
  const particles = useMemo(() => {
    const arr: Particle[] = [];
    const count = 35;
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.002,
        vy: (Math.random() - 0.5) * 0.002,
        size: Math.random(),
        color: universe.particleColors[Math.floor(Math.random() * universe.particleColors.length)],
        alpha: Math.random(),
        life: Math.random() * 100,
        maxLife: 50 + Math.random() * 100,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.05
      });
    }
    return arr;
  }, [universe]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let speedMultiplier = isExpanded ? 1 : 0.3;
    let opacityMultiplier = isExpanded ? 0.8 : 0.3;

    const draw = () => {
      // Smoothly transition speed and opacity
      const targetSpeed = isExpanded ? 1.5 : 0.3;
      const targetOpacity = isExpanded ? 1.0 : 0.2;
      speedMultiplier += (targetSpeed - speedMultiplier) * 0.05;
      opacityMultiplier += (targetOpacity - opacityMultiplier) * 0.05;

      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      const cx = cw / 2;
      const cy = ch / 2;
      timeRef.current += 0.016 * speedMultiplier;
      const t = timeRef.current;

      ctx.clearRect(0, 0, cw, ch);
      
      // Draw atmospheric fog
      const fogGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(cw, ch) * 0.8);
      fogGrad.addColorStop(0, `${universe.colors.glow}15`);
      fogGrad.addColorStop(1, `${universe.colors.glow}00`);
      ctx.fillStyle = fogGrad;
      ctx.globalAlpha = opacityMultiplier;
      ctx.fillRect(0, 0, cw, ch);

      // Draw particles based on style
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.sin((p.life / p.maxLife) * Math.PI) * p.alpha * opacityMultiplier;
        
        const px = p.x * cw;
        const py = p.y * ch;

        if (universe.particleStyle === 'glitch') {
          // Glitch rectangles
          const w = 5 + p.size * 20;
          const h = 2 + p.size * 5;
          ctx.fillStyle = p.color;
          if (Math.random() > 0.9) ctx.globalAlpha = 0; // flicker
          ctx.fillRect(px, py, w, h);
          p.y += p.vy * speedMultiplier;
          if (p.y > 1) p.y = 0;
        } 
        else if (universe.particleStyle === 'watercolor') {
          // Soft circles
          const r = 20 + p.size * 60;
          ctx.globalCompositeOperation = "screen";
          const g = ctx.createRadialGradient(px, py, 0, px, py, r);
          g.addColorStop(0, p.color + "80");
          g.addColorStop(1, p.color + "00");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
          p.x += p.vx * speedMultiplier * 0.5;
          p.y += p.vy * speedMultiplier * 0.5;
        }
        else if (universe.particleStyle === 'classic') {
          // Standard stars
          const r = 1 + p.size * 2;
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          p.x += p.vx * speedMultiplier;
          p.y += p.vy * speedMultiplier;
        }
        else if (universe.particleStyle === 'inverse') {
          // Upward sparks
          const r = 1 + p.size * 3;
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
          // tail
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + r * 5);
          ctx.strokeStyle = p.color + "40";
          ctx.lineWidth = r;
          ctx.stroke();
          p.y -= Math.abs(p.vy) * speedMultiplier * 2;
          p.x += Math.sin(t + p.life) * 0.001 * speedMultiplier;
          if (p.y < 0) p.y = 1;
        }
        else if (universe.particleStyle === 'holographic') {
          // Hexagons + scan lines
          ctx.translate(px, py);
          ctx.rotate(p.angle);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          const size = 3 + p.size * 8;
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
          }
          ctx.closePath();
          ctx.stroke();
          p.y += 0.002 * speedMultiplier; // falling down like rain
          if (p.y > 1) p.y = 0;
        }
        else if (universe.particleStyle === 'mandala') {
          // Concentric circles moving radially
          const angle = p.angle + t * p.vAngle;
          const dist = 0.1 + (p.y * 0.4); // use y as distance from center
          const mx = cx + Math.cos(angle) * (cw * dist);
          const my = cy + Math.sin(angle) * (ch * dist);
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(mx, my, 2 + p.size * 3, 0, Math.PI * 2); ctx.fill();
          p.y += 0.001 * speedMultiplier; // expand outward
          if (p.y > 1) { p.y = 0; p.angle = Math.random() * Math.PI * 2; }
        }
        else if (universe.particleStyle === 'punk') {
          // Triangles / shards
          ctx.translate(px, py);
          ctx.rotate(p.angle + t * p.vAngle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          const s = 5 + p.size * 15;
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.8, s * 0.5);
          ctx.lineTo(-s * 0.8, s * 0.5);
          ctx.closePath();
          ctx.fill();
          p.x += p.vx * speedMultiplier * 3;
          p.y += p.vy * speedMultiplier * 3;
        }
        else if (universe.particleStyle === 'noir') {
          // Rain + Grain
          ctx.fillStyle = p.color;
          if (p.size > 0.5) {
            // Rain
            ctx.fillRect(px, py, 1, 10 + p.size * 20);
            p.y += 0.01 * speedMultiplier;
            if (p.y > 1) { p.y = 0; p.x = Math.random(); }
          } else {
            // Grain
            ctx.fillRect(px + (Math.random() - 0.5)*10, py + (Math.random() - 0.5)*10, 1.5, 1.5);
          }
        }

        ctx.restore();

        // Wrap around bounds (except for those with custom wrap logic)
        if (!['glitch', 'inverse', 'holographic', 'mandala', 'noir'].includes(universe.particleStyle)) {
          if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
          if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0;
        }

        p.life += speedMultiplier;
        if (p.life > p.maxLife) {
          p.life = 0;
          p.x = Math.random();
          p.y = Math.random();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [universe, particles, isExpanded]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" style={{ pointerEvents: 'none' }} />;
}
