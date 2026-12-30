"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { useDeck } from "@/hooks/useDeck";
import DeckCard from "./DeckCard";

export default function ProjectDeck() {
  const total = projects.length;
  const {
    currentIndex,
    dragOffset,
    isDragging,
    isThrowing,
    throwDirection,
    containerRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleKeyDown,
    throwCard,
    goToCard,
  } = useDeck(total);

  const visibleIndices: number[] = [];
  for (let i = 0; i < Math.min(4, total); i++) {
    visibleIndices.push((currentIndex + i) % total);
  }

  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      style={{
        background: "var(--ground-2)",
        borderTop: "1px solid var(--hair)",
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Column: Headline, Lede, Buttons */}
        <div className="lg:col-span-5 space-y-6">
          <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)] flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[var(--amber)]" />
            Selected Work
          </p>

          <h2 className="font-syne font-bold text-4xl md:text-5xl text-[var(--ink)] tracking-[-0.02em]">
            Projects<span style={{ color: "var(--amber)" }}>.</span>
          </h2>

          <p className="font-sora text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
            {total} things built in public, from full-stack web apps to ML
            systems. Swipe or use the arrow controls to flip through the deck.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/projects"
              className="font-sora text-xs uppercase tracking-[0.12em] px-5 py-2.5 rounded-full flex items-center gap-2 transition-colors duration-300 text-[var(--amber)] border border-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)]"
            >
              View All Projects <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href="https://github.com/roshith-prakash"
              target="_blank"
              rel="noreferrer"
              className="font-sora text-xs uppercase tracking-[0.12em] px-5 py-2.5 rounded-full flex items-center gap-2 transition-colors duration-300 text-[var(--ink)] border border-[var(--hair-strong)] hover:border-[var(--amber)] hover:text-[var(--amber)]"
            >
              GitHub
            </a>
          </div>

          {/* Controls helper (Desktop) */}
          <div className="hidden lg:flex items-center gap-3 pt-6">
            <button
              type="button"
              onClick={() => throwCard("left")}
              className="p-2.5 rounded-full border border-[var(--hair-strong)] text-[var(--ink-2)] hover:text-[var(--amber)] hover:border-[var(--amber)] transition-colors"
              aria-label="Previous Project Card"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => throwCard("right")}
              className="p-2.5 rounded-full border border-[var(--hair-strong)] text-[var(--ink-2)] hover:text-[var(--amber)] hover:border-[var(--amber)] transition-colors"
              aria-label="Next Project Card"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="font-sora text-[11px] text-[var(--muted)] ml-2">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Right Column: Throwable Deck */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            ref={containerRef}
            id="deck-container"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Project cards. Use arrow keys to browse."
            className="relative w-full max-w-[390px] aspect-[4/5] sm:aspect-square rounded-2xl"
            style={{
              touchAction: "pan-y",
            }}
          >
            {visibleIndices
              .slice()
              .reverse()
              .map((projIdx) => {
                const stackOffset = (projIdx - currentIndex + total) % total;
                const isTop = stackOffset === 0;
                return (
                  <DeckCard
                    key={projects[projIdx].title}
                    project={projects[projIdx]}
                    index={stackOffset}
                    projectNumber={projIdx + 1}
                    total={total}
                    isTop={isTop}
                    dragOffset={dragOffset}
                    isDragging={isDragging}
                    isThrowing={isThrowing}
                    throwDirection={throwDirection}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                  />
                );
              })}
          </div>

          {/* Mobile Prev / Next controls */}
          <div className="flex lg:hidden items-center gap-4 mt-7">
            <button
              type="button"
              onClick={() => throwCard("left")}
              className="p-2.5 rounded-full border border-[var(--hair-strong)] text-[var(--ink-2)] hover:text-[var(--amber)] hover:border-[var(--amber)] transition-colors"
              aria-label="Previous Project Card"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-sora text-xs text-[var(--muted)] tabular-nums">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => throwCard("right")}
              className="p-2.5 rounded-full border border-[var(--hair-strong)] text-[var(--ink-2)] hover:text-[var(--amber)] hover:border-[var(--amber)] transition-colors"
              aria-label="Next Project Card"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Hint line and progress dots */}
          <div className="mt-6 lg:mt-8 flex flex-col items-center gap-2">
            <p className="font-sora text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              Drag or use ← → to browse
            </p>

            <div className="flex items-center flex-wrap justify-center">
              {projects.map((p, idx) => {
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => goToCard(idx)}
                    className="p-2 flex items-center justify-center rounded-full"
                    aria-label={`Go to project ${idx + 1}: ${p.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                  >
                    <span
                      className="w-2 h-2 rounded-full transition-all duration-300 block"
                      style={{
                        backgroundColor: isCurrent
                          ? "var(--amber)"
                          : "var(--hair-underline)",
                        transform: isCurrent ? "scale(1.25)" : "scale(1)",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Outlined index numeral */}
      <span
        className="index-numeral font-syne font-extrabold select-none pointer-events-none"
        aria-hidden="true"
        style={{
          fontSize: "clamp(90px, 16vw, 200px)",
          color: "transparent",
          WebkitTextStroke: "1px var(--numeral-stroke)",
          position: "absolute",
          right: "2rem",
          bottom: "-1rem",
          lineHeight: 1,
        }}
      >
        02
      </span>
    </section>
  );
}
