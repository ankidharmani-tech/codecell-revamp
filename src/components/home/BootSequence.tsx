"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [charsCounted, setCharsCounted] = useState(0);
  const [isDone, setIsDone] = useState(false);
  
  const lines = useMemo(() => [
    "> initializing codecell_network...",
    "> establishing secure connection...",
    "> loading computational mesh...",
    "> mapping node topology...",
    "> access granted."
  ], []);

  const totalChars = lines.join("").length;

  useEffect(() => {
    if (charsCounted < totalChars) {
      const timer = setTimeout(() => {
        setCharsCounted(prev => prev + 2); // typing speed
      }, 30);
      return () => clearTimeout(timer);
    } else if (!isDone) {
      const timer = setTimeout(() => {
        setIsDone(true);
      }, 800); // Pause after finishing
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 500); // Fade out duration
      return () => clearTimeout(timer);
    }
  }, [charsCounted, totalChars, isDone, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-[#021c0e] crt-overlay"
        >
          <div className="w-full max-w-2xl text-accent-green font-[family-name:var(--font-mono)] text-sm md:text-base leading-relaxed text-glow-green">
            {lines.map((line, idx) => {
              // Calculate how many characters from previous lines
              const prevChars = lines.slice(0, idx).join("").length;
              if (charsCounted <= prevChars) return <div key={idx} className="h-6" />;
              
              const charsInLine = line.length;
              const charsForThisLine = Math.min(charsInLine, charsCounted - prevChars);
              const displayedText = line.substring(0, charsForThisLine);
              
              return (
                <div key={idx} className="min-h-[1.5rem]">
                  {displayedText}
                  {charsForThisLine < charsInLine && charsForThisLine > 0 && (
                    <span className="inline-block w-2 h-4 bg-accent-green animate-pulse align-middle ml-1" />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
