"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UNIVERSES, UniverseConfig, Week, mockWeeks } from "@/data/challenges";
import UniverseCanvas from "./UniverseCanvas";
import { Lock, Unlock, Zap, Target } from "lucide-react";

export default function MultiverseHub({
  onSelectUniverse
}: {
  onSelectUniverse: (universe: UniverseConfig, week: Week) => void;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Map weeks to universes (pad with locked weeks if needed)
  const panels = UNIVERSES.map((universe, idx) => {
    const week = mockWeeks[idx] || {
      id: idx + 1,
      name: `Week ${idx + 1}`,
      status: "locked",
      problems: [],
      startDate: "TBD",
      endDate: "TBD"
    };
    return { universe, week };
  });

  // Find default active week
  const activeIdx = panels.findIndex(p => p.week.status === 'active');
  const defaultIdx = activeIdx !== -1 ? activeIdx : 0;

  return (
    <div className="w-full h-full flex overflow-hidden bg-black relative">
      {panels.map(({ universe, week }, idx) => {
        const isExpanded = hoveredIdx !== null ? hoveredIdx === idx : idx === defaultIdx;
        const isLocked = week.status === "locked";
        
        return (
          <motion.div
            key={universe.earthId}
            className="relative h-full border-r border-white/5 cursor-pointer flex flex-col group overflow-hidden"
            initial={{ flex: 1 }}
            animate={{ flex: isExpanded ? 4 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => {
              if (!isLocked) onSelectUniverse(universe, week as Week);
            }}
          >
            {/* Solid Background Color (revealed when expanded) */}
            <div 
              className="absolute inset-0"
              style={{ backgroundColor: universe.colors.bg }}
            />

            {/* Composite Image (Visible only when collapsed) */}
            <div 
              className={`absolute inset-0 transition-opacity duration-[1.5s] ease-in-out ${isExpanded ? 'opacity-0' : 'opacity-100'}`}
              style={{ 
                backgroundImage: `url('/images/universes/spider-verse-composite.png')`,
                backgroundSize: '800% 100%',
                backgroundPosition: `${(idx / 7) * 100}% center`,
              }}
            />
            
            {/* Canvas Atmosphere */}
            <UniverseCanvas universe={universe} isExpanded={isExpanded} />

            {/* Gradient Overlay for Text Readability */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(to top, ${universe.colors.bg}f0 0%, ${universe.colors.bg}40 50%, transparent 100%)`
              }}
            />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
              
              {/* Vertical text removed because it is baked into the composite image */}

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono text-white/60 mb-1">{universe.earthId}</div>
                      <h2 className="text-3xl font-black text-white uppercase tracking-tight" style={{ textShadow: `0 0 20px ${universe.colors.glow}` }}>
                        {week.name} <span className="text-white/40">// {universe.name}</span>
                      </h2>
                      <p className="text-sm text-white/70 mt-2">{universe.description}</p>
                    </div>

                    <div className="h-px w-full bg-white/20 my-2" />

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        {isLocked ? <Lock size={16} className="text-white/40" /> : <Unlock size={16} className="text-white/80" />}
                        <span className="text-sm font-medium text-white/80 uppercase">{week.status}</span>
                      </div>
                      {!isLocked && (
                        <>
                          <div className="flex items-center gap-2">
                            <Target size={16} className="text-white/80" />
                            <span className="text-sm font-medium text-white/80">{week.problems?.length || 0} Problems</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Zap size={16} className="text-white/80" />
                            <span className="text-sm font-medium text-white/80">
                              {week.problems?.reduce((acc, p) => acc + p.points, 0) || 0} Pts
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    {!isLocked && week.problems && week.problems.length > 0 && (
                      <div className="mt-4 flex flex-col gap-2">
                        {week.problems.slice(0, 3).map(p => (
                          <div key={p.id} className="flex justify-between items-center text-sm bg-white/5 p-2 rounded backdrop-blur-sm border border-white/10">
                            <span className="text-white font-medium truncate max-w-[200px]">{p.label}. {p.title}</span>
                            <span className="text-xs font-mono" style={{ color: universe.colors.secondary }}>{p.difficulty}</span>
                          </div>
                        ))}
                        {week.problems.length > 3 && (
                          <div className="text-xs text-white/50 text-center uppercase tracking-widest mt-1">
                            + {week.problems.length - 3} More Dimensional Anomalies
                          </div>
                        )}
                      </div>
                    )}
                    
                    {isLocked && (
                      <div className="mt-4 py-8 text-center border border-white/10 rounded bg-white/5 backdrop-blur-sm">
                        <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Dimension Locked</div>
                        <div className="text-[10px] text-white/30 mt-1">Unlocks {week.startDate}</div>
                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
