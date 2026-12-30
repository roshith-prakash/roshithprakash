"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

const RACE_PATH =
  "M -40 810 C 260 760, 420 560, 660 540 C 890 520, 960 280, 1170 300 C 1340 316, 1360 470, 1540 210";

const ECHO_PATH =
  "M -40 865 C 290 815, 455 615, 690 595 C 920 575, 995 340, 1195 360 C 1365 376, 1390 530, 1540 270";

function formatMumbaiTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function PortalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotGroupRef = useRef<SVGGElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const progressTextRef = useRef<SVGTextElement>(null);
  const crosshairRef = useRef<SVGLineElement>(null);

  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mumbaiTime, setMumbaiTime] = useState<string>("");

  // Live Mumbai clock
  useEffect(() => {
    setMumbaiTime(formatMumbaiTime());
    const timer = setInterval(() => {
      setMumbaiTime(formatMumbaiTime());
    }, 30_000);
    return () => clearInterval(timer);
  }, []);

  // Entrance + prefers-reduced-motion check
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setReducedMotion(true);
      setMounted(true);
      return;
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Interactive cursor spotlight, apex dot gliding along the exact Bézier path, and subtle scroll drift
  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;

    const totalLength = path.getTotalLength();

    // Target vs smoothed state for buttery 60fps lerp
    let targetT = 0.68;
    let currentT = 0.68;
    let targetX = 72;
    let targetY = 45;
    let currentX = 72;
    let currentY = 45;
    let scrollOffset = 0;
    let currentScroll = 0;
    let rafId = 0;
    let running = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetX = nx * 100;
      targetY = ny * 100;
      // Keep dot in the graceful visible range of the curve
      targetT = 0.14 + nx * 0.78;
    };

    const onPointerLeave = () => {
      targetT = 0.68;
      targetX = 72;
      targetY = 45;
    };

    const onScroll = () => {
      const y = window.scrollY;
      scrollOffset = Math.min(1, y / Math.max(1, window.innerHeight));
    };

    const tick = () => {
      if (!running) return;
      currentT += (targetT - currentT) * 0.065;
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      currentScroll += (scrollOffset - currentScroll) * 0.08;

      const pt = path.getPointAtLength(currentT * totalLength);

      if (dotGroupRef.current) {
        dotGroupRef.current.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)})`
        );
      }

      if (crosshairRef.current) {
        crosshairRef.current.setAttribute("x1", pt.x.toFixed(2));
        crosshairRef.current.setAttribute("x2", pt.x.toFixed(2));
        crosshairRef.current.setAttribute("y1", pt.y.toFixed(2));
        crosshairRef.current.setAttribute("y2", "900");
      }

      if (progressTextRef.current) {
        const pct = Math.round(currentT * 100);
        const sector = currentT < 0.38 ? "S1" : currentT < 0.7 ? "S2" : "S3";
        progressTextRef.current.setAttribute("x", (pt.x + 14).toFixed(2));
        progressTextRef.current.setAttribute("y", (pt.y - 14).toFixed(2));
        progressTextRef.current.textContent = `${sector} · ${String(pct).padStart(2, "0")}%`;
      }

      if (spotlightRef.current) {
        const mask = `radial-gradient(420px circle at ${currentX.toFixed(1)}% ${currentY.toFixed(1)}%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 72%)`;
        spotlightRef.current.style.maskImage = mask;
        spotlightRef.current.style.webkitMaskImage = mask;
      }

      if (line2Ref.current) {
        line2Ref.current.style.transform = `translateX(${(currentScroll * 28).toFixed(2)}px)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  const reveal = (delayMs: number): React.CSSProperties =>
    reducedMotion
      ? {}
      : {
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: `opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden pt-[58px]"
      style={{ backgroundColor: "var(--ground)" }}
    >
      {/* Ambient obsidian light washes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 64vw 50vh at 10% 94%, var(--hero-wash-amber) 0%, transparent 70%), radial-gradient(ellipse 58vw 46vh at 90% 10%, var(--hero-wash-teal) 0%, transparent 70%)",
        }}
      />

      {/* Cursor-revealed architectural dot grid */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--dot-grid) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(420px circle at 72% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 72%)",
          WebkitMaskImage:
            "radial-gradient(420px circle at 72% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 72%)",
        }}
      />

      {/* Interactive racing line + telemetry apex marker */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <defs>
          <linearGradient
            id="heroRaceLine"
            x1="120"
            y1="820"
            x2="1460"
            y2="210"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--amber)" stopOpacity="0" />
            <stop offset="28%" stopColor="var(--amber)" stopOpacity="0.4" />
            <stop offset="68%" stopColor="var(--teal-text)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--teal-text)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="heroRaceEcho"
            x1="120"
            y1="860"
            x2="1460"
            y2="280"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0" />
            <stop offset="48%" stopColor="var(--ink)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="heroCrosshair"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="var(--amber)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--amber)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint outer contour */}
        <path
          d={ECHO_PATH}
          stroke="url(#heroRaceEcho)"
          strokeWidth="1.2"
        />

        {/* Primary interactive racing line */}
        <path
          ref={pathRef}
          d={RACE_PATH}
          stroke="url(#heroRaceLine)"
          strokeWidth="1.8"
        />

        {/* Subtle vertical drop line tracking the apex marker */}
        <line
          ref={crosshairRef}
          x1="1118"
          y1="306"
          x2="1118"
          y2="900"
          stroke="url(#heroCrosshair)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Sector telemetry label gliding beside the dot */}
        <text
          ref={progressTextRef}
          x="1132"
          y="292"
          fill="var(--telemetry-text)"
          fontSize="10"
          letterSpacing="2"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          S2 · 68%
        </text>

        {/* Glowing apex marker */}
        <g ref={dotGroupRef} transform="translate(1118 306)">
          <circle r="18" fill="var(--amber)" fillOpacity="0.09" />
          <circle r="9" fill="var(--amber)" fillOpacity="0.2" />
          <circle r="3.8" fill="var(--amber)" />
        </g>
      </svg>

      {/* Main editorial content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 lg:px-24 py-20">
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sora text-[10.5px] uppercase tracking-[0.18em] text-[var(--ink-2)] mb-7"
          style={reveal(60)}
        >
          <span className="w-6 h-[1px] bg-[var(--amber)]" />
          <span>Full Stack Developer</span>
          <span className="text-[var(--sep)]">·</span>
          <span className="inline-flex items-center gap-2 tabular-nums">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--amber)] opacity-60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--amber)]" />
            </span>
            Mumbai{mumbaiTime ? ` · ${mumbaiTime} IST` : ""}
          </span>
        </div>

        <h1
          className="font-syne font-extrabold text-[var(--ink)] tracking-[-0.038em] leading-[0.94] select-none"
          style={{
            fontSize: "clamp(3.3rem, 8.8vw, 7.2rem)",
            ...reveal(140),
          }}
        >
          <span className="block">Roshith</span>
          <span
            ref={line2Ref}
            className="block will-change-transform"
          >
            Prakash
            <span
              className="inline-block transition-transform duration-300 hover:scale-125"
              style={{ color: "var(--amber)" }}
            >
              .
            </span>
          </span>
        </h1>

        <p
          className="font-sora text-base sm:text-lg text-[var(--ink-2)] max-w-md leading-relaxed mt-7"
          style={reveal(230)}
        >
          Turning coffee &amp; Mumbai midnights into clean, usable web products.
        </p>

        <div
          className="flex flex-wrap items-center gap-6 mt-10"
          style={reveal(310)}
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-sora text-xs uppercase tracking-[0.14em] px-6 py-3 rounded-full bg-[var(--amber)] text-[var(--cta-ink)] font-semibold hover:bg-[var(--amber-hover)] transition-all"
          >
            View Projects
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-sora text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:text-[var(--amber)] transition-colors border-b border-[var(--hair-underline)] hover:border-[var(--amber)] pb-1"
          >
            About Me
          </Link>
        </div>
      </div>

      {/* Quiet bottom scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--muted)] select-none pointer-events-none"
        style={reveal(420)}
      >
        <span className="font-sora text-[9.5px] uppercase tracking-[0.22em]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 opacity-70" />
      </div>
    </section>
  );
}
