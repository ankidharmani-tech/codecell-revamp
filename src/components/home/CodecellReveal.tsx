"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

interface CodecellRevealProps {
  scrollProgress: number;
}

export function CodecellReveal({ scrollProgress }: CodecellRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Active between 0% and 30% scroll
  const isActive = scrollProgress >= 0 && scrollProgress <= 0.30;
  
  useGSAP(() => {
    if (!containerRef.current) return;
    
    if (!isActive) {
      containerRef.current.style.opacity = "0";
      containerRef.current.style.pointerEvents = "none";
      return;
    }

    // Local progress 0 to 1 within 0-30%
    const localProgress = Math.min(scrollProgress / 0.30, 1);
    
    // Fade in quickly, fade out at the end
    let opacity = 1;
    if (localProgress > 0.8) opacity = (1 - localProgress) * 5;

    // Slide up effect on exit
    const yOffset = (1 - opacity) * 20;

    containerRef.current.style.opacity = opacity.toString();
    containerRef.current.style.transform = `translateY(${yOffset}px)`;
    containerRef.current.style.pointerEvents = "auto";

  }, [scrollProgress, isActive]);

  if (scrollProgress > 0.35) return null;

  return (
    <div ref={containerRef} className="absolute left-0 top-1/2 -translate-y-1/2 w-full lg:w-1/2 pl-8 lg:pl-24 flex flex-col justify-center text-left">
      <div className="text-accent-green font-mono text-sm mb-4 tracking-[0.2em] drop-shadow-md">01 // INITIATION</div>
      <h1 className="text-5xl lg:text-7xl font-light tracking-widest mb-4 text-white" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.9)' }}>
        C<span className="text-accent-yellow font-medium">0</span>DE<span className="text-[#64ffda]">CELL</span>
      </h1>
      <p className="text-sm font-mono text-text-secondary mb-8 tracking-widest uppercase drop-shadow-md">
        The Computational Infrastructure of TSEC
      </p>
      <p className="text-lg text-text-secondary font-light max-w-md leading-relaxed">
        We are a network of developers, algorithmic thinkers, and engineers focused on building the future.
      </p>
    </div>
  );
}
