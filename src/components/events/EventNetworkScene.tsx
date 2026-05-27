"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { ClubEvent } from "@/data/eventsData";

interface EventNetworkSceneProps {
  events: ClubEvent[];
}

// ── Golden spiral 2D positions ──────────────────────────────────
function getEventPositions(count: number, cw: number, ch: number) {
  const cx = cw / 2;
  const cy = ch / 2;
  const radius = Math.min(cw, ch) * 0.38;

  return Array.from({ length: count }, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    const x = cx + radius * Math.cos(theta) * Math.sin(phi);
    const y = cy + radius * Math.sin(theta) * Math.sin(phi) * 0.8;
    return { x, y };
  });
}

function getStatusColor(status: string) {
  if (status === "LIVE") return "#ef4444";
  if (status === "UPCOMING") return "#4a7cff";
  return "#34d399";
}

// ── Planet configurations ────────────────────────────────────────
// Each planet has unique visual properties for canvas rendering.
interface PlanetConfig {
  name: string;
  baseRadius: number;       // relative scale 0.6–1.4
  surfaceColors: string[];  // gradient stops for the sphere body
  glowColor: string;        // atmospheric glow colour
  hasRings: boolean;
  ringColor?: string;
  hasBands: boolean;        // horizontal bands (gas giants)
  bandColor?: string;
  hasCraters: boolean;      // surface craters (rocky planets)
  craterColor?: string;
  atmosphereOpacity: number;
}

const PLANETS: PlanetConfig[] = [
  {
    // Mercury – small, grey, cratered
    name: "Mercury",
    baseRadius: 1.6,
    surfaceColors: ["#a0a0a0", "#686868", "#505050"],
    glowColor: "#8888aa",
    hasRings: false,
    hasBands: false,
    hasCraters: true,
    craterColor: "#404040",
    atmosphereOpacity: 0.08,
  },
  {
    // Venus – amber / cloudy yellow
    name: "Venus",
    baseRadius: 2.0,
    surfaceColors: ["#f0c060", "#d4943a", "#b07020"],
    glowColor: "#f0c060",
    hasRings: false,
    hasBands: false,
    hasCraters: false,
    atmosphereOpacity: 0.25,
  },
  {
    // Earth – blue & green
    name: "Earth",
    baseRadius: 2.2,
    surfaceColors: ["#4a90d9", "#2e7d32", "#1b5e20"],
    glowColor: "#64b5f6",
    hasRings: false,
    hasBands: false,
    hasCraters: false,
    atmosphereOpacity: 0.2,
  },
  {
    // Mars – red & rusty
    name: "Mars",
    baseRadius: 1.8,
    surfaceColors: ["#c0503a", "#a03020", "#802010"],
    glowColor: "#ef8060",
    hasRings: false,
    hasBands: false,
    hasCraters: true,
    craterColor: "#6b2010",
    atmosphereOpacity: 0.1,
  },
  {
    // Jupiter – large, banded, tan
    name: "Jupiter",
    baseRadius: 3.2,
    surfaceColors: ["#d4a76a", "#c08040", "#a06030"],
    glowColor: "#d4a76a",
    hasRings: false,
    hasBands: true,
    bandColor: "#b08050",
    hasCraters: false,
    atmosphereOpacity: 0.15,
  },
  {
    // Saturn – golden, ringed
    name: "Saturn",
    baseRadius: 2.8,
    surfaceColors: ["#e8d088", "#c8a850", "#a88830"],
    glowColor: "#e8d088",
    hasRings: true,
    ringColor: "#c8b87088",
    hasBands: true,
    bandColor: "#b89850",
    hasCraters: false,
    atmosphereOpacity: 0.15,
  },
  {
    // Uranus – cyan / teal
    name: "Uranus",
    baseRadius: 2.4,
    surfaceColors: ["#60d0d0", "#40a8b0", "#208890"],
    glowColor: "#60d0d0",
    hasRings: true,
    ringColor: "#60d0d044",
    hasBands: false,
    hasCraters: false,
    atmosphereOpacity: 0.18,
  },
  {
    // Neptune – deep blue / purple
    name: "Neptune",
    baseRadius: 2.4,
    surfaceColors: ["#4060e0", "#3040b0", "#202880"],
    glowColor: "#6080ff",
    hasRings: false,
    hasBands: true,
    bandColor: "#5070c0",
    hasCraters: false,
    atmosphereOpacity: 0.2,
  },
];

