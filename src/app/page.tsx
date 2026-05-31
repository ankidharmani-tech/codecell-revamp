"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { BootSequence } from "@/components/home/BootSequence";
import { CodecellReveal } from "@/components/home/CodecellReveal";
import { WeeklyChallengesIntro } from "@/components/home/WeeklyChallengesIntro";
import { TsecHacksIntro } from "@/components/home/TsecHacksIntro";
import { Footer } from "@/components/home/Footer";
import { useLenis } from "lenis/react";

// Dynamically import the 3D scene with ssr: false to prevent hydration errors from Math.random()
const HomeNodeScene = dynamic(() => import("@/components/home/HomeNodeScene"), { ssr: false });

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    if (lenis) {
      lenis.on("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (lenis) lenis.off("scroll", handleScroll);
    };
  }, [lenis]);

  const [isBooting, setIsBooting] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isBooting && <BootSequence onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      <main ref={containerRef} className="relative w-full bg-[#021c0e]">
        <div style={{ height: "800vh", width: "100%" }} />

        {/* Fixed Background 3D Scene */}
        {!isBooting && <HomeNodeScene scrollProgress={scrollProgress} />}
        {/* Fixed 2D Overlays */}
        {!isBooting && (
          <div className="fixed inset-0 pointer-events-none z-10">
            <div className="pointer-events-auto">
              <CodecellReveal scrollProgress={scrollProgress} />
              <WeeklyChallengesIntro scrollProgress={scrollProgress} />
              <TsecHacksIntro scrollProgress={scrollProgress} />
              <Footer scrollProgress={scrollProgress} />
            </div>
          </div>
        )}
      </main>
    </>
  );
}
