"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { mockWeeks, Week, UniverseConfig } from "@/data/challenges";
import { AnimatePresence, motion } from "framer-motion";
import { PLANETS, drawCinematicPlanet } from "./planetRenderer";

/* ─── Canvas scene ───────────────────────────────────────────── */
function NetworkCanvas({
  universe,
  week,
  weekIdx,
  selectedProbId,
  hoveredProbId,
  rotationRef,
}: {
  universe: UniverseConfig;
  week: Week;
  weekIdx: number;
  selectedProbId: string | null;
  hoveredProbId: string | null;
  rotationRef: React.RefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  const particles = useMemo(() =>
    Array.from({ length: 150 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 0.2 + Math.random() * 0.8,
      speed: 0.00005 + Math.random() * 0.00025,
      drift: (Math.random() - 0.5) * 0.0001,
      opacity: 0.04 + Math.random() * 0.12,
    })), []);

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

    // Parse hex to rgb for particle tinting
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 180, g: 200, b: 255 };
    };
    const primaryRgb = hexToRgb(universe.colors.primary);

    const draw = () => {
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      const t = timeRef.current;
      timeRef.current += 0.016;

      ctx.clearRect(0, 0, cw, ch);

      const cx = cw / 2;
      const cy = ch / 2;

      // ── Star field ──
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -0.01) { p.y = 1.01; p.x = Math.random(); }
        const twinkle = 0.5 + 0.5 * Math.sin(t * 2 + p.x * 100);
        ctx.beginPath();
        ctx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
        // Tint stars with universe primary color
        ctx.fillStyle = `rgba(${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}, ${p.opacity * twinkle})`;
        ctx.fill();
      }

      const planet = PLANETS[weekIdx % PLANETS.length];
      const isLocked = week.status === "locked";
      const planetR = Math.min(cw, ch) * planet.scale;

      const planetDim = selectedProbId ? 0.6 : (hoveredProbId ? 0.35 : 0);
      drawCinematicPlanet(ctx, cx, cy, planetR, planet, t, isLocked, planetDim);

      const problems = week.problems;
      const orbitR = planetR + Math.min(cw, ch) * 0.14;
      const rot = rotationRef.current ?? 0;

      // ── Orbit ring ──
      ctx.beginPath();
      ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
      ctx.strokeStyle = `${universe.colors.glow}15`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 12]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < problems.length; i++) {
        const angle = (i / problems.length) * Math.PI * 2 - Math.PI / 2 + rot;
        const prob = problems[i];
        const isSelected = selectedProbId === prob.id;
        const isHovered = hoveredProbId === prob.id;
        const isHighlighted = isSelected || isHovered;
        const r = isHighlighted ? orbitR + 8 : orbitR;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;

        const dotColor = isLocked ? "#475569" :
          prob.difficulty === "Easy" ? "#34d399" :
          prob.difficulty === "Medium" ? "#fbbf24" :
          prob.difficulty === "Hard" ? "#f87171" : "#c084fc";

        const satAlpha = selectedProbId && !isSelected ? 0.3 : 1;
        ctx.save();
        ctx.globalAlpha = satAlpha;

        const surfAngle = Math.atan2(py - cy, px - cx);
        const surfX = cx + Math.cos(surfAngle) * (planetR + 4);
        const surfY = cy + Math.sin(surfAngle) * (planetR + 4);
        const extX = cx + Math.cos(angle) * (r + 12);
        const extY = cy + Math.sin(angle) * (r + 12);

        ctx.beginPath();
        ctx.moveTo(surfX, surfY);
        ctx.lineTo(extX, extY);
        const lineG = ctx.createLinearGradient(surfX, surfY, extX, extY);
        lineG.addColorStop(0, `${dotColor}06`);
        lineG.addColorStop(0.4, `${dotColor}${isHighlighted ? "40" : "20"}`);
        lineG.addColorStop(0.7, `${dotColor}${isHighlighted ? "60" : "40"}`);
        lineG.addColorStop(1, `${dotColor}${isHighlighted ? "30" : "10"}`);
        ctx.strokeStyle = lineG;
        ctx.lineWidth = isHighlighted ? 2 : 1;
        ctx.stroke();

        const glowR = isHighlighted ? 22 : 14;
        const satGlow = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        satGlow.addColorStop(0, `${dotColor}70`);
        satGlow.addColorStop(1, `${dotColor}00`);
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fillStyle = satGlow;
        ctx.fill();

        const dotR = isHighlighted ? 6 : 4.5;
        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.shadowColor = dotColor;
        ctx.shadowBlur = isHighlighted ? 18 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [universe, week, weekIdx, selectedProbId, hoveredProbId, particles, rotationRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

/* ─── Problem labels ─────────────────────────────────────────── */
function ProblemLabels({
  week,
  weekIdx,
  selectedProbId,
  setSelectedProbId,
  hoveredProbId,
  setHoveredProbId,
  rotationOffset,
}: {
  week: Week;
  weekIdx: number;
  selectedProbId: string | null;
  setSelectedProbId: (id: string | null) => void;
  hoveredProbId: string | null;
  setHoveredProbId: (id: string | null) => void;
  rotationOffset: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setDims({ w: containerRef.current.offsetWidth, h: containerRef.current.offsetHeight });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  if (selectedProbId !== null) return <div ref={containerRef} className="absolute inset-0 pointer-events-none" />;

  const planet = PLANETS[weekIdx % PLANETS.length];
  const isLocked = week.status === "locked";
  const cx = dims.w / 2;
  const cy = dims.h / 2;
  const planetR = Math.min(dims.w, dims.h) * planet.scale;
  const orbitR = planetR + Math.min(dims.w, dims.h) * 0.14;

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-20">
      {week.problems.map((prob, i) => {
        const angle = (i / week.problems.length) * Math.PI * 2 - Math.PI / 2 + rotationOffset;
        const isHovered = hoveredProbId === prob.id;

        const labelPx = cx + Math.cos(angle) * (orbitR + 28);
        const labelPy = cy + Math.sin(angle) * (orbitR + 28);

        const normAngle = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const isRight = normAngle < Math.PI * 0.4 || normAngle > Math.PI * 1.6;
        const isLeft = normAngle > Math.PI * 0.6 && normAngle < Math.PI * 1.4;
        const textAlign = isRight ? "left" : isLeft ? "right" : "center";
        const translateX = isRight ? "0%" : isLeft ? "-100%" : "-50%";

        const diffColorClass = isLocked ? "text-slate-600" :
          prob.difficulty === "Easy" ? "text-emerald-400" :
          prob.difficulty === "Medium" ? "text-amber-400" :
          prob.difficulty === "Hard" ? "text-red-400" : "text-purple-400";

        const diffRaw = isLocked ? "100,116,139" :
          prob.difficulty === "Easy" ? "52,211,153" :
          prob.difficulty === "Medium" ? "251,191,36" :
          prob.difficulty === "Hard" ? "248,113,113" : "192,132,252";

        return (
          <div
            key={prob.id}
            onClick={() => setSelectedProbId(prob.id)}
            onMouseEnter={() => setHoveredProbId(prob.id)}
            onMouseLeave={() => setHoveredProbId(null)}
            className="absolute pointer-events-auto cursor-pointer group"
            style={{
              left: labelPx,
              top: labelPy,
              transform: `translate(${translateX}, -50%)`,
              textAlign: textAlign as "left" | "right" | "center",
              whiteSpace: "nowrap",
            }}
          >
            <div
              className="font-mono transition-all duration-300"
              style={{
                fontSize: isHovered ? "13px" : "12px",
                letterSpacing: isHovered ? "0.12em" : "0.04em",
                padding: isHovered ? "4px 10px" : "2px 6px",
                borderRadius: "6px",
                background: isHovered ? `rgba(${diffRaw}, 0.06)` : "transparent",
                border: isHovered ? `1px solid rgba(${diffRaw}, 0.15)` : "1px solid transparent",
                boxShadow: isHovered ? `0 0 12px rgba(${diffRaw}, 0.1)` : "none",
              }}
            >
              {isLocked ? (
                <span className="text-slate-500 opacity-70">◇ {["IN ORBIT", "VEILED", "SUBMERGED", "BURIED", "DEEP ATMOSPHERE", "BEYOND THE RINGS", "FROZEN", "UNCHARTED"][weekIdx % 8]}</span>
              ) : (
                <>
                  <span className={`${diffColorClass} font-bold`} style={{ opacity: isHovered ? 1 : 0.85 }}>{prob.label}</span>
                  <span className="text-white/20 mx-1.5">·</span>
                  <span className={`font-medium transition-colors duration-200 ${isHovered ? "text-white" : "text-white/75"}`}>{prob.title}</span>
                  <span className="text-white/20 mx-1.5">·</span>
                  <span className={`${diffColorClass} font-semibold`} style={{ opacity: isHovered ? 1 : 0.85 }}>{prob.points}</span>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Main export ────────────────────────────────────────────── */
export default function SingleWeekNetworkScene({
  universe,
  weekIdx,
  onBack
}: {
  universe: UniverseConfig;
  weekIdx: number;
  onBack: () => void;
}) {
  const [selectedProbId, setSelectedProbId] = useState<string | null>(null);
  const [hoveredProbId, setHoveredProbId] = useState<string | null>(null);
  const rotationRef = useRef(0);
  const [, forceRender] = useState(0);

  const week = mockWeeks[weekIdx] || mockWeeks[0];
  const selectedProblem = selectedProbId ? week.problems.find(p => p.id === selectedProbId) : null;

  useEffect(() => {
    let raf: number;
    const tick = () => {
      rotationRef.current += 0.0015;
      forceRender(n => n + 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleSelectProblem = useCallback((id: string | null) => {
    setSelectedProbId(id);
    if (id) setHoveredProbId(null);
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 w-full h-full overflow-hidden"
      style={{ backgroundColor: universe.colors.bg }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-luminosity"
        style={{ 
          backgroundImage: `url('/images/universes/spider-verse-composite.png')`,
          backgroundSize: '800% 100%',
          backgroundPosition: `${(weekIdx % 8) / 7 * 100}% center`,
        }}
      />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse at 40% 40%, ${universe.colors.glow}10 0%, transparent 50%), radial-gradient(ellipse at 60% 60%, ${universe.colors.secondary}05 0%, transparent 40%)`,
      }} />

      <NetworkCanvas universe={universe} week={week} weekIdx={weekIdx} selectedProbId={selectedProbId} hoveredProbId={hoveredProbId} rotationRef={rotationRef} />

      <div className="absolute inset-0 pointer-events-none z-[1]" style={{
        background: `radial-gradient(ellipse at center, transparent 35%, ${universe.colors.bg} 90%)`,
      }} />

      <ProblemLabels
        week={week}
        weekIdx={weekIdx}
        selectedProbId={selectedProbId}
        setSelectedProbId={handleSelectProblem}
        hoveredProbId={hoveredProbId}
        setHoveredProbId={setHoveredProbId}
        rotationOffset={rotationRef.current}
      />

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none">
        <h1 className="text-lg text-white/80 font-light tracking-[0.3em]" style={{ textShadow: `0 0 10px ${universe.colors.glow}` }}>{universe.name.toUpperCase()}</h1>
        <p className="text-[10px] font-mono text-white/40 mt-1 tracking-[0.2em]">{universe.earthId} · WEEK {weekIdx + 1}</p>
      </div>

      <button 
        onClick={onBack}
        className="absolute top-6 left-6 z-40 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/70 font-mono text-xs tracking-widest transition-all hover:text-white backdrop-blur-md"
      >
        ← MULTIVERSE
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-10">
        <p className="text-[10px] font-mono tracking-[0.3em] text-white/30">SELECT A NODE TO BEGIN</p>
      </div>

      <AnimatePresence>
        {selectedProblem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="absolute inset-6 mt-16 z-50 bg-[#040810]/95 backdrop-blur-2xl border border-white/8 rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.8)] flex overflow-hidden pointer-events-auto"
          >
            <div className="w-2/5 p-8 flex flex-col border-r border-white/5">
              <div className="mb-6">
                <div className={`font-mono text-[10px] mb-3 tracking-[0.3em] ${
                  selectedProblem.difficulty === "Easy" ? "text-emerald-400" :
                  selectedProblem.difficulty === "Medium" ? "text-amber-300" :
                  selectedProblem.difficulty === "Hard" ? "text-red-400" : "text-purple-400"
                }`}>
                  {selectedProblem.difficulty.toUpperCase()} · {selectedProblem.points} PTS
                </div>
                <h3 className="text-2xl font-light text-white/90 tracking-wide">{selectedProblem.title}</h3>
              </div>

              <div className="flex-1 overflow-y-auto pr-4 space-y-5 text-sm text-white/40">
                <p className="text-white/50 leading-relaxed">
                  Implement an algorithm to solve the data packet routing problem identified in this node segment.
                </p>
                <div className="bg-white/3 rounded-lg p-4 font-mono text-xs border border-white/5 text-white/40">
                  <div className="text-white/20 mb-2">// INPUT</div>
                  <div>network_graph: Map&lt;string, int[]&gt;</div>
                  <div>target_node: string</div>
                </div>
                <div className="bg-white/3 rounded-lg p-4 font-mono text-xs border border-white/5 text-white/40">
                  <div className="text-white/20 mb-2">// OUTPUT</div>
                  <div>shortest_path: int</div>
                </div>
                <p className="text-[10px] text-white/20 italic">Time: 2.0s · Memory: 256MB</p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/5">
                <button
                  onClick={() => handleSelectProblem(null)}
                  className="w-full py-2.5 bg-transparent hover:bg-white/5 border border-white/10 text-white/40 hover:text-white/70 font-mono text-[11px] tracking-[0.2em] rounded-lg transition-all"
                >
                  ← BACK
                </button>
              </div>
            </div>

            <div className="w-3/5 flex flex-col bg-[#0a0c12]">
              <div className="h-10 bg-[#080a10] border-b border-white/5 flex items-center px-5 justify-between">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-white/30 bg-white/5 px-2.5 py-0.5 rounded">solution.cpp</span>
                  <span className="font-mono text-[10px] text-white/15 cursor-pointer hover:text-white/30">solution.py</span>
                </div>
                <div className="w-10" />
              </div>

              <div className="flex-1 p-5 font-mono text-xs leading-loose overflow-y-auto text-white/35">
                <div className="flex">
                  <div className="w-6 text-white/10 text-right pr-3 select-none">
                    1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10
                  </div>
                  <div className="flex-1 outline-none" contentEditable suppressContentEditableWarning>
                    <span className="text-blue-400/70">#include</span> <span className="text-amber-300/50">&lt;iostream&gt;</span><br/>
                    <span className="text-blue-400/70">#include</span> <span className="text-amber-300/50">&lt;vector&gt;</span><br/>
                    <span className="text-blue-400/70">#include</span> <span className="text-amber-300/50">&lt;map&gt;</span><br/>
                    <br/>
                    <span className="text-blue-400/60">using namespace</span> std;<br/>
                    <br/>
                    <span className="text-blue-400/60">int</span> <span className="text-yellow-200/60">solve</span>(map&lt;string, vector&lt;int&gt;&gt; graph, string target) &#123;<br/>
                    &nbsp;&nbsp;<span className="text-white/15">// your solution here</span><br/>
                    &nbsp;&nbsp;<span className="text-blue-400/60">return</span> <span className="text-purple-400/60">0</span>;<br/>
                    &#125;
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-white/5 bg-[#080a10] flex justify-end gap-3">
                <button className="px-5 py-2 bg-transparent hover:bg-white/5 border border-white/8 text-white/30 font-mono text-[10px] tracking-[0.15em] rounded-lg transition-all">
                  RUN TESTS
                </button>
                <button className="px-6 py-2 bg-white/8 hover:bg-white/12 text-white/60 font-mono text-[10px] font-bold tracking-[0.15em] rounded-lg transition-all">
                  SUBMIT
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
