export interface PlanetConfig {
  name: string;
  /** fraction of min(vw,vh) the planet radius occupies */
  scale: number;
  surface: string[];       // 3-stop gradient
  bands: string[];         // horizontal band colours (empty = no bands)
  glowColor: string;
  glowColorAlt: string;
  hasRings: boolean;
  ringColors: string[];
  hasCraters: boolean;
  craterColor: string;
  hasContinents: boolean;
  continentColor: string;
}

export const PLANETS: PlanetConfig[] = [
  // Mercury
  { name: "Mercury", scale: 0.09, surface: ["#b8b8b8", "#7a7a7a", "#505050"], bands: [], glowColor: "#9999bb", glowColorAlt: "#6666aa", hasRings: false, ringColors: [], hasCraters: true, craterColor: "#404040", hasContinents: false, continentColor: "" },
  // Venus
  { name: "Venus", scale: 0.11, surface: ["#f5d080", "#d8a040", "#b07020"], bands: ["#e8c06040", "#c8901830"], glowColor: "#f0c060", glowColorAlt: "#d0900a", hasRings: false, ringColors: [], hasCraters: false, craterColor: "", hasContinents: false, continentColor: "" },
  // Earth — predominantly blue ocean with green continents
  { name: "Earth", scale: 0.12, surface: ["#4da6e8", "#2878c0", "#1a5090"], bands: [], glowColor: "#64b5f6", glowColorAlt: "#2196f3", hasRings: false, ringColors: [], hasCraters: false, craterColor: "", hasContinents: true, continentColor: "#3a8a50" },
  // Mars
  { name: "Mars", scale: 0.10, surface: ["#d06040", "#a83020", "#6a1810"], bands: ["#80301018"], glowColor: "#ef8060", glowColorAlt: "#c0503a", hasRings: false, ringColors: [], hasCraters: true, craterColor: "#5a1808", hasContinents: false, continentColor: "" },
  // Jupiter
  { name: "Jupiter", scale: 0.16, surface: ["#e0b878", "#c89050", "#a06830"], bands: ["#c08a4838", "#a0703030", "#d8b06828", "#90602020", "#b8904038", "#c0985030"], glowColor: "#d4a76a", glowColorAlt: "#b0854a", hasRings: false, ringColors: [], hasCraters: false, craterColor: "", hasContinents: false, continentColor: "" },
  // Saturn
  { name: "Saturn", scale: 0.14, surface: ["#f0d898", "#d0b060", "#a88830"], bands: ["#d0b06030", "#b8984828", "#e0c88020", "#c0a05830"], glowColor: "#e8d088", glowColorAlt: "#c8a850", hasRings: true, ringColors: ["#d0c08050", "#b0a06040", "#e0d09038", "#c8b07030"], hasCraters: false, craterColor: "", hasContinents: false, continentColor: "" },
  // Uranus
  { name: "Uranus", scale: 0.12, surface: ["#70e8e8", "#48b8c0", "#208890"], bands: ["#90f0f015", "#60c8d010"], glowColor: "#60d0d0", glowColorAlt: "#30a0b0", hasRings: true, ringColors: ["#60d0d030", "#40b0b820"], hasCraters: false, craterColor: "", hasContinents: false, continentColor: "" },
  // Neptune
  { name: "Neptune", scale: 0.12, surface: ["#5070f0", "#3050c0", "#182880"], bands: ["#7090ff18", "#4060d010", "#6080e815"], glowColor: "#6080ff", glowColorAlt: "#4060e0", hasRings: false, ringColors: [], hasCraters: false, craterColor: "", hasContinents: false, continentColor: "" },
];

