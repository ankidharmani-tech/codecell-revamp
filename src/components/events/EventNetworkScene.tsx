"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { ClubEvent } from "@/data/eventsData";

interface EventNetworkSceneProps {
  events: ClubEvent[];
}

function NetworkBackdrop() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particleCount = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 120;
      pos[i+1] = (Math.random() - 0.5) * 120;
      pos[i+2] = (Math.random() - 0.5) * 100 - 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#4a7cff" transparent opacity={0.2} sizeAttenuation />
    </points>
  );
}

function CameraRig({ activePos }: { activePos: THREE.Vector3 | null }) {
  const { camera } = useThree();
  const vec = new THREE.Vector3();
  const lookAtVec = new THREE.Vector3(0, 0, -10);

  useFrame((state, delta) => {
    if (activePos) {
      vec.set(activePos.x - 2, activePos.y, activePos.z + 8);
      camera.position.lerp(vec, delta * 3);
      lookAtVec.lerp(activePos, delta * 3);
      camera.lookAt(lookAtVec);
    } else {
      vec.set(0, 0, 35);
      camera.position.lerp(vec, delta * 2);
      
      lookAtVec.lerp(new THREE.Vector3(0, 0, 0), delta * 2);
      camera.lookAt(lookAtVec);
      
      camera.position.x += (state.pointer.x * 5 - (camera.position.x - vec.x)) * 0.02;
      camera.position.y += (state.pointer.y * 5 - (camera.position.y - vec.y)) * 0.02;
    }
  });

  return null;
}

function EventNodes({ events, activeEvent, setActiveEvent, setTargetPos }: any) {
  const eventPositions = useMemo(() => {
    return events.map((_: any, i: number) => {
      const phi = Math.acos(-1 + (2 * i) / events.length);
      const theta = Math.sqrt(events.length * Math.PI) * phi;
      const radius = 18;
      
      return new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi) - 5
      );
    });
  }, [events]);

  return (
    <group>
      {events.map((evt: ClubEvent, i: number) => {
        const pos = eventPositions[i];
        const isActive = activeEvent === evt.id;
        const color = evt.status === 'LIVE' ? '#ef4444' : evt.status === 'UPCOMING' ? '#4a7cff' : '#34d399';
        
        return (
          <Float key={evt.id} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh 
              position={pos} 
              onClick={(e) => {
                e.stopPropagation();
                if (activeEvent === evt.id) {
                  setActiveEvent(null);
                  setTargetPos(null);
                } else {
                  setActiveEvent(evt.id);
                  setTargetPos(pos);
                }
              }}
              onPointerOver={() => document.body.style.cursor = 'pointer'}
              onPointerOut={() => document.body.style.cursor = 'default'}
            >
              <sphereGeometry args={[isActive ? 0.8 : 0.5, 32, 32]} />
              <meshBasicMaterial color={color} transparent opacity={isActive ? 1 : 0.6} />
              
              {isActive && (
                <Html position={[1.5, 0, 0]} center zIndexRange={[100, 0]} style={{ transition: 'all 0.3s' }}>
                  <div className="w-80 p-6 bg-surface-elevated/90 backdrop-blur-xl border border-border/50 rounded pointer-events-auto shadow-2xl">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-mono tracking-widest text-accent-green">{evt.type.toUpperCase()}</span>
                      <span className={`text-[10px] font-mono px-2 py-1 rounded bg-white/5 border ${evt.status === 'LIVE' ? 'border-accent-green text-accent-green animate-pulse' : 'border-white/10 text-text-secondary'}`}>
                        {evt.status}
                      </span>
                    </div>
                    <h3 className="text-2xl text-white font-light tracking-wide mb-3">{evt.name}</h3>
                    <p className="text-sm text-text-secondary mb-6 leading-relaxed">{evt.description}</p>
                    <div className="flex justify-between text-[10px] font-mono text-text-secondary border-t border-border/50 pt-4">
                      <span>DATE: {evt.date}</span>
                      <span>{evt.participants} ATTENDEES</span>
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveEvent(null);
                        setTargetPos(null);
                      }}
                      className="mt-6 w-full py-2 border border-border/50 text-xs font-mono text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
                    >
                      RETURN TO NETWORK
                    </button>
                  </div>
                </Html>
              )}
            </mesh>
            
            {/* Connection line to center */}
            <Line
              points={[[0,0,-10], pos.toArray()]}
              color={color}
              transparent
              opacity={isActive ? 0.3 : 0.1}
              lineWidth={isActive ? 2 : 1}
            />
          </Float>
        );
      })}
    </group>
  );
}

export function EventNetworkScene({ events }: EventNetworkSceneProps) {
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [targetPos, setTargetPos] = useState<THREE.Vector3 | null>(null);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#030305]">
      <Canvas>
        <fog attach="fog" args={["#030305", 20, 80]} />
        <CameraRig activePos={targetPos} />
        <NetworkBackdrop />
        <EventNodes 
          events={events} 
          activeEvent={activeEvent} 
          setActiveEvent={setActiveEvent} 
          setTargetPos={setTargetPos} 
        />
        
        {/* Close out when clicking on empty background */}
        <mesh 
          position={[0,0,-50]} 
          onClick={() => { setActiveEvent(null); setTargetPos(null); }}
        >
          <planeGeometry args={[1000, 1000]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </Canvas>
    </div>
  );
}
