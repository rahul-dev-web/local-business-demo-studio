"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

type Point = { x: number; y: number };
type Fragment = {
  clip: string;
  left: string;
  top: string;
  width: string;
  height: string;
  backgroundX: string;
  backgroundY: string;
  tx: string;
  ty: string;
  rotation: string;
  delay: string;
  origin: string;
};

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function clipHalfPlane(poly: Point[], nx: number, ny: number, limit: number): Point[] {
  if (!poly.length) return [];
  const output: Point[] = [];
  for (let index = 0; index < poly.length; index += 1) {
    const a = poly[index];
    const b = poly[(index + 1) % poly.length];
    const da = nx * a.x + ny * a.y - limit;
    const db = nx * b.x + ny * b.y - limit;
    const insideA = da <= 0.00001;
    const insideB = db <= 0.00001;

    if (insideA && insideB) output.push(b);
    else if (insideA && !insideB) {
      const t = da / (da - db);
      output.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
    } else if (!insideA && insideB) {
      const t = da / (da - db);
      output.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
      output.push(b);
    }
  }
  return output;
}

function polygonArea(points: Point[]) {
  return Math.abs(points.reduce((area, point, index) => {
    const next = points[(index + 1) % points.length];
    return area + point.x * next.y - next.x * point.y;
  }, 0) / 2);
}