/* ─── Draw the cinematic planet (subdued) ────────────────────── */
export function drawCinematicPlanet(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number, R: number,
  planet: PlanetConfig,
  time: number,
  isLocked: boolean,
  dimFactor: number, // 0 = normal, 1 = fully dimmed
) {
  ctx.save();
  // Planet is environmental — render at reduced brightness
  const baseAlpha = isLocked ? 0.2 : 0.7 - dimFactor * 0.35;
  ctx.globalAlpha = baseAlpha;

  // ── Layer 1: Deep space atmospheric haze (softened) ──
  for (let layer = 3; layer >= 0; layer--) {
    const hR = R * (1.8 + layer * 0.5);
    const opacity = 0.02 - layer * 0.004;
    const g = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, hR);
    g.addColorStop(0, planet.glowColor + Math.round(opacity * 255 * 2).toString(16).padStart(2, "0"));
    g.addColorStop(0.4, planet.glowColor + Math.round(opacity * 255).toString(16).padStart(2, "0"));
    g.addColorStop(1, planet.glowColor + "00");
    ctx.beginPath();
    ctx.arc(cx, cy, hR, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }

  // ── Layer 2: Atmosphere rim (softened) ──
  const rimG = ctx.createRadialGradient(cx, cy, R * 0.88, cx, cy, R * 1.2);
  rimG.addColorStop(0, planet.glowColor + "00");
  rimG.addColorStop(0.4, planet.glowColor + "18");
  rimG.addColorStop(0.7, planet.glowColor + "0c");
  rimG.addColorStop(1, planet.glowColor + "00");
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2);
  ctx.fillStyle = rimG;
  ctx.fill();

  // ── Rings behind planet (bottom half) ──
  if (planet.hasRings) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - R * 3, cy, R * 6, R * 3);
    ctx.clip();
    drawMassiveRings(ctx, cx, cy, R, planet.ringColors, time);
    ctx.restore();
  }

  // ── Layer 3: Planet body ──
  const lightX = cx - R * 0.35;
  const lightY = cy - R * 0.35;
  const bodyG = ctx.createRadialGradient(lightX, lightY, R * 0.05, cx, cy, R);
  bodyG.addColorStop(0, planet.surface[0]);
  bodyG.addColorStop(0.5, planet.surface[1]);
  bodyG.addColorStop(1, planet.surface[2]);
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = bodyG;
  ctx.fill();

  // ── Layer 4: Gradient texture bands ──
  if (planet.bands.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const bandCount = planet.bands.length;
    const bandH = (R * 2) / (bandCount + 1);
    for (let b = 0; b < bandCount; b++) {
      const by = cy - R + bandH * (b + 0.8);
      const wave = Math.sin(time * 0.15 + b * 1.3) * R * 0.02;
      ctx.beginPath();
      ctx.ellipse(cx + wave, by, R * 1.05, bandH * 0.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = planet.bands[b % planet.bands.length];
      ctx.fill();
    }
    ctx.restore();
  }

  // ── Layer 5: Craters (rocky planets) ──
  if (planet.hasCraters) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const craterSeeds = [
      [0.25, 0.35, 0.06], [0.6, 0.25, 0.045],
      [0.4, 0.6, 0.055], [0.7, 0.55, 0.04],
      [0.55, 0.4, 0.035], [0.3, 0.7, 0.05],
      [0.15, 0.55, 0.03], [0.8, 0.4, 0.038],
    ];
    for (const [sx, sy, sr] of craterSeeds) {
      const crX = cx - R + sx * R * 2;
      const crY = cy - R + sy * R * 2;
      const crR = R * sr;
      const crG = ctx.createRadialGradient(crX - crR * 0.2, crY - crR * 0.2, 0, crX, crY, crR);
      crG.addColorStop(0, planet.craterColor + "60");
      crG.addColorStop(0.6, planet.craterColor + "35");
      crG.addColorStop(1, planet.craterColor + "00");
      ctx.beginPath();
      ctx.arc(crX, crY, crR, 0, Math.PI * 2);
      ctx.fillStyle = crG;
      ctx.fill();
    }
    ctx.restore();
  }

  // ── Layer 5b: Continents (Earth-like) ──
  if (planet.hasContinents) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const continents = [
      [0.28, 0.25, 0.28, 1.3, -0.4],
      [0.22, 0.50, 0.14, 1.5, -0.3],
      [0.55, 0.22, 0.30, 1.8, 0.1],
      [0.56, 0.48, 0.16, 1.1, 0.3],
      [0.78, 0.55, 0.15, 1.2, 0.5],
      [0.40, 0.82, 0.22, 2.5, 0.0],
    ];
    for (const [rx, ry, size, elong, rot] of continents) {
      const cxp = cx - R + rx * R * 2;
      const cyp = cy - R + ry * R * 2;
      const cR = R * size;
      ctx.save();
      ctx.translate(cxp, cyp);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, cR, cR / elong, 0, 0, Math.PI * 2);
      const contG = ctx.createRadialGradient(0, 0, 0, 0, 0, cR);
      contG.addColorStop(0, planet.continentColor + "c0");
      contG.addColorStop(0.6, planet.continentColor + "90");
      contG.addColorStop(1, planet.continentColor + "30");
      ctx.fillStyle = contG;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cR * 0.3, cR * 0.2, cR * 0.6, cR * 0.4, rot * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = planet.continentColor + "70";
      ctx.fill();
      ctx.restore();
    }
    const clouds = [
      [0.15, 0.35, 0.20, 3.0, 0.2],
      [0.50, 0.15, 0.15, 2.8, -0.5],
      [0.70, 0.40, 0.18, 2.5, 0.3],
      [0.35, 0.65, 0.16, 3.2, -0.1],
      [0.80, 0.25, 0.10, 2.0, 0.6],
    ];
    for (const [rx, ry, size, elong, rot] of clouds) {
      const cxp = cx - R + rx * R * 2;
      const cyp = cy - R + ry * R * 2;
      const cR = R * size;
      ctx.save();
      ctx.translate(cxp, cyp);
      ctx.rotate(rot + time * 0.01);
      ctx.beginPath();
      ctx.ellipse(0, 0, cR, cR / elong, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fill();
      ctx.restore();
    }
    const iceCap = ctx.createRadialGradient(cx, cy - R * 0.85, 0, cx, cy - R * 0.85, R * 0.3);
    iceCap.addColorStop(0, "rgba(255,255,255,0.35)");
    iceCap.addColorStop(0.5, "rgba(220,240,255,0.15)");
    iceCap.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath();
    ctx.arc(cx, cy - R * 0.85, R * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = iceCap;
    ctx.fill();
    ctx.restore();
  }

  // ── Layer 6: Terminator shadow ──
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  const shadowG = ctx.createLinearGradient(cx - R * 1.2, cy - R, cx + R * 1.2, cy + R);
  shadowG.addColorStop(0, "rgba(0,0,0,0)");
  shadowG.addColorStop(0.45, "rgba(0,0,0,0)");
  shadowG.addColorStop(0.65, "rgba(0,0,0,0.25)");
  shadowG.addColorStop(0.85, "rgba(0,0,0,0.55)");
  shadowG.addColorStop(1, "rgba(0,0,0,0.7)");
  ctx.fillStyle = shadowG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.restore();

  // ── Layer 7: Specular highlight (reduced) ──
  const specG = ctx.createRadialGradient(
    cx - R * 0.38, cy - R * 0.38, 0,
    cx - R * 0.38, cy - R * 0.38, R * 0.55,
  );
  specG.addColorStop(0, "rgba(255,255,255,0.18)");
  specG.addColorStop(0.5, "rgba(255,255,255,0.05)");
  specG.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = specG;
  ctx.fill();

  // ── Layer 8: Limb darkening ──
  const limbG = ctx.createRadialGradient(cx, cy, R * 0.75, cx, cy, R);
  limbG.addColorStop(0, "rgba(0,0,0,0)");
  limbG.addColorStop(1, "rgba(0,0,0,0.3)");
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = limbG;
  ctx.fill();

  // ── Rings in front (top half) ──
  if (planet.hasRings) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - R * 3, cy - R * 3, R * 6, R * 3);
    ctx.clip();
    drawMassiveRings(ctx, cx, cy, R, planet.ringColors, time);
    ctx.restore();
  }

  ctx.restore();
}

export function drawMassiveRings(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number, R: number,
  colors: string[], _time: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  const ringCount = Math.max(colors.length, 3);
  for (let r = 0; r < ringCount; r++) {
    const innerR = R * (1.3 + r * 0.25);
    const outerR = innerR + R * 0.15;
    const color = colors[r % colors.length] || "#ffffff20";
    ctx.beginPath();
    ctx.ellipse(0, 0, outerR, outerR * 0.22, 0, 0, Math.PI * 2);
    ctx.ellipse(0, 0, innerR, innerR * 0.22, 0, Math.PI * 2, 0, true);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}
