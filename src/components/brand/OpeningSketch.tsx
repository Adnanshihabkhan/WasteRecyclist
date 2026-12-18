import React, { useEffect, useState } from "react";

const INTRO_FLAG_KEY = "wr_intro_seen_v3";

interface OpeningSketchProps {
  /** Force play even if returning visitor (e.g. from replay button) */
  forcePlay?: boolean;
  onComplete?: () => void;
}

export const OpeningSketch: React.FC<OpeningSketchProps> = ({
  forcePlay = false,
  onComplete,
}) => {
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [isPosterOnly, setIsPosterOnly] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const alreadySeen =
      typeof window !== "undefined" &&
      window.localStorage.getItem(INTRO_FLAG_KEY) === "1";

    if (!forcePlay && alreadySeen) {
      onComplete?.();
      return;
    }

    setVisible(true);
    setFadingOut(false);

    if (prefersReduced) {
      // Reduced-motion users: poster frame only, short clean fade
      setIsPosterOnly(true);
      setShowSkip(true);
      const t = window.setTimeout(() => {
        dismiss();
      }, 1100);
      return () => window.clearTimeout(t);
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const totalMs = isMobile ? 3000 : 8000;
    const fadeStartMs = isMobile ? 2500 : 7100;
    const skipDelayMs = isMobile ? 800 : 2000;

    const skipTimer = window.setTimeout(() => {
      setShowSkip(true);
    }, skipDelayMs);

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, fadeStartMs);

    const endTimer = window.setTimeout(() => {
      finish();
    }, totalMs);

    return () => {
      window.clearTimeout(skipTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(endTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forcePlay]);

  const finish = () => {
    try {
      window.localStorage.setItem(INTRO_FLAG_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    setFadingOut(false);
    setShowSkip(false);
    onComplete?.();
  };

  const dismiss = () => {
    setFadingOut(true);
    window.setTimeout(() => {
      finish();
    }, 350);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Waste Recyclist opening sketch"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper paper-grain transition-opacity duration-700 ease-out ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle architectural paper corner registration ticks */}
      <div className="pointer-events-none fixed inset-6 border border-rule/50 hidden sm:block" />

      {/* Center pencil-sketch SVG (pure inline SVG, no sound, <5 KB) */}
      <div className="flex flex-col items-center justify-center px-6">
        <svg
          width="320"
          height="280"
          viewBox="0 0 320 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[240px] sm:w-[320px] h-auto"
          aria-label="Pencil sketch drawing the WR recycling arrows and Waste Recyclist wordmark"
        >
          <defs>
            {/* Subtle graphite pencil displacement filter */}
            <filter id="pencil-grain" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.9"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="1.2"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>

          <g transform="translate(160, 108)" filter={isPosterOnly ? undefined : "url(#pencil-grain)"}>
            {/* Faint graphite compass construction ring */}
            <circle
              cx="0"
              cy="0"
              r="72"
              stroke="#B8B0A0"
              strokeWidth="0.7"
              strokeDasharray="3 5"
              opacity="0.45"
            />

            {/* Arrow 1: stroke by stroke */}
            <path
              className="wr-sketch-arrow-1"
              d="M 0 -64 A 64 64 0 0 1 63.0 -11.2 M 50.0 -19.5 L 63.6 -9.8 L 69.8 -25.2"
              stroke="#2C302B"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Arrow 2 */}
            <path
              className="wr-sketch-arrow-2"
              d="M 55.4 32.0 A 64 64 0 0 1 -21.8 60.2 M -8.5 55.2 L -23.6 59.5 L -16.1 73.2"
              stroke="#1B4332"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Arrow 3 */}
            <path
              className="wr-sketch-arrow-3"
              d="M -55.4 32.0 A 64 64 0 0 1 -23.8 -59.4 M -36.8 -58.2 L -22.0 -60.0 L -25.4 -44.6"
              stroke="#2C302B"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Static WR monogram inside the recycling mark */}
            <text
              x="0"
              y="10"
              textAnchor="middle"
              className="wr-sketch-wr font-serif"
              fill="#1F211E"
              fontSize="30"
              fontWeight="600"
              letterSpacing="1"
            >
              WR
            </text>
          </g>

          {/* Wordmark written beneath the mark (5-7s) */}
          <text
            x="160"
            y="228"
            textAnchor="middle"
            className="wr-sketch-wordmark font-serif"
            fill="#1F211E"
            fontSize="30"
            fontWeight="500"
            fontStyle="italic"
            letterSpacing="0.5"
          >
            Waste Recyclist
          </text>

          {/* Delicate graphite underline rule */}
          <line
            x1="70"
            y1="244"
            x2="250"
            y2="244"
            stroke="#B85437"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="wr-sketch-rule"
          />
        </svg>

        <p className="mt-2 font-serif italic text-xs text-charcoal-soft tracking-wide">
          {isPosterOnly ? "Protecting the environment through waste management" : "Delhi NCR · Circular Waste Systems"}
        </p>
      </div>

      {/* Skip button appears after 2 seconds (or immediately for poster/reduced-motion) */}
      <button
        type="button"
        onClick={dismiss}
        className={`fixed bottom-8 right-8 px-4 py-2 text-xs font-sans font-medium uppercase tracking-widest text-charcoal border border-rule bg-paper-light hover:border-forest hover:text-forest transition-opacity duration-300 ${
          showSkip ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        Skip
      </button>
    </div>
  );
};
