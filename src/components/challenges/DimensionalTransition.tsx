"use client";

import { motion } from "framer-motion";
import { UniverseConfig } from "@/data/challenges";
import { useEffect, useState } from "react";

export default function DimensionalTransition({
  universe,
  direction,
  onComplete
}: {
  universe: UniverseConfig;
  direction: 'enter' | 'exit';
  onComplete: () => void;
}) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // We fire onComplete halfway through the animation (when screen is fully covered)
    // Actually wait, this component just animates the clip path.
    // We will let the parent handle the two-step transition.
    const timer = setTimeout(() => {
      setIsDone(true);
      onComplete();
    }, 1000); 
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (isDone) return null;

  // enter: expands from center to cover screen
  // exit: shrinks from full screen to center revealing underneath
  const initialClipPath = direction === 'enter' ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)";
  const animateClipPath = direction === 'enter' ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)";

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ background: universe.colors.bg }}
        initial={{ clipPath: initialClipPath }}
        animate={{ clipPath: animateClipPath }}
        transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
      >
        <motion.div 
          className="absolute inset-0"
          style={{ boxShadow: `inset 0 0 100px ${universe.colors.glow}` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.0, times: [0, 0.5, 1] }}
        />
        
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-50"
          initial={{ scale: direction === 'enter' ? 0.5 : 2 }}
          animate={{ scale: direction === 'enter' ? 2 : 0.5 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <div 
              key={i}
              className="absolute h-[150%] w-[2px] origin-center"
              style={{
                background: `linear-gradient(to bottom, transparent, ${universe.colors.primary}, ${universe.colors.secondary}, transparent)`,
                transform: `rotate(${i * 15}deg)`,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
