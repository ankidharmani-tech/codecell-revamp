"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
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

function AmbientDust() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 2000;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 60;
      pos[i+1] = Math.random() * 20;
      pos[i+2] = (Math.random() - 0.5) * 60;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.15} color="#4a7cff" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function LeaderboardScene() {
  const [page, setPage] = useState(1);
  const rowsPerPage = 20;
  
  const totalPages = Math.ceil(MOCK_LEADERBOARD.length / rowsPerPage);
  const paginatedData = MOCK_LEADERBOARD.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#021c0e] overflow-hidden">
      
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
        <Canvas camera={{ position: [0, 8, 20], fov: 50 }}>
          <fog attach="fog" args={["#021c0e", 10, 50]} />
          <ambientLight intensity={0.4} color="#4a7cff" />
          <directionalLight position={[0, 20, 10]} intensity={1.5} color="#ffffff" />
          
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[100, 100]} />
            <meshPhysicalMaterial color="#010a05" metalness={0.9} roughness={0.4} />
          </mesh>
          
          <Float speed={1} floatIntensity={2}>
            <mesh position={[0, 15, -25]}>
              <sphereGeometry args={[8, 32, 32]} />
              <meshBasicMaterial color="#4a7cff" wireframe transparent opacity={0.15} />
            </mesh>
          </Float>

          <AmbientDust />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 - 0.1} />
        </Canvas>
      </div>

      {/* 2D Table Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col px-8 pb-12 max-w-6xl mx-auto overflow-hidden">
        <div className="mb-8 border-l-[3px] border-accent-blue pl-6 relative shrink-0" style={{ marginTop: '120px' }}>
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
          
          <div className="h-1 w-full bg-accent-blue/10 flex shrink-0">
            <div className="h-full bg-accent-blue w-1/3 shadow-[0_0_10px_rgba(74,124,255,0.8)]"></div>
          </div>
          
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-accent-blue/10 border-b border-accent-blue/30 font-mono text-xs text-accent-blue tracking-widest font-bold">
            <div className="col-span-1">RANK</div>
            <div className="col-span-4">OPERATOR</div>
            <div className="col-span-3">CLASS</div>
            <div className="col-span-2 text-right">SOLVED</div>
            <div className="col-span-2 text-right">SCORE</div>
          </div>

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