// ── Draw a planet on the canvas ─────────────────────────────────
function drawPlanet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  planet: PlanetConfig,
  isActive: boolean,
  statusColor: string,
  time: number,
  index: number
) {
  const baseR = (isActive ? 22 : 16) * planet.baseRadius;

  ctx.save();

  // ── Atmospheric glow ──────────────────────────────────────
  const glowR = baseR * 3.5;
  const glow = ctx.createRadialGradient(x, y, baseR * 0.5, x, y, glowR);
  glow.addColorStop(0, planet.glowColor + "50");
  glow.addColorStop(0.4, planet.glowColor + "18");
  glow.addColorStop(1, planet.glowColor + "00");
  ctx.beginPath();
  ctx.arc(x, y, glowR, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  // ── Rings (behind planet – bottom half) ───────────────────
  if (planet.hasRings) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - glowR, y, glowR * 2, glowR); // clip bottom half
    ctx.clip();
    drawRings(ctx, x, y, baseR, planet.ringColor || "#ffffff44", time, index);
    ctx.restore();
  }

  // ── Planet body ───────────────────────────────────────────
  const bodyGrad = ctx.createRadialGradient(
    x - baseR * 0.3,
    y - baseR * 0.3,
    baseR * 0.1,
    x,
    y,
    baseR
  );
  bodyGrad.addColorStop(0, planet.surfaceColors[0]);
  bodyGrad.addColorStop(0.6, planet.surfaceColors[1]);
  bodyGrad.addColorStop(1, planet.surfaceColors[2]);

  ctx.beginPath();
  ctx.arc(x, y, baseR, 0, Math.PI * 2);
  ctx.fillStyle = bodyGrad;
  ctx.shadowColor = planet.glowColor;
  ctx.shadowBlur = isActive ? 24 : 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  // ── Horizontal bands (gas giants) ─────────────────────────
  if (planet.hasBands && planet.bandColor) {
    ctx.save();
    // clip to planet circle
    ctx.beginPath();
    ctx.arc(x, y, baseR, 0, Math.PI * 2);
    ctx.clip();

    const bandCount = 5;
    for (let b = 0; b < bandCount; b++) {
      const by = y - baseR + (2 * baseR * (b + 0.5)) / bandCount;
      const bh = (baseR * 2) / bandCount * 0.35;
      ctx.fillStyle = planet.bandColor + "40";
      ctx.fillRect(x - baseR, by - bh / 2, baseR * 2, bh);
    }
    ctx.restore();
  }

  // ── Craters (rocky planets) ───────────────────────────────
  if (planet.hasCraters && planet.craterColor) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, baseR, 0, Math.PI * 2);
    ctx.clip();

    const craterSeeds = [0.2, 0.6, 0.35, 0.75, 0.5];
    const craterSeedsY = [0.3, 0.7, 0.55, 0.2, 0.8];
    for (let c = 0; c < 5; c++) {
      const cx2 = x - baseR + craterSeeds[c] * baseR * 2;
      const cy2 = y - baseR + craterSeedsY[c] * baseR * 2;
      const cr = baseR * (0.08 + c * 0.025);
      ctx.beginPath();
      ctx.arc(cx2, cy2, cr, 0, Math.PI * 2);
      ctx.fillStyle = planet.craterColor + "60";
      ctx.fill();
    }
    ctx.restore();
  }

  // ── Specular highlight ────────────────────────────────────
  const specGrad = ctx.createRadialGradient(
    x - baseR * 0.35,
    y - baseR * 0.35,
    0,
    x - baseR * 0.35,
    y - baseR * 0.35,
    baseR * 0.7
  );
  specGrad.addColorStop(0, "rgba(255,255,255,0.25)");
  specGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.arc(x, y, baseR, 0, Math.PI * 2);
  ctx.fillStyle = specGrad;
  ctx.fill();

  // ── Rings (in front of planet – top half) ─────────────────
  if (planet.hasRings) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - glowR, y - glowR, glowR * 2, glowR); // clip top half
    ctx.clip();
    drawRings(ctx, x, y, baseR, planet.ringColor || "#ffffff44", time, index);
    ctx.restore();
  }

  // ── Orbit pulse ring ──────────────────────────────────────
  const ringR = baseR + 8 + Math.sin(time * 0.6 + index * 1.2) * 4;
  ctx.beginPath();
  ctx.arc(x, y, ringR, 0, Math.PI * 2);
  ctx.strokeStyle = statusColor + "30";
  ctx.lineWidth = 1;
  ctx.stroke();

  // ── Status indicator dot ──────────────────────────────────
  const dotAngle = time * 0.4 + index;
  const dotR = ringR + 3;
  const dotX = x + Math.cos(dotAngle) * dotR;
  const dotY = y + Math.sin(dotAngle) * dotR;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 2, 0, Math.PI * 2);
  ctx.fillStyle = statusColor;
  ctx.fill();

  ctx.restore();
}

