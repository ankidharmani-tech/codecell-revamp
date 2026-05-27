"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

interface WeeklyChallengesIntroProps {
  scrollProgress: number;
}

export function WeeklyChallengesIntro({ scrollProgress }: WeeklyChallengesIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Active between 40% and 60% scroll
  const isActive = scrollProgress >= 0.40 && scrollProgress <= 0.60;
  
  useGSAP(() => {
    if (!containerRef.current) return;
    
    if (!isActive) {
      containerRef.current.style.opacity = "0";
      containerRef.current.style.pointerEvents = "none";
      return;
    }

    // Local progress 0 to 1 within 40-60%
    const localProgress = Math.max(0, Math.min((scrollProgress - 0.40) / 0.20, 1));
    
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

  if (scrollProgress < 0.35 || scrollProgress > 0.65) return null;

  return (
    <div ref={containerRef} className="absolute right-0 top-1/2 -translate-y-1/2 w-full lg:w-1/2 pr-8 lg:pr-24 flex flex-col justify-center">
      <div className="text-accent-yellow font-mono text-sm mb-4 tracking-[0.2em]">02 // ARENA</div>
      <h2 className="text-5xl lg:text-6xl text-white font-light tracking-widest mb-6 leading-tight">
        WEEKLY <br />
        <span className="text-accent-green">CHALLENGES</span>
      </h2>
      <p className="text-gray-400 font-mono text-sm leading-relaxed mb-8 max-w-md">
        Deploy logic payloads against isolated network nodes. Compete globally, decrypt algorithmic problems, and escalate your rank.
      </p>
      
      <div>
        <Link 
          href="/challenges"
          className="inline-block px-8 py-4 border border-accent-green text-accent-green hover:bg-accent-green hover:text-[#021c0e] font-mono text-sm font-bold tracking-[0.2em] rounded transition-all duration-300 shadow-[0_0_15px_rgba(74,222,128,0.2)] hover:shadow-[0_0_30px_rgba(74,222,128,0.6)]"
        >
          ENTER ARENA
        </Link>
      </div>
    </div>
  );
}
