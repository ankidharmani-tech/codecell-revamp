"use client";

import { motion } from "framer-motion";
import { EventNetworkScene } from "@/components/events/EventNetworkScene";
import { events } from "@/data/eventsData";

export default function EventsPage() {
  return (
    <main className="h-screen w-full bg-[#030305] text-text-primary relative overflow-hidden flex flex-col">
      {/* 2D Canvas Background & Interactive Nodes */}
      <EventNetworkScene events={events} />

      {/* HTML Overlay: Title & Filters (Minimal UI to let 3D shine) */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-mono-label text-accent-green mb-2 tracking-[0.3em] text-[10px]">
                {'// TRANSMISSION_LOG_ACTIVE'}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-2xl md:text-4xl font-light tracking-wide text-white">
                EVENTS NETWORK
              </h1>
            </div>
            
            <div className="hidden md:flex flex-col text-right">
              <span className="text-mono text-[10px] text-text-secondary tracking-[0.2em] mb-1">NETWORK_STATUS</span>
              <span className="text-sm font-mono text-accent-yellow tracking-widest flex items-center gap-2 justify-end">
                <span className="w-1.5 h-1.5 bg-accent-yellow rounded-full animate-pulse" />
                ONLINE
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* HUD Elements */}
      <div className="absolute bottom-12 left-12 z-10 pointer-events-none hidden md:block">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col gap-1 text-[10px] font-mono tracking-widest text-text-secondary/50"
        >
          <span>LMB: SELECT_NODE</span>
          <span>DRAG: ROTATE_VIEW</span>
          <span>SCROLL: ZOOM_LAYER</span>
        </motion.div>
      </div>
    </main>
  );
}