function buildFracture() {
  const random = seededRandom(7331);
  const impact = { x: 500, y: 485 };
  const seeds: Point[] = [];

  // Fewer, larger cells preserve irregular glass geometry without overloading mobile GPUs.
  for (let index = 0; index < 9; index += 1) {
    const angle = (Math.PI * 2 * index) / 9 + (random() - 0.5) * 0.18;
    const radius = 48 + random() * 185;
    seeds.push({
      x: impact.x + Math.cos(angle) * radius,
      y: impact.y + Math.sin(angle) * radius * 0.92
    });
  }
  for (let index = 0; index < 4; index += 1) {
    seeds.push({ x: -80 + random() * 1160, y: -80 + random() * 1160 });
  }
  for (let index = 0; index < 3; index += 1) {
    const angle = (Math.PI * 2 * index) / 3 + (random() - 0.5) * 0.2;
    const radius = 390 + random() * 180;
    seeds.push({
      x: impact.x + Math.cos(angle) * radius,
      y: impact.y + Math.sin(angle) * radius
    });
  }

  const fragments: Fragment[] = [];
  const crackSegments = new Map<string, string>();

  seeds.forEach((seed, seedIndex) => {
    let polygon: Point[] = [
      { x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 1000 }, { x: 0, y: 1000 }
    ];

    seeds.forEach((other, otherIndex) => {
      if (seedIndex === otherIndex || !polygon.length) return;
      const nx = 2 * (other.x - seed.x);
      const ny = 2 * (other.y - seed.y);
      const limit = other.x * other.x + other.y * other.y - seed.x * seed.x - seed.y * seed.y;
      polygon = clipHalfPlane(polygon, nx, ny, limit);
    });

    if (polygon.length < 3 || polygonArea(polygon) < 650) return;

    const minX = Math.min(...polygon.map(point => point.x));
    const maxX = Math.max(...polygon.map(point => point.x));
    const minY = Math.min(...polygon.map(point => point.y));
    const maxY = Math.max(...polygon.map(point => point.y));
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const center = polygon.reduce((sum, point) => ({
      x: sum.x + point.x / polygon.length,
      y: sum.y + point.y / polygon.length
    }), { x: 0, y: 0 });

    const dx = center.x - impact.x;
    const dy = center.y - impact.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const push = 135 + random() * 145;
    const tx = (dx / distance) * push + (random() - 0.5) * 42;
    const ty = (dy / distance) * (70 + random() * 75) + 62 + random() * 90;
    const rotation = (random() - 0.5) * 48;
    const delay = random() * 0.085;
    const clip = polygon.map(point =>
      `${(((point.x - minX) / spanX) * 100).toFixed(2)}% ${(((point.y - minY) / spanY) * 100).toFixed(2)}%`
    ).join(", ");

    fragments.push({
      clip,
      left: `${(minX / 10).toFixed(2)}vw`,
      top: `${(minY / 10).toFixed(2)}vh`,
      width: `${(spanX / 10).toFixed(2)}vw`,
      height: `${(spanY / 10).toFixed(2)}vh`,
      backgroundX: `-${(minX / 10).toFixed(2)}vw`,
      backgroundY: `-${(minY / 10).toFixed(2)}vh`,
      tx: `${(tx / 10).toFixed(2)}vw`,
      ty: `${(ty / 10).toFixed(2)}vh`,
      rotation: `${rotation.toFixed(2)}deg`,
      delay: `${delay.toFixed(3)}s`,
      origin: `${(((center.x - minX) / spanX) * 100).toFixed(2)}% ${(((center.y - minY) / spanY) * 100).toFixed(2)}%`
    });

    polygon.forEach((point, index) => {
      const next = polygon[(index + 1) % polygon.length];
      const onOuterEdge =
        (Math.abs(point.x) < 0.1 && Math.abs(next.x) < 0.1) ||
        (Math.abs(point.x - 1000) < 0.1 && Math.abs(next.x - 1000) < 0.1) ||
        (Math.abs(point.y) < 0.1 && Math.abs(next.y) < 0.1) ||
        (Math.abs(point.y - 1000) < 0.1 && Math.abs(next.y - 1000) < 0.1);
      if (onOuterEdge) return;
      const a = `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
      const b = `${next.x.toFixed(1)},${next.y.toFixed(1)}`;
      const key = [a, b].sort().join("|");
      if (!crackSegments.has(key)) crackSegments.set(key, `M ${a} L ${b}`);
    });
  });

  const radialCracks: string[] = [];
  for (let index = 0; index < 11; index += 1) {
    const angle = (Math.PI * 2 * index) / 11 + (random() - 0.5) * 0.1;
    const edgeDistance = 610 + random() * 150;
    const points: Point[] = [];
    for (let step = 0; step <= 4; step += 1) {
      const progress = step / 4;
      const bend = step === 0 ? 0 : (random() - 0.5) * 21;
      const radius = edgeDistance * progress;
      points.push({
        x: impact.x + Math.cos(angle) * radius + Math.cos(angle + Math.PI / 2) * bend,
        y: impact.y + Math.sin(angle) * radius + Math.sin(angle + Math.PI / 2) * bend
      });
    }
    radialCracks.push(points.map((point, pointIndex) =>
      `${pointIndex === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`
    ).join(" "));

    if (index % 2 === 0) {
      const branchPoint = points[2 + Math.floor(random() * 2)];
      const branchAngle = angle + (random() > 0.5 ? 1 : -1) * (0.5 + random() * 0.42);
      const branchLength = 85 + random() * 125;
      const branchMid = {
        x: branchPoint.x + Math.cos(branchAngle) * branchLength * 0.55,
        y: branchPoint.y + Math.sin(branchAngle) * branchLength * 0.55
      };
      const branchEnd = {
        x: branchPoint.x + Math.cos(branchAngle) * branchLength,
        y: branchPoint.y + Math.sin(branchAngle) * branchLength
      };
      radialCracks.push(`M ${branchPoint.x.toFixed(1)} ${branchPoint.y.toFixed(1)} L ${branchMid.x.toFixed(1)} ${branchMid.y.toFixed(1)} L ${branchEnd.x.toFixed(1)} ${branchEnd.y.toFixed(1)}`);
    }
  }

  return { fragments, crackSegments: [...crackSegments.values()], radialCracks };
}

function drawTrackedText(
  context: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number
) {
  const characters = Array.from(text);
  const widths = characters.map(character => context.measureText(character).width);
  const totalWidth = widths.reduce((sum, width) => sum + width, 0) + tracking * Math.max(0, characters.length - 1);
  let x = centerX - totalWidth / 2;
  characters.forEach((character, index) => {
    context.fillText(character, x, y);
    x += widths[index] + tracking;
  });
}

function makePosterTexture(): Promise<string | null> {
  return new Promise(resolve => {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const pixelRatio = Math.max(0.65, Math.min(window.devicePixelRatio || 1, 1, 1600 / width, 1200 / height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) {
      resolve(null);
      return;
    }

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.fillStyle = "#020309";
    context.fillRect(0, 0, width, height);

    const random = seededRandom(20261206);
    const nebula = context.createRadialGradient(width * 0.5, height * 0.48, 0, width * 0.5, height * 0.48, Math.max(width, height) * 0.62);
    nebula.addColorStop(0, "rgba(42, 48, 76, .16)");
    nebula.addColorStop(0.6, "rgba(19, 32, 57, .08)");
    nebula.addColorStop(1, "rgba(0, 0, 0, 0)");
    context.fillStyle = nebula;
    context.fillRect(0, 0, width, height);

    for (let index = 0; index < 112; index += 1) {
      const x = random() * width;
      const y = random() * height;
      const radius = 0.45 + random() * 0.85;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(224, 233, 255, ${(0.22 + random() * 0.62).toFixed(2)})`;
      context.fill();
    }

    const posterX = width * 0.042;
    const posterY = height * 0.055;
    const posterW = width * 0.916;
    const posterH = height * 0.89;
    const poster = context.createLinearGradient(posterX, posterY, posterX + posterW, posterY + posterH);
    poster.addColorStop(0, "rgba(9, 12, 23, .96)");
    poster.addColorStop(0.52, "rgba(4, 6, 14, .98)");
    poster.addColorStop(1, "rgba(9, 11, 22, .96)");
    context.fillStyle = poster;
    context.fillRect(posterX, posterY, posterW, posterH);
    context.strokeStyle = "rgba(220, 230, 255, .26)";
    context.lineWidth = 1;
    context.strokeRect(posterX + 0.5, posterY + 0.5, posterW - 1, posterH - 1);
    context.strokeStyle = "rgba(225, 233, 255, .14)";
    context.strokeRect(posterX + 14, posterY + 14, posterW - 28, posterH - 28);

    const glare = context.createLinearGradient(width * 0.18, height * 0.1, width * 0.82, height * 0.9);
    glare.addColorStop(0.36, "rgba(255,255,255,0)");
    glare.addColorStop(0.44, "rgba(220,232,255,.055)");
    glare.addColorStop(0.46, "rgba(255,255,255,.085)");
    glare.addColorStop(0.48, "rgba(220,232,255,.025)");
    glare.addColorStop(0.55, "rgba(255,255,255,0)");
    context.fillStyle = glare;
    context.fillRect(posterX, posterY, posterW, posterH);

    const centerX = width / 2;
    const centerY = height * 0.5;
    const utilitySize = Math.max(7, Math.min(10, width * 0.011));
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.font = `500 ${utilitySize}px "IBM Plex Mono", ui-monospace, monospace`;
    context.fillStyle = "rgba(221, 228, 249, .76)";
    drawTrackedText(context, "A NEW CREATIVE UNIVERSE", centerX, centerY - 118, utilitySize * 0.22);

    const headingSize = Math.max(18, Math.min(62, width * 0.046));
    context.font = `500 ${headingSize}px "Space Grotesk", Arial, sans-serif`;
    context.fillStyle = "#f7f8ff";
    drawTrackedText(context, "WELCOME TO THE", centerX, centerY - 54, headingSize * 0.1);

    const titleSize = Math.max(44, Math.min(147, width * 0.108));
    context.font = `700 ${titleSize}px "Space Grotesk", Arial, sans-serif`;
    const titleGradient = context.createLinearGradient(width * 0.26, 0, width * 0.74, 0);
    titleGradient.addColorStop(0, "#ffffff");
    titleGradient.addColorStop(0.46, "#e8eaf5");
    titleGradient.addColorStop(0.76, "#c7d2ee");
    titleGradient.addColorStop(1, "#ffffff");
    context.fillStyle = titleGradient;
    context.shadowColor = "rgba(166,185,240,.18)";
    context.shadowBlur = Math.min(18, width * 0.014);
    drawTrackedText(context, "ANYX STUDIO", centerX, centerY + 35, titleSize * -0.045);
    context.shadowBlur = 0;

    context.font = `500 ${utilitySize}px "IBM Plex Mono", ui-monospace, monospace`;
    context.fillStyle = "rgba(221, 228, 249, .6)";
    drawTrackedText(context, "GAMING · DESIGN · MOTION", centerX, centerY + 112, utilitySize * 0.2);

    context.textAlign = "left";
    context.font = '500 8px "IBM Plex Mono", ui-monospace, monospace';
    context.fillStyle = "rgba(211,222,247,.38)";
    context.fillText("ANYX / CREATIVE DIVISION — 001", posterX + 28, posterY + posterH - 24);

    canvas.toBlob(blob => {
      if (!blob) {
        try { resolve(canvas.toDataURL("image/webp", 0.9)); }
        catch { resolve(null); }
        return;
      }
      resolve(URL.createObjectURL(blob));
    }, "image/webp", 0.9);
  });
}

function IntroArtwork() {
  return (
    <>
      <div className="anyx-intro-stars anyx-intro-stars-back" />
      <div className="anyx-intro-stars anyx-intro-stars-front" />
      <div className="anyx-intro-nebula" />
      <div className="anyx-intro-poster">
        <div className="anyx-intro-poster-frame" />
        <div className="anyx-intro-poster-glare" />
        <div className="anyx-intro-welcome">
          <span className="anyx-intro-eyebrow">A NEW CREATIVE UNIVERSE</span>
          <h1>
            WELCOME TO THE
            <strong>ANYX <em>STUDIO</em></strong>
          </h1>
          <span className="anyx-intro-subline">GAMING · DESIGN · MOTION</span>
        </div>
        <span className="anyx-intro-poster-index">ANYX / CREATIVE DIVISION — 001</span>
      </div>
    </>
  );
}

type AnyxLaunchIntroProps = {
  onReveal: () => void;
  onComplete: () => void;
};

export default function AnyxLaunchIntro({ onReveal, onComplete }: AnyxLaunchIntroProps) {
  const [shattering, setShattering] = useState(false);
  const [posterTexture, setPosterTexture] = useState<string | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onRevealRef = useRef(onReveal);
  const fracture = useMemo(() => buildFracture(), []);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onRevealRef.current = onReveal;
  }, [onComplete, onReveal]);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    const prepareTexture = async () => {
      const fontsReady = document.fonts?.ready;
      if (fontsReady) {
        await Promise.race([
          fontsReady,
          new Promise(resolve => window.setTimeout(resolve, 250))
        ]);
      }
      const texture = await makePosterTexture();
      if (!active) {
        if (texture?.startsWith("blob:")) URL.revokeObjectURL(texture);
        return;
      }
      if (texture?.startsWith("blob:")) objectUrl = texture;
      setPosterTexture(texture);
    };

    void prepareTexture();
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useEffect(() => {
    if (!posterTexture) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onCompleteRef.current();
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const shatterTimer = window.setTimeout(() => {
      setShattering(true);
      onRevealRef.current();
    }, 4600);
    const finishTimer = window.setTimeout(() => onCompleteRef.current(), 6250);

    return () => {
      window.clearTimeout(shatterTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [posterTexture]);

  return (
    <div
      className={"anyx-launch-intro" + (shattering ? " is-shattering" : "")}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to the ANYX Studio"
    >
      <div className="anyx-intro-scene" aria-hidden="true">
        <IntroArtwork />
        <span className="anyx-intro-rocket" />
      </div>

      <span className="anyx-intro-impact" aria-hidden="true" />
      <div className="anyx-intro-glass-cracks" aria-hidden="true">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <g className="anyx-crack-shadow">
            {[...fracture.crackSegments, ...fracture.radialCracks].map((path, index) =>
              <path d={path} key={`shadow-${index}`} pathLength={1} />
            )}
          </g>
          <g className="anyx-crack-highlight">
            {[...fracture.crackSegments, ...fracture.radialCracks].map((path, index) =>
              <path d={path} key={`highlight-${index}`} pathLength={1} style={{ animationDelay: `${Math.min(index * 0.0007, 0.045)}s` }} />
            )}
          </g>
        </svg>
      </div>

      <div className="anyx-intro-shards" aria-hidden="true">
        {fracture.fragments.map((fragment, index) => (
          <span
            className="anyx-intro-shard"
            key={index}
            style={{
              backgroundImage: posterTexture ? `url("${posterTexture}")` : "none",
              clipPath: `polygon(${fragment.clip})`,
              WebkitClipPath: `polygon(${fragment.clip})`,
              "--fragment-left": fragment.left,
              "--fragment-top": fragment.top,
              "--fragment-width": fragment.width,
              "--fragment-height": fragment.height,
              "--fragment-background-x": fragment.backgroundX,
              "--fragment-background-y": fragment.backgroundY,
              "--fragment-x": fragment.tx,
              "--fragment-y": fragment.ty,
              "--fragment-rotation": fragment.rotation,
              "--fragment-delay": fragment.delay,
              "--fragment-origin": fragment.origin
            } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
