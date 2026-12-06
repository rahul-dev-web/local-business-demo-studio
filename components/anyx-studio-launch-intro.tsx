"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

type Point = { x: number; y: number };
type Fragment = {
  points: Point[];
  clip: string;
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

    if (insideA && insideB) {
      output.push(b);
    } else if (insideA && !insideB) {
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

  // Tight, irregular impact zone creates small glass splinters around the strike.
  for (let index = 0; index < 21; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 42 + random() * 205;
    seeds.push({
      x: impact.x + Math.cos(angle) * radius,
      y: impact.y + Math.sin(angle) * radius * 0.92
    });
  }

  // Larger, uneven fractures toward the outer edge of the glass sheet.
  for (let index = 0; index < 19; index += 1) {
    seeds.push({ x: -90 + random() * 1180, y: -90 + random() * 1180 });
  }
  for (let index = 0; index < 6; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 360 + random() * 300;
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

    if (polygon.length < 3 || polygonArea(polygon) < 420) return;

    const center = polygon.reduce((sum, point) => ({
      x: sum.x + point.x / polygon.length,
      y: sum.y + point.y / polygon.length
    }), { x: 0, y: 0 });

    const dx = center.x - impact.x;
    const dy = center.y - impact.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const push = 135 + random() * 200;
    const tx = (dx / distance) * push + (random() - 0.5) * 65;
    const ty = (dy / distance) * (80 + random() * 110) + 75 + random() * 125;
    const rotation = (random() - 0.5) * 66;
    const delay = random() * 0.2;
    const clip = polygon.map(point => `${(point.x / 10).toFixed(2)}% ${(point.y / 10).toFixed(2)}%`).join(", ");

    fragments.push({
      points: polygon,
      clip,
      tx: `${(tx / 10).toFixed(2)}vw`,
      ty: `${(ty / 10).toFixed(2)}vh`,
      rotation: `${rotation.toFixed(2)}deg`,
      delay: `${delay.toFixed(3)}s`,
      origin: `${(center.x / 10).toFixed(2)}% ${(center.y / 10).toFixed(2)}%`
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

  // Fine radial stress fractures and short branches around the impact point.
  const radialCracks: string[] = [];
  for (let index = 0; index < 15; index += 1) {
    const angle = (Math.PI * 2 * index) / 15 + (random() - 0.5) * 0.12;
    const edgeDistance = 630 + random() * 160;
    const steps = 5;
    const points: Point[] = [];
    for (let step = 0; step <= steps; step += 1) {
      const progress = step / steps;
      const bend = step === 0 ? 0 : (random() - 0.5) * 26;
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
      const branchAngle = angle + (random() > 0.5 ? 1 : -1) * (0.48 + random() * 0.55);
      const branchLength = 95 + random() * 145;
      const branchMid = {
        x: branchPoint.x + Math.cos(branchAngle) * branchLength * 0.55 + (random() - 0.5) * 18,
        y: branchPoint.y + Math.sin(branchAngle) * branchLength * 0.55 + (random() - 0.5) * 18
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
  onComplete: () => void;
};

export default function AnyxLaunchIntro({ onComplete }: AnyxLaunchIntroProps) {
  const [shattering, setShattering] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const fracture = useMemo(() => buildFracture(), []);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onCompleteRef.current();
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const shatterTimer = window.setTimeout(() => setShattering(true), 4800);
    const finishTimer = window.setTimeout(() => onCompleteRef.current(), 6250);

    return () => {
      window.clearTimeout(shatterTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  const skipIntro = () => onCompleteRef.current();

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
          <defs>
            <filter id="anyx-glass-edge" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.1" />
            </filter>
          </defs>
          <g className="anyx-crack-shadow">
            {[...fracture.crackSegments, ...fracture.radialCracks].map((path, index) =>
              <path d={path} key={`shadow-${index}`} pathLength={1} />
            )}
          </g>
          <g className="anyx-crack-highlight">
            {[...fracture.crackSegments, ...fracture.radialCracks].map((path, index) =>
              <path d={path} key={`highlight-${index}`} pathLength="1" style={{ animationDelay: `${Math.min(index * 0.002, 0.24)}s` }} />
            )}
          </g>
          <g className="anyx-crack-impact-rings">
            <path d="M 500 424 C 538 419 569 450 570 485 C 574 528 540 557 500 557 C 459 558 428 530 429 489 C 427 454 457 424 500 424" />
            <path d="M 500 396 C 554 390 596 435 598 485 C 600 537 557 581 500 584 C 446 586 402 543 402 490" />
          </g>
        </svg>
      </div>

      <div className="anyx-intro-shards" aria-hidden="true">
        {fracture.fragments.map((fragment, index) => (
          <span
            className="anyx-intro-shard"
            key={index}
            style={{
              clipPath: `polygon(${fragment.clip})`,
              WebkitClipPath: `polygon(${fragment.clip})`,
              "--fragment-x": fragment.tx,
              "--fragment-y": fragment.ty,
              "--fragment-rotation": fragment.rotation,
              "--fragment-delay": fragment.delay,
              "--fragment-origin": fragment.origin
            } as CSSProperties}
          >
            <span className="anyx-intro-shard-art"><IntroArtwork /></span>
          </span>
        ))}
      </div>

      <button className="anyx-intro-skip" type="button" onClick={skipIntro}>
        SKIP INTRO <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
