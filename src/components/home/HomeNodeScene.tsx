"use client";

import { useRef, useEffect, useMemo } from "react";

// Node positions in 2D space (we project the 3D positions to a 2D layout)
const NODES = [
  { x: 0, y: 0 },
  { x: 400, y: -200 },
  { x: -400, y: -500 },
  { x: 150, y: -750 },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
}

interface Orbiter {
  offset: number;
  speed: number;
  radius: number;
}

export default function HomeNodeScene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  // Generate particles once
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 300 }, () => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 2000 - 400,
      vx: (Math.random() - 0.5) * 0.3,
      vy: 0.1 + Math.random() * 0.4,
      r: 0.5 + Math.random() * 2,
      opacity: 0.1 + Math.random() * 0.4,
    }));
  }, []);

  // Orbiters for each node
  const orbiters = useMemo<Orbiter[][]>(() => {
    return NODES.map(() =>
      Array.from({ length: 4 }, (_, i) => ({
        offset: (i / 4) * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.4,
        radius: 40 + Math.random() * 20,
      }))
    );
  }, []);

  // Store scrollProgress in a ref for the animation loop
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      const sp = scrollRef.current;
      const t = timeRef.current;
      timeRef.current += 0.016;

      ctx.clearRect(0, 0, cw, ch);

      // --- Camera calculation ---
      const totalNodes = NODES.length;
      const nodeIndexFloat = sp * (totalNodes - 1);
      const currentIndex = Math.floor(nodeIndexFloat);
      const nextIndex = Math.min(currentIndex + 1, totalNodes - 1);
      const lerpFactor = nodeIndexFloat - currentIndex;

      const currentNode = NODES[currentIndex];
      const nextNode = NODES[nextIndex];

      // Interpolate camera target
      const targetX = currentNode.x + (nextNode.x - currentNode.x) * lerpFactor;
      const targetY = currentNode.y + (nextNode.y - currentNode.y) * lerpFactor;

      // Alternating left/right shift
      const shiftX = -350 * Math.cos(nodeIndexFloat * Math.PI);

      // Camera offset (translate so target is centered with shift)
      const camX = cw / 2 - targetX - shiftX + Math.sin(t * 0.3) * 15;
      const camY = ch / 2 - targetY + Math.cos(t * 0.2) * 10;

      ctx.save();
      ctx.translate(camX, camY);

      // --- Draw connection lines ---
      for (let i = 0; i < NODES.length; i++) {
        for (let j = i + 1; j < NODES.length; j++) {
          ctx.beginPath();
          ctx.moveTo(NODES[i].x, NODES[i].y);
          ctx.lineTo(NODES[j].x, NODES[j].y);
          ctx.strokeStyle = "rgba(52, 211, 153, 0.25)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // --- Draw particles ---
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y > 500) { p.y = -1500; p.x = (Math.random() - 0.5) * 2000; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110, 231, 183, ${p.opacity})`;
        ctx.fill();
      }

      // --- Draw nodes ---
      for (let i = 0; i < NODES.length; i++) {
        const node = NODES[i];
        const bobY = Math.sin(t * 0.5 + i * 1.5) * 5;
        const nx = node.x;
        const ny = node.y + bobY;

        // Outer hexagonal wireframe
        const hexRadius = 35;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const angle = (s / 6) * Math.PI * 2 - Math.PI / 6 + t * 0.1;
          const hx = nx + Math.cos(angle) * hexRadius;
          const hy = ny + Math.sin(angle) * hexRadius;
          if (s === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(52, 211, 153, 0.4)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Glow circle (radial gradient)
        const glowGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, 30);
        glowGrad.addColorStop(0, "rgba(74, 222, 128, 0.9)");
        glowGrad.addColorStop(0.4, "rgba(52, 211, 153, 0.4)");
        glowGrad.addColorStop(1, "rgba(52, 211, 153, 0)");
        ctx.beginPath();
        ctx.arc(nx, ny, 30, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        // Inner core
        ctx.beginPath();
        ctx.arc(nx, ny, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#fef08a";
        ctx.shadowColor = "rgba(254, 240, 138, 0.8)";
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Reticle corners
        const rSize = 24;
        const cSize = 6;
        ctx.strokeStyle = "rgba(74, 222, 128, 0.5)";
        ctx.lineWidth = 2;
        // Top-left
        ctx.beginPath(); ctx.moveTo(nx - rSize, ny - rSize); ctx.lineTo(nx - rSize + cSize, ny - rSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(nx - rSize, ny - rSize); ctx.lineTo(nx - rSize, ny - rSize + cSize); ctx.stroke();
        // Top-right
        ctx.beginPath(); ctx.moveTo(nx + rSize, ny - rSize); ctx.lineTo(nx + rSize - cSize, ny - rSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(nx + rSize, ny - rSize); ctx.lineTo(nx + rSize, ny - rSize + cSize); ctx.stroke();
        // Bottom-left
        ctx.beginPath(); ctx.moveTo(nx - rSize, ny + rSize); ctx.lineTo(nx - rSize + cSize, ny + rSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(nx - rSize, ny + rSize); ctx.lineTo(nx - rSize, ny + rSize - cSize); ctx.stroke();
        // Bottom-right
        ctx.beginPath(); ctx.moveTo(nx + rSize, ny + rSize); ctx.lineTo(nx + rSize - cSize, ny + rSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(nx + rSize, ny + rSize); ctx.lineTo(nx + rSize, ny + rSize - cSize); ctx.stroke();

        // Center dot
        ctx.beginPath();
        ctx.arc(nx, ny, 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(74, 222, 128, 1)";
        ctx.shadowColor = "rgba(52, 211, 153, 1)";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Orbiters
        for (const orb of orbiters[i]) {
          const ot = t * orb.speed + orb.offset;
          const ox = nx + Math.cos(ot) * orb.radius;
          const oy = ny + Math.sin(ot) * orb.radius * 0.5; // Flatten to ellipse
          ctx.beginPath();
          ctx.arc(ox, oy, 3, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(74, 124, 255, 0.7)";
          ctx.shadowColor = "rgba(74, 124, 255, 0.8)";
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Orbiter connection line to node
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(ox, oy);
          ctx.strokeStyle = "rgba(74, 124, 255, 0.15)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [particles, orbiters]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none" style={{ background: "#021c0e" }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Fog overlay at edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, #021c0e 80%)",
        }}
      />
    </div>
  );
}
