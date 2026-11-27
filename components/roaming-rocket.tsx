"use client";

import { useEffect, useRef } from "react";

export function RoamingRocket() {
  const rocketRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rocket = rocketRef.current;
    if (!rocket) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = rocket.offsetWidth || 96;
    const height = rocket.offsetHeight || 56;
    let currentX = Math.max(width, window.innerWidth - width * 1.25);
    let currentY = Math.max(height, window.innerHeight * 0.22);
    let timer: number | undefined;
    let resizeTimer: number | undefined;

    rocket.style.left = `${currentX}px`;
    rocket.style.top = `${currentY}px`;
    rocket.style.transform = "translate3d(-50%, -50%, 0) rotate(0deg)";

    if (reducedMotion) return;

    const move = () => {
      const edge = Math.max(24, width * 0.42);
      const bottomSafeArea = window.innerWidth <= 640 ? 104 : 122;
      const minX = edge;
      const maxX = Math.max(minX, window.innerWidth - edge);
      const minY = Math.max(28, height * 0.55);
      const maxY = Math.max(minY, window.innerHeight - bottomSafeArea - height * 0.45);

      let nextX = currentX;
      let nextY = currentY;

      for (let attempt = 0; attempt < 10; attempt += 1) {
        nextX = minX + Math.random() * (maxX - minX);
        nextY = minY + Math.random() * (maxY - minY);
        if (Math.hypot(nextX - currentX, nextY - currentY) > Math.min(170, window.innerWidth * 0.28)) break;
      }

      const direction = Math.atan2(nextY - currentY, nextX - currentX) * (180 / Math.PI);
      const rotation = direction + 45;
      const travel = 2450 + Math.random() * 1050;

      rocket.style.setProperty("--rocket-travel", `${travel}ms`);
      rocket.style.left = `${nextX}px`;
      rocket.style.top = `${nextY}px`;
      rocket.style.transform = `translate3d(-50%, -50%, 0) rotate(${rotation}deg)`;

      currentX = nextX;
      currentY = nextY;
      timer = window.setTimeout(move, 3100 + Math.random() * 1500);
    };

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (timer) window.clearTimeout(timer);
        move();
      }, 350);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (timer) window.clearTimeout(timer);
      } else {
        if (timer) window.clearTimeout(timer);
        move();
      }
    };

    timer = window.setTimeout(move, 900);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (timer) window.clearTimeout(timer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <span ref={rocketRef} className="anyx-roaming-rocket" aria-hidden="true" />;
}
