"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

interface ScrollOverlayProps {
  scrollProgress: number;
}

export function ScrollOverlay({ scrollProgress }: ScrollOverlayProps) {
  // Helpers to calculate opacity for sections
  const getSectionOpacity = (start: number, peak: number, end: number) => {
    if (scrollProgress < start || scrollProgress > end) return 0;
    if (scrollProgress <= peak) return (scrollProgress - start) / (peak - start);
    return 1 - (scrollProgress - peak) / (end - peak);
  };

  const section1Opacity = getSectionOpacity(0.55, 0.65, 0.72);
  const section2Opacity = getSectionOpacity(0.68, 0.75, 0.82);
  const section3Opacity = getSectionOpacity(0.78, 0.85, 0.95);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      
      {/* Section 1: WHO WE ARE */}
      <div 
        className="absolute top-1/2 left-8 md:left-24 -translate-y-1/2 max-w-xl pointer-events-auto"
        style={{ opacity: section1Opacity, transform: `translateY(${(1 - section1Opacity) * 40}px)` }}
      >
        <div className="text-mono-label mb-4 text-accent-green">// ABOUT</div>
        <h2 className="text-display-large mb-6">We are the network</h2>
        <p className="text-body text-lg text-text-secondary">
          CODECELL is more than a club. It is a living computational ecosystem where 
          algorithmic thinkers converge to build, break, and optimize the future of software.
        </p>
      </div>

      {/* Section 2: THE ARENA */}
      <div 
        className="absolute top-1/2 right-8 md:right-24 -translate-y-1/2 max-w-xl pointer-events-auto text-right"
        style={{ opacity: section2Opacity, transform: `translateY(${(1 - section2Opacity) * 40}px)` }}
      >
        <div className="text-mono-label mb-4 text-accent-yellow">// WEEKLY CHALLENGES</div>
        <h2 className="text-display-large mb-6">Enter the arena</h2>
        <p className="text-body text-lg text-text-secondary mb-8 ml-auto">
          Eight weeks. Forty nodes to unlock. A live holographic leaderboard.
          Test your mettle against the best algorithmic minds in TSEC.
        </p>
        <Link 
          href="/challenges"
          className="inline-block px-6 py-3 border border-accent-yellow text-accent-yellow text-mono hover:bg-accent-yellow/10 transition-colors"
        >
          ACCESS ARENA
        </Link>
      </div>

      {/* Section 3: EVENTS */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-2xl text-center pointer-events-auto"
        style={{ opacity: section3Opacity, transform: `translateY(${(1 - section3Opacity) * 40}px) scale(${0.9 + section3Opacity * 0.1})` }}
      >
        <div className="text-mono-label mb-4 text-accent-warm">// EVENTS</div>
        <h2 className="text-display-large mb-6">TSEC Hacks & Beyond</h2>
        <p className="text-body text-lg text-text-secondary mb-8">
          From the premier hackathon of TSEC to intense coding relays.
          Join the frequencies.
        </p>
        <div className="flex gap-4 justify-center">
          <Link 
            href="/tsec-hacks"
            className="px-6 py-3 bg-white text-black font-bold text-mono hover:bg-gray-200 transition-colors"
          >
            TSEC HACKS
          </Link>
          <Link 
            href="/events"
            className="px-6 py-3 border border-border text-white text-mono hover:border-white transition-colors"
          >
            ALL EVENTS
          </Link>
        </div>
      </div>

    </div>
  );
}
