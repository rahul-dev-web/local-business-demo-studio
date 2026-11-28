"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RoamingRocket({ enabled = true }: { enabled?: boolean }) {
  const rocketRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname() || "";

  useEffect(() => {
    const rocket = rocketRef.current;
    if (!rocket || !enabled) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactScreen = window.matchMedia("(max-width: 340px)").matches;
    if (reducedMotion || compactScreen) return;

    const width = rocket.offsetWidth || 96;
    const height = rocket.offsetHeight || 56;
    let currentX = Math.max(width, window.innerWidth - width * 1.25);
    let currentY = Math.max(height, window.innerHeight * 0.22);
    let timer: number | undefined;
    let resizeTimer: number | undefined;
    let stopped = false;

    rocket.style.left = currentX + "px";
    rocket.style.top = currentY + "px";
    rocket.style.transform = "translate3d(-50%, -50%, 0) rotate(0deg)";

    const pageMode = pathname.includes("/portfolio")
      ? "portfolio"
      : pathname.includes("/shop")
        ? "shop"
        : "ambient";

    const move = () => {
      if (stopped || document.visibilityState === "hidden") return;
      const edge = Math.max(28, width * 0.48);
      const bottomSafeArea = window.matchMedia("(max-width: 760px)").matches ? 178 : 132;
      const minX = edge;
      const maxX = Math.max(minX, window.innerWidth - edge);
      const minY = Math.max(90, height * 0.8);
      const maxY = Math.max(minY, window.innerHeight - bottomSafeArea - height * 0.45);
      let nextX = currentX;
      let nextY = currentY;

      for (let attempt = 0; attempt < 12; attempt += 1) {
        nextX = minX + Math.random() * (maxX - minX);
        nextY = minY + Math.random() * (maxY - minY);
        if (Math.hypot(nextX - currentX, nextY - currentY) > Math.min(190, window.innerWidth * 0.24)) break;
      }

      const direction = Math.atan2(nextY - currentY, nextX - currentX) * (180 / Math.PI);
      const rotation = direction + 45;
      const travel = pageMode === "shop" ? 3600 + Math.random() * 1000 : pageMode === "portfolio" ? 3100 + Math.random() * 900 : 2500 + Math.random() * 1000;
      const pause = pageMode === "shop" ? 5200 + Math.random() * 1800 : 3500 + Math.random() * 1500;

      rocket.style.setProperty("--rocket-travel", travel + "ms");
      rocket.style.left = nextX + "px";
      rocket.style.top = nextY + "px";
      rocket.style.transform = "translate3d(-50%, -50%, 0) rotate(" + rotation + "deg)";
      currentX = nextX;
      currentY = nextY;
      timer = window.setTimeout(move, travel + pause);
    };

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (timer) window.clearTimeout(timer);
        move();
      }, 300);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (timer) window.clearTimeout(timer);
      } else {
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(move, 800);
      }
    };

    timer = window.setTimeout(move, 1200);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopped = true;
      if (timer) window.clearTimeout(timer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, pathname]);

  const motionRestricted = pathname.startsWith("/anyx-studio/contact")
    || pathname.startsWith("/anyx-studio/login")
    || pathname.startsWith("/anyx-studio/customer")
    || pathname.startsWith("/anyx-studio/artist")
    || pathname.startsWith("/anyx-studio/admin");

  if (!enabled || motionRestricted) return null;
  return <span ref={rocketRef} className="anyx-roaming-rocket" aria-hidden="true" />;
}