// ── Draw elliptical rings ───────────────────────────────────────
function drawRings(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  planetR: number,
  color: string,
  _time: number,
  _index: number
) {
  ctx.save();
  ctx.translate(x, y);

  const ringCount = 3;
  for (let r = 0; r < ringCount; r++) {
    const innerR = planetR * (1.4 + r * 0.25);
    const outerR = planetR * (1.55 + r * 0.25);
    ctx.beginPath();
    ctx.ellipse(0, 0, outerR, outerR * 0.3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = outerR - innerR;
    ctx.stroke();
  }

  ctx.restore();
}

// ── Main component ──────────────────────────────────────────────
export function EventNetworkScene({ events }: EventNetworkSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  const particles = useMemo(() => {
    return Array.from({ length: 300 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.3 + Math.random() * 1.5,
      speed: 0.0001 + Math.random() * 0.0005,
      drift: (Math.random() - 0.5) * 0.0003,
      opacity: 0.05 + Math.random() * 0.2,
    }));
  }, []);

  const positions = useMemo(() => {
    if (dims.w === 0) return [];
    return getEventPositions(events.length, dims.w, dims.h);
  }, [events.length, dims.w, dims.h]);

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setDims({ w: canvas.offsetWidth, h: canvas.offsetHeight });
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      const t = timeRef.current;
      timeRef.current += 0.016;

      ctx.clearRect(0, 0, cw, ch);

      const cx = cw / 2;
      const cy = ch / 2;

      // Parallax offset
      const px = mouseRef.current.x * 8;
      const py = mouseRef.current.y * 8;

      ctx.save();
      ctx.translate(px, py);

      // Draw particles
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74, 124, 255, ${p.opacity})`;
        ctx.fill();
      }

      // Draw connections and planets
      const pos = getEventPositions(events.length, cw, ch);
      for (let i = 0; i < events.length; i++) {
        const ep = pos[i];
        const evt = events[i];
        const color = getStatusColor(evt.status);
        const isActive = activeEvent === evt.id;
        const planet = PLANETS[i % PLANETS.length];

        // Connection line to center (subtle orbital path)
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ep.x, ep.y);
        ctx.strokeStyle = isActive ? `${color}50` : `${color}1a`;
        ctx.lineWidth = isActive ? 2 : 1;
        ctx.stroke();

        // Draw the planet
        drawPlanet(ctx, ep.x, ep.y, planet, isActive, color, t, i);

        // "WEEK N" label beneath the planet
        const labelR = (isActive ? 18 : 12) * planet.baseRadius;
        ctx.font = `bold 9px monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.fillText(`WEEK ${i + 1}`, ep.x, ep.y + labelR + 22);

        // Event name label
        ctx.font = "10px monospace";
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillText(evt.name, ep.x, ep.y + labelR + 34);
      }

      // ── Central star / sun ──────────────────────────────────
      const sunR = 10 + Math.sin(t * 0.5) * 2;
      const sunGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunR * 6);
      sunGlow.addColorStop(0, "#ffd06030");
      sunGlow.addColorStop(0.3, "#ffa03018");
      sunGlow.addColorStop(1, "#ffa03000");
      ctx.beginPath();
      ctx.arc(cx, cy, sunR * 6, 0, Math.PI * 2);
      ctx.fillStyle = sunGlow;
      ctx.fill();

      const sunBody = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunR);
      sunBody.addColorStop(0, "#fff8e0");
      sunBody.addColorStop(0.5, "#ffd060");
      sunBody.addColorStop(1, "#ff8020");
      ctx.beginPath();
      ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunBody;
      ctx.shadowColor = "#ffd060";
      ctx.shadowBlur = 20;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [particles, events, activeEvent]);

  const activeEvt = events.find((e) => e.id === activeEvent);

  return (
    <div
      className="absolute inset-0 w-full h-full bg-[#030305]"
      onClick={() => setActiveEvent(null)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Fog overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #030305 80%)",
        }}
      />

      {/* Clickable node overlays — larger hit areas for planets */}
      {positions.map((pos, i) => {
        const evt = events[i];
        const planet = PLANETS[i % PLANETS.length];
        const hitSize = 28 * planet.baseRadius + 16;
        return (
          <div
            key={evt.id}
            onClick={(e) => {
              e.stopPropagation();
              setActiveEvent(activeEvent === evt.id ? null : evt.id);
            }}
            onMouseOver={() => (document.body.style.cursor = "pointer")}
            onMouseOut={() => (document.body.style.cursor = "default")}
            className="absolute z-20 rounded-full"
            style={{
              left: pos.x - hitSize / 2 + mouseRef.current.x * 8,
              top: pos.y - hitSize / 2 + mouseRef.current.y * 8,
              width: hitSize,
              height: hitSize,
            }}
          />
        );
      })}

      {/* Event info card */}
      {activeEvt &&
        (() => {
          const idx = events.findIndex((e) => e.id === activeEvt.id);
          const pos = positions[idx];
          if (!pos) return null;
          const planet = PLANETS[idx % PLANETS.length];
          const cardLeft = pos.x + 30;
          const cardTop = pos.y - 80;
          return (
            <div
              className="absolute z-30 w-80 p-6 bg-surface-elevated/90 backdrop-blur-xl border border-border/50 rounded pointer-events-auto shadow-2xl"
              style={{
                left: cardLeft,
                top: cardTop,
                transition: "all 0.3s",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono tracking-widest text-white/40">
                  WEEK {idx + 1} · {planet.name.toUpperCase()}
                </span>
                <span
                  className={`text-[10px] font-mono px-2 py-1 rounded bg-white/5 border ${
                    activeEvt.status === "LIVE"
                      ? "border-accent-green text-accent-green animate-pulse"
                      : "border-white/10 text-text-secondary"
                  }`}
                >
                  {activeEvt.status}
                </span>
              </div>
              <span className="text-xs font-mono tracking-widest text-accent-green">
                {activeEvt.type.toUpperCase()}
              </span>
              <h3 className="text-2xl text-white font-light tracking-wide mb-3 mt-2">
                {activeEvt.name}
              </h3>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                {activeEvt.description}
              </p>
              <div className="flex justify-between text-[10px] font-mono text-text-secondary border-t border-border/50 pt-4">
                <span>DATE: {activeEvt.date}</span>
                <span>{activeEvt.participants} ATTENDEES</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveEvent(null);
                }}
                className="mt-6 w-full py-2 border border-border/50 text-xs font-mono text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
              >
                RETURN TO NETWORK
              </button>
            </div>
          );
        })()}
    </div>
  );
}
