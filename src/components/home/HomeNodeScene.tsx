"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";

// We keep the nodes closer together so the network lines are very visible
const NODES = [
  new THREE.Vector3(0, 0, 0),          // Hero (VoidPhase)
  new THREE.Vector3(15, 5, -30),       // Boot
  new THREE.Vector3(-15, -5, -60),     // Reveal
  new THREE.Vector3(5, 0, -90)         // Footer
];

function HubNode({ position, index, scrollProgress }: { position: THREE.Vector3, index: number, scrollProgress: number }) {
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[2, 0]} />
          <meshPhysicalMaterial 
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
        
        {/* Core Glowing Sphere */}
        <Sphere args={[0.5, 16, 16]}>
          <meshBasicMaterial color="#fef08a" />
        </Sphere>
      </Float>

      {/* The square UI reticle */}
      <Html center position={[0, 0, 0]} zIndexRange={[10, 0]}>
        <div className="w-16 h-16 border-2 border-green-500/50 flex items-center justify-center relative shadow-[0_0_15px_rgba(52,211,153,0.5)] bg-green-900/10 pointer-events-none">
           <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-400"></div>
           <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-green-400"></div>
           <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-green-400"></div>
           <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-400"></div>
           <div className="w-2 h-2 bg-green-500 rounded-sm shadow-[0_0_10px_rgba(52,211,153,1)]"></div>
        </div>
      </Html>
    </group>
  );
}

function NetworkConnections() {
  const points = NODES.map(v => [v.x, v.y, v.z] as [number, number, number]);
  const extraPoints1 = [
    [NODES[0].x, NODES[0].y, NODES[0].z],
    [NODES[2].x, NODES[2].y, NODES[2].z]
  ] as [number, number, number][];

  return (
    <group>
      <Line points={points} color="#34d399" lineWidth={3} transparent opacity={0.6} />
      <Line points={extraPoints1} color="#10b981" lineWidth={1.5} transparent opacity={0.3} />
    </group>
  );
}

function EnergyDust() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 2000;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 60;
      pos[i+1] = (Math.random() - 0.5) * 40;
      pos[i+2] = (Math.random() - 0.5) * 120 - 45;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for(let i = 2; i < particleCount * 3; i+=3) {
        positions[i] += 0.1;
        if(positions[i] > 20) positions[i] = -120;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.3} color="#6ee7b7" transparent opacity={0.8} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

function FlightCamera({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree();
  const currentTarget = useRef(new THREE.Vector3());

  useFrame((state) => {
    const nodeIndexFloat = scrollProgress * (NODES.length - 1);
    const startIndex = Math.floor(nodeIndexFloat);
    const endIndex = Math.min(startIndex + 1, NODES.length - 1);
    const lerpFactor = nodeIndexFloat - startIndex;

    const startNode = NODES[startIndex];
    const endNode = NODES[endIndex];
    
    currentTarget.current.lerpVectors(startNode, endNode, lerpFactor);
    
    const cameraTarget = currentTarget.current.clone();
    
    // Position camera so it looks at the node
    cameraTarget.z += 15;
    cameraTarget.y += 2; 
    
    // Alternate the camera shift: 
    // Node 0: shift left (target.x - 8) -> Node appears RIGHT
    // Node 1: shift right (target.x + 8) -> Node appears LEFT
    // Node 2: shift left (target.x - 8) -> Node appears RIGHT
    // Node 3: shift right (target.x + 8) -> Node appears LEFT
    const shiftX = -8 * Math.cos(nodeIndexFloat * Math.PI);
    cameraTarget.x += shiftX;
    
    cameraTarget.x += Math.sin(state.clock.elapsedTime * 0.3) * 1;
    cameraTarget.y += Math.cos(state.clock.elapsedTime * 0.2) * 1;

    camera.position.lerp(cameraTarget, 0.05);
    camera.lookAt(currentTarget.current);
  });

  return null;
}

export default function HomeNodeScene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#021c0e] z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 2, 20], fov: 50 }}>
        <fog attach="fog" args={["#021c0e", 5, 80]} />
        <ambientLight intensity={0.5} color="#34d399" />
        <directionalLight position={[10, 20, 10]} intensity={2} color="#6ee7b7" />
        
        <FlightCamera scrollProgress={scrollProgress} />
        
        <group>
          {NODES.map((node, i) => (
            <HubNode key={i} index={i} position={node} scrollProgress={scrollProgress} />
          ))}
          <NetworkConnections />
          <EnergyDust />
        </group>
      </Canvas>
    </div>
  );
}
