"use client";

import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Generate 500 mock users for the table
const generateMockUsers = () => {
  const users = [];
  const titles = ["Grandmaster", "Master", "Diamond", "Platinum", "Gold", "Silver", "Bronze", "Iron"];
  
  for (let i = 1; i <= 500; i++) {
    const score = Math.floor(10000 - Math.log(i) * 1500 + Math.random() * 50);
    const titleIdx = Math.min(Math.floor(i / 60), titles.length - 1);
    
    users.push({
      rank: i,
      name: `USER_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      score: Math.max(score, 100),
      title: titles[titleIdx],
      solved: Math.max(150 - Math.floor(i * 0.25), 5),
    });
  }
  
  users[0].name = "OMPRAKASH_D";
  users[1].name = "CYBER_NINJA";
  users[2].name = "NULL_POINTER";
  
  return users;
};

const MOCK_LEADERBOARD = generateMockUsers();

// ---- 2D Canvas Background ----
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = 0, h = 0;

    // Particles
    const COUNT = 200;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.5,
      speed: 0.0002 + Math.random() * 0.0006,
      drift: (Math.random() - 0.5) * 0.0003,
      opacity: 0.1 + Math.random() * 0.25,
    }));

    const resize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      ctx.clearRect(0, 0, cw, ch);

      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        ctx.beginPath();
        ctx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74, 124, 255, ${p.opacity})`;
        ctx.shadowColor = "rgba(74, 124, 255, 0.6)";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Large decorative wireframe circle
      const cx = cw * 0.5;
      const cy = ch * 0.35;
      const radius = Math.min(cw, ch) * 0.2;
      const t = Date.now() * 0.0003;
      ctx.strokeStyle = "rgba(74, 124, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 24; i++) {
        const a1 = (i / 24) * Math.PI * 2 + t;
        const a2 = ((i + 1) / 24) * Math.PI * 2 + t;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a1) * radius, cy + Math.sin(a1) * radius);
        ctx.lineTo(cx + Math.cos(a2) * radius, cy + Math.sin(a2) * radius);
        ctx.stroke();
      }
      // Cross lines
      for (let i = 0; i < 12; i++) {
        const a1 = (i / 12) * Math.PI * 2 + t;
        const a2 = a1 + Math.PI;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a1) * radius, cy + Math.sin(a1) * radius);
        ctx.lineTo(cx + Math.cos(a2) * radius, cy + Math.sin(a2) * radius);
        ctx.strokeStyle = "rgba(74, 124, 255, 0.04)";
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" />;
}

export default function LeaderboardScene() {
  const [page, setPage] = useState(1);
  const rowsPerPage = 20;
  
  const totalPages = Math.ceil(MOCK_LEADERBOARD.length / rowsPerPage);
  const paginatedData = MOCK_LEADERBOARD.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#021c0e] overflow-hidden">
      
      {/* 2D Canvas Background */}
      <ParticleBackground />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#021c0e]/30 via-transparent to-[#021c0e]/60 pointer-events-none" />

      {/* 2D Table Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col px-8 pb-12 max-w-6xl mx-auto overflow-hidden">
        <div className="mb-8 border-l-[3px] border-accent-blue pl-6 relative shrink-0" style={{ marginTop: '120px' }}>
          {/* Decorative small boxes on the border */}
          <div className="absolute left-[-3px] top-0 w-[3px] h-3 bg-white"></div>
          <div className="absolute left-[-3px] bottom-0 w-[3px] h-3 bg-white"></div>
          
          <h1 className="text-5xl text-white font-light tracking-[0.2em] mb-4 flex items-center gap-4 uppercase">
            <span className="text-accent-blue animate-pulse">_</span>
            GLOBAL RANKINGS
          </h1>
          <div className="flex items-center gap-4">
            <div className="h-px bg-accent-blue/40 w-12" />
            <p className="text-xs font-mono text-accent-blue tracking-widest uppercase">// 500 ACTIVE OPERATORS IN THE ARENA</p>
            <div className="h-px bg-gradient-to-r from-accent-blue/40 to-transparent flex-1" />
          </div>
        </div>

        {/* Table Container */}
        <div className="flex-1 min-h-0 bg-black/50 backdrop-blur-2xl border border-accent-blue/20 rounded-xl overflow-hidden flex flex-col shadow-[0_0_40px_rgba(74,124,255,0.1)] relative">
          
          {/* Sci-Fi Top Accent Line */}
          <div className="h-1 w-full bg-accent-blue/10 flex shrink-0">
            <div className="h-full bg-accent-blue w-1/3 shadow-[0_0_10px_rgba(74,124,255,0.8)]"></div>
          </div>
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-accent-blue/10 border-b border-accent-blue/30 font-mono text-xs text-accent-blue tracking-widest font-bold">
            <div className="col-span-1">RANK</div>
            <div className="col-span-4">OPERATOR</div>
            <div className="col-span-3">CLASS</div>
            <div className="col-span-2 text-right">SOLVED</div>
            <div className="col-span-2 text-right">SCORE</div>
          </div>

          {/* Table Body */}
          <div className="flex-1 overflow-y-auto custom-scrollbar relative">
            <AnimatePresence mode="popLayout">
              {paginatedData.map((user, idx) => {
                const isTop3 = user.rank <= 3;
                const colorClass = user.rank === 1 ? 'text-accent-yellow text-glow-yellow' :
                                   user.rank === 2 ? 'text-gray-300' :
                                   user.rank === 3 ? 'text-amber-600' : 'text-gray-400';
                
                const borderClass = isTop3 ? 'border-l-2 border-accent-blue bg-accent-blue/5' : 'border-l-2 border-transparent hover:bg-white/5';

                return (
                  <motion.div 
                    key={user.rank} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className={`grid grid-cols-12 gap-4 px-6 py-4 border-b border-[#222] font-mono text-sm items-center transition-colors ${borderClass}`}
                  >
                    <div className={`col-span-1 font-bold ${colorClass}`}>#{user.rank}</div>
                    <div className={`col-span-4 font-bold flex items-center gap-3 ${isTop3 ? 'text-white' : 'text-gray-300'}`}>
                      {user.name}
                      {isTop3 && <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" title="Active Now"></span>}
                    </div>
                    <div className="col-span-3 text-xs text-accent-green">{user.title}</div>
                    <div className="col-span-2 text-right text-gray-400">{user.solved}</div>
                    <div className={`col-span-2 text-right font-bold flex items-center justify-end gap-2 ${isTop3 ? colorClass : 'text-accent-blue'}`}>
                      {user.score.toLocaleString()}
                      {isTop3 && <span className="text-[10px] text-accent-green animate-bounce">▲</span>}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Pagination Footer */}
          <div className="px-6 py-4 border-t border-accent-blue/30 bg-black/80 flex justify-between items-center">
            <span className="font-mono text-xs text-gray-500">
              PAGE {page} OF {totalPages}
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-transparent hover:bg-accent-blue/20 disabled:opacity-50 border border-accent-blue/50 text-accent-blue font-mono text-xs rounded transition-colors"
              >
                PREV
              </button>
              <button 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-transparent hover:bg-accent-blue/20 disabled:opacity-50 border border-accent-blue/50 text-accent-blue font-mono text-xs rounded transition-colors"
              >
                NEXT
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
