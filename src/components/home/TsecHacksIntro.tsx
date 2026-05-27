"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

interface TsecHacksIntroProps {
  scrollProgress: number;
}

export function TsecHacksIntro({ scrollProgress }: TsecHacksIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Active between 70% and 90% scroll
  const isActive = scrollProgress >= 0.70 && scrollProgress <= 0.90;
  
  useGSAP(() => {
    if (!containerRef.current) return;
    
    if (!isActive) {
      containerRef.current.style.opacity = "0";
      containerRef.current.style.pointerEvents = "none";
      return;
    }

    // Local progress 0 to 1 within 70-90%
    const localProgress = Math.max(0, Math.min((scrollProgress - 0.70) / 0.20, 1));
    
    // Fade in during first 10%, fade out during last 10%
    let opacity = 1;
    if (localProgress < 0.1) opacity = localProgress * 10;
    else if (localProgress > 0.9) opacity = (1 - localProgress) * 10;

    // Slide up effect
    const yOffset = (1 - opacity) * 20;

    containerRef.current.style.opacity = opacity.toString();
    containerRef.current.style.transform = `translateY(${yOffset}px)`;
    containerRef.current.style.pointerEvents = "auto";

  }, [scrollProgress, isActive]);

  if (scrollProgress < 0.65 || scrollProgress > 0.95) return null;

  return (
    <div ref={containerRef} className="absolute left-0 top-1/2 -translate-y-1/2 w-full lg:w-1/2 pl-8 lg:pl-24 flex flex-col justify-center">
      <div className="text-accent-blue font-mono text-sm mb-4 tracking-[0.2em]">03 // EVENTS</div>
      <h2 className="text-5xl lg:text-6xl text-white font-light tracking-widest mb-6 leading-tight">
        TSEC <br />
        <span className="text-accent-blue">HACKS</span>
      </h2>
      <p className="text-gray-400 font-mono text-sm leading-relaxed mb-8 max-w-md">
        Our flagship 24-hour hackathon. Build scalable solutions, integrate APIs, and pitch to industry experts in an adrenaline-fueled coding marathon.
      </p>
      
      <div>
        <Link 
          href="/tsec-hacks"
          className="inline-block px-8 py-4 border border-accent-blue text-accent-blue hover:bg-accent-blue hover:text-white font-mono text-sm font-bold tracking-[0.2em] rounded transition-all duration-300 shadow-[0_0_15px_rgba(74,124,255,0.2)] hover:shadow-[0_0_30px_rgba(74,124,255,0.6)]"
        >
          VIEW PROTOCOL
        </Link>
      </div>
    </div>
  );
}
