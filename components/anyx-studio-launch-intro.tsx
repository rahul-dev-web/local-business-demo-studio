"use client";

import { useEffect, useRef, useState } from "react";

type AnyxLaunchIntroProps = {
  onComplete: () => void;
};

const shardNames = [
  "shard-top-left",
  "shard-top-middle",
  "shard-top-right",
  "shard-right-upper",
  "shard-right-lower",
  "shard-bottom-right",
  "shard-bottom-middle",
  "shard-bottom-left",
  "shard-left-lower",
  "shard-left-middle",
  "shard-left-upper",
  "shard-top-left-edge",
];

export default function AnyxLaunchIntro({ onComplete }: AnyxLaunchIntroProps) {
  const [shattering, setShattering] = useState(false);
  const onCompleteRef = useRef(onComplete);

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

    const shatterTimer = window.setTimeout(() => setShattering(true), 4750);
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
        <div className="anyx-intro-stars anyx-intro-stars-back" />
        <div className="anyx-intro-stars anyx-intro-stars-front" />
        <div className="anyx-intro-nebula" />

        <div className="anyx-intro-welcome">
          <span className="anyx-intro-eyebrow">A NEW CREATIVE UNIVERSE</span>
          <h1>
            WELCOME TO THE
            <strong>ANYX <em>STUDIO</em></strong>
          </h1>
          <span className="anyx-intro-subline">GAMING · DESIGN · MOTION</span>
        </div>

        <span className="anyx-intro-rocket" />
        <span className="anyx-intro-explosion" />
        <div className="anyx-intro-glass-cracks">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <g>
              <path d="M500 500 L440 405 L390 365 L355 275 L300 225 L285 150" />
              <path d="M440 405 L365 430 L300 405 L220 420 L165 385" />
              <path d="M390 365 L405 285 L380 215 L405 145" />
              <path d="M500 500 L590 415 L660 385 L715 300 L795 245 L830 165" />
              <path d="M590 415 L675 440 L755 415 L830 445 L900 420" />
              <path d="M660 385 L650 300 L690 225 L675 150" />
              <path d="M500 500 L425 585 L385 665 L315 710 L275 805 L210 855" />
              <path d="M425 585 L340 570 L265 610 L180 595 L115 640" />
              <path d="M385 665 L405 755 L365 830 L390 910" />
              <path d="M500 500 L585 590 L635 675 L715 720 L755 815 L825 875" />
              <path d="M585 590 L680 575 L755 610 L835 590 L905 640" />
              <path d="M635 675 L620 765 L675 835 L650 925" />
              <path d="M500 500 L500 365 L535 300 L520 225" />
              <path d="M500 500 L500 650 L465 730 L485 810" />
            </g>
          </svg>
        </div>
      </div>

      <div className="anyx-intro-shards" aria-hidden="true">
        {shardNames.map((name) => <span className={"anyx-intro-shard " + name} key={name} />)}
      </div>

      <button className="anyx-intro-skip" type="button" onClick={skipIntro}>
        SKIP INTRO <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
