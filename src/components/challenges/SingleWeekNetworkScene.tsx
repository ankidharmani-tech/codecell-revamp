"use client";

import { useState, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { mockWeeks, Week } from "@/data/challenges";
import { AnimatePresence, motion } from "framer-motion";

function ProblemNode({ 
  prob, 
  index, 
  total, 
  isLocked,
  isSelected,
  isAnySelected,
  onSelect 
}: { 
  prob: any, 
  index: number, 
  total: number, 
  isLocked: boolean,
  isSelected: boolean,
  isAnySelected: boolean,
  onSelect: () => void 
}) {
  const radius = isSelected ? 8 : 6;
  const angle = (index / total) * Math.PI * 2;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const position = new THREE.Vector3(x, isSelected ? 1 : 0, z);

  const color = isLocked ? "#475569" : 
                prob.difficulty === 'Easy' ? "#10b981" : 
                prob.difficulty === 'Medium' ? "#fef08a" : "#ef4444";

  return (
    <group position={position}>
      <Line points={[[0, 0, 0], [-x, isSelected ? -1 : 0, -z]]} color={color} lineWidth={isSelected ? 3 : 1.5} transparent opacity={isSelected ? 0.8 : 0.4} />
      
      <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
        <mesh onClick={(e) => { e.stopPropagation(); onSelect(); }} scale={isSelected ? 1.5 : 1}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshPhysicalMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={isLocked ? 0.2 : (isSelected ? 2 : 1)}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>

        {!isAnySelected && (
          <Html position={[0, 0.8, 0]} center zIndexRange={[100, 0]}>
            <div 
              onClick={(e) => { e.stopPropagation(); onSelect(); }}
              className={`flex flex-col items-center pointer-events-auto px-3 py-1.5 rounded-lg border backdrop-blur-md whitespace-nowrap transition-transform hover:scale-105 cursor-pointer
              ${isLocked ? 'bg-slate-900/50 border-slate-700/50 text-slate-500' : 'bg-[#021c0e]/80 border-accent-blue/30 text-accent-blue shadow-[0_0_15px_rgba(74,124,255,0.2)]'}`}>
              <div className="font-mono text-xs mb-1">
                {isLocked ? '🔒 ENCRYPTED' : `0${index + 1} - ${prob.points} PT`}
              </div>
              <div className="text-sm font-light text-white">
                {isLocked ? 'Unknown Payload' : prob.title}
              </div>
            </div>
          </Html>
        )}
      </Float>
    </group>
  );
}

function WeekNetwork({ week, selectedProbId, setSelectedProbId }: { week: Week, selectedProbId: string | null, setSelectedProbId: (id: string | null) => void }) {
  const isLocked = week.status === 'locked';
  const coreColor = isLocked ? "#475569" : week.status === 'active' ? "#4ade80" : "#ffffff";

  return (
    <group>
      {/* Central Core Node */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[2, 1]} />
          <meshPhysicalMaterial 
            color="#000000"
            emissive={coreColor}
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshPhysicalMaterial color={coreColor} emissive={coreColor} emissiveIntensity={isLocked ? 0.2 : 0.8} />
        </mesh>
        
        {!selectedProbId && (
          <Html position={[0, -2.5, 0]} center zIndexRange={[100, 0]}>
            <div className="text-center pointer-events-none">
              <h2 className={`text-2xl font-light tracking-widest ${isLocked ? 'text-slate-500' : 'text-white'}`}>{week.name}</h2>
            </div>
          </Html>
        )}
      </Float>

      {/* Satellite Problem Nodes */}
      {week.problems.map((prob, i) => (
        <ProblemNode 
          key={prob.id} 
          prob={prob} 
          index={i} 
          total={week.problems.length} 
          isLocked={isLocked}
          isSelected={selectedProbId === prob.id}
          isAnySelected={selectedProbId !== null}
          onSelect={() => setSelectedProbId(selectedProbId === prob.id ? null : prob.id)}
        />
      ))}
    </group>
  );
}

function AmbientParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 1000;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 40;
      pos[i+1] = (Math.random() - 0.5) * 40;
      pos[i+2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#4a7cff" transparent opacity={0.3} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function SingleWeekNetworkScene() {
  const [activeWeekIdx, setActiveWeekIdx] = useState(4);
  const [selectedProbId, setSelectedProbId] = useState<string | null>(null);
  
  const week = mockWeeks[activeWeekIdx];
  const selectedProblem = selectedProbId ? week.problems.find(p => p.id === selectedProbId) : null;

  return (
    <div className="absolute inset-0 w-full h-full bg-[#021c0e] overflow-hidden">
      
      {/* UI Overlay: Week Selector */}
      <div className="absolute top-16 left-0 w-full z-10 p-6 flex justify-between items-center pointer-events-none">
        <div>
          <h1 className="text-3xl text-white font-light tracking-[0.2em]">THE ARENA</h1>
          <p className="text-xs font-mono text-accent-blue mt-2">NETWORK NODE EXPLORATION</p>
        </div>
        
        <div className="flex gap-2 pointer-events-auto bg-black/40 backdrop-blur-md p-1.5 rounded-lg border border-accent-blue/20">
          {mockWeeks.map((w, idx) => (
            <button
              key={w.id}
              onClick={() => { setActiveWeekIdx(idx); setSelectedProbId(null); }}
              className={`px-4 py-2 font-mono text-xs rounded transition-all
                ${activeWeekIdx === idx ? 'bg-accent-blue text-white font-bold shadow-[0_0_15px_rgba(74,124,255,0.5)]' : 'text-accent-blue/60 hover:text-accent-blue'}
              `}
            >
              W{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <Canvas camera={{ position: [0, 5, 15], fov: 45 }}>
        <fog attach="fog" args={["#021c0e", 10, 40]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#4ade80" />
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          minDistance={5} 
          maxDistance={25}
          autoRotate={false} 
        />
        
        <group key={week.id}>
          <WeekNetwork 
            week={week} 
            selectedProbId={selectedProbId} 
            setSelectedProbId={setSelectedProbId} 
          />
        </group>
        
        <AmbientParticles />
      </Canvas>
      
      {/* Instructions Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center pointer-events-none opacity-50 z-10">
        <p className="text-xs font-mono tracking-widest text-accent-blue">DRAG TO ROTATE • CLICK NODE TO EXPAND</p>
      </div>

      {/* Maximized 2D Editor Overlay */}
      <AnimatePresence>
        {selectedProblem && (
          <motion.div 
            initial={{ opacity: 0, rotateX: 45, rotateY: -10, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1, y: 0 }}
            exit={{ opacity: 0, rotateX: -45, rotateY: 10, scale: 0.8, y: -50 }}
            transition={{ type: "spring", stiffness: 120, damping: 14, mass: 0.8 }}
            style={{ transformPerspective: 1500, transformOrigin: "center" }}
            className="absolute inset-4 mt-20 z-50 bg-[#021c0e]/95 backdrop-blur-2xl border border-accent-green/50 rounded-2xl shadow-[0_0_60px_rgba(74,222,128,0.15)] flex overflow-hidden pointer-events-auto"
          >
            {/* Left Pane: Problem Description */}
            <div className="w-2/5 p-8 flex flex-col border-r border-accent-green/20">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-accent-yellow font-mono text-xs mb-2 tracking-widest">[{selectedProblem.difficulty.toUpperCase()}] • {selectedProblem.points} PTS</div>
                  <h3 className="text-3xl font-display font-semibold text-white">{selectedProblem.title}</h3>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-4 space-y-6 text-sm text-gray-300 custom-scrollbar">
                <p className="text-base leading-relaxed">
                  Implement an algorithm to solve the data packet routing problem identified in this node segment. The network is modeled as a weighted directed graph.
                </p>
                
                <div className="bg-black/50 rounded-lg p-4 font-mono text-sm border border-accent-blue/20 text-accent-blue">
                  <div className="text-accent-blue/50 mb-2">// INPUT FORMAT</div>
                  <div>network_graph: Map&lt;string, int[]&gt;</div>
                  <div>target_node: string</div>
                </div>

                <div className="bg-black/50 rounded-lg p-4 font-mono text-sm border border-accent-blue/20 text-accent-blue">
                  <div className="text-accent-blue/50 mb-2">// OUTPUT FORMAT</div>
                  <div>shortest_path: int</div>
                </div>
                
                <div className="bg-green-900/10 rounded-lg p-4 font-mono text-sm border border-accent-green/20 text-accent-green">
                  <div className="text-accent-green/50 mb-2">// EXAMPLE</div>
                  <div>Input: graph = &#123;&quot;A&quot;: [1, 2], &quot;B&quot;: [3]&#125;, target = &quot;B&quot;</div>
                  <div>Output: 4</div>
                </div>

                <p className="text-xs text-gray-500 mt-4 italic">Time Limit: 2.0s<br/>Memory Limit: 256MB</p>
              </div>

              <div className="mt-6 pt-6 border-t border-accent-green/20">
                <button 
                  onClick={() => setSelectedProbId(null)}
                  className="w-full py-3 bg-transparent hover:bg-accent-green/10 border border-accent-green text-accent-green font-mono text-sm font-bold tracking-widest rounded-lg transition-colors"
                >
                  &lt; BACK TO NETWORK
                </button>
              </div>
            </div>

            {/* Right Pane: Code Editor Mockup */}
            <div className="w-3/5 flex flex-col bg-[#050505]">
              <div className="h-12 bg-[#0a0a0a] border-b border-[#222] flex items-center px-6 justify-between">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/50"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/50"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/50"></span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-gray-400 bg-[#111] px-3 py-1 rounded border border-[#333]">solution.cpp</span>
                  <span className="font-mono text-xs text-gray-600 hover:text-gray-300 cursor-pointer">solution.py</span>
                  <span className="font-mono text-xs text-gray-600 hover:text-gray-300 cursor-pointer">solution.js</span>
                </div>
                <div className="w-12"></div>
              </div>

              <div className="flex-1 p-6 font-mono text-sm leading-loose overflow-y-auto text-gray-300">
                <div className="flex">
                  <div className="w-8 text-gray-600 text-right pr-4 select-none">
                    1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11<br/>12
                  </div>
                  <div className="flex-1 outline-none" contentEditable suppressContentEditableWarning>
                    <span className="text-accent-blue">#include</span> <span className="text-accent-yellow">&lt;iostream&gt;</span><br/>
                    <span className="text-accent-blue">#include</span> <span className="text-accent-yellow">&lt;vector&gt;</span><br/>
                    <span className="text-accent-blue">#include</span> <span className="text-accent-yellow">&lt;map&gt;</span><br/>
                    <br/>
                    <span className="text-blue-400">using</span> <span className="text-blue-400">namespace</span> std;<br/>
                    <br/>
                    <span className="text-blue-400">int</span> <span className="text-yellow-200">solve</span>(map&lt;string, vector&lt;int&gt;&gt; graph, string target) &#123;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-500">// Initialize your routing algorithm here</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">return</span> <span className="text-purple-400">0</span>;<br/>
                    &#125;<br/>
                    <br/>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#222] bg-[#0a0a0a] flex justify-end gap-4">
                <button className="px-6 py-3 bg-transparent hover:bg-white/5 border border-gray-600 text-gray-300 font-mono text-sm tracking-widest rounded-lg transition-colors">
                  RUN TESTS
                </button>
                <button className="px-8 py-3 bg-accent-blue hover:bg-accent-blue-dim text-white font-mono text-sm font-bold tracking-widest rounded-lg transition-colors shadow-[0_0_15px_rgba(74,124,255,0.4)]">
                  SUBMIT PAYLOAD
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
