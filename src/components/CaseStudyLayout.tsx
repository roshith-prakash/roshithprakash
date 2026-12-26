"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import PortalNav from "./PortalNav";
import CloseFold from "./portal/CloseFold";
import { useReveal } from "@/hooks/useReveal";
import { getExternalLinkLabel } from "@/data/projects";
import type { CaseStudyData, CaseStudyExtraSection } from "@/data/caseStudies";

export interface CaseStudyNavLink {
  slug: string;
  title: string;
}

export type CaseStudyProps = Omit<CaseStudyData, "slug"> & {
  imageAlt?: string;
  prevProject?: CaseStudyNavLink | null;
  nextProject?: CaseStudyNavLink | null;
};

function ExtraSectionBlock({ extra }: { extra: CaseStudyExtraSection }) {
  const { ref, revealed } = useReveal();
  const sectionId = extra.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section
      id={sectionId}
      ref={ref}
      className={`py-14 md:py-16 border-b border-[rgba(237,231,220,0.13)] scroll-mt-24 will-reveal ${
        revealed ? "revealed" : ""
      }`}
    >
      <div className="flex items-center gap-2 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-[#42959E]" />
        <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[#858C91]">
          {extra.title}
        </span>
      </div>

      <div className="divide-y divide-[rgba(237,231,220,0.13)] border-y border-[rgba(237,231,220,0.13)]">
        {extra.items.map((item, idx) => (
          <div key={idx} className="py-3.5 flex items-start gap-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#42959E] mt-2 flex-shrink-0" />
            <span className="font-sora text-sm text-[#EDE7DC] leading-relaxed">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function CaseStudyLayout({
  title,
  oneLiner,
  techChipText,
  siteLink,
  imageSrc,
  imageAlt,
  overview,
  note,
  features,
  techStack,
  extraSections,
  prevProject,
  nextProject,
}: CaseStudyProps) {
  const heroReveal = useReveal();
  const overviewReveal = useReveal();
  const featuresReveal = useReveal();
  const stackReveal = useReveal();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasValidImage = Boolean(imageSrc && !imageSrc.startsWith("TODO"));
  const overviewParagraphs = Array.isArray(overview) ? overview : [overview];

  const groupedTech = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const item of techStack) {
      const cat = item.category || "Tools";
      const existing = map.get(cat) || [];
      existing.push(item.name);
      map.set(cat, existing);
    }
    return Array.from(map.entries());
  }, [techStack]);

  const tocItems = useMemo(() => {
    const base = [
      { id: "overview", label: "Overview" },
      { id: "features", label: "Key Features" },
      { id: "stack", label: "Tech Stack" },
    ];
    if (extraSections && extraSections.length > 0) {
      for (const sec of extraSections) {
        base.push({
          id: sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          label: sec.title,
        });
      }
    }
    return base;
  }, [extraSections]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  const externalLabel = siteLink
    ? getExternalLinkLabel(siteLink, "full")
    : null;

  const browserAddress = siteLink
    ? siteLink.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${title} · Offline Archive`;

  return (
    <div
      className="relative w-full min-h-screen font-sora selection:bg-[#E8913C] selection:text-[#0A0C0E]"
      style={{
        backgroundColor: "var(--ground)",
        color: "var(--ink)",
      }}
    >
      <PortalNav />

      {/* Compact Hero Header */}
      <header
        ref={heroReveal.ref}
        className={`flex flex-col justify-end px-6 md:px-16 lg:px-24 pb-12 md:pb-14 pt-32 md:pt-40 border-b border-[rgba(237,231,220,0.13)] will-reveal ${
          heroReveal.revealed ? "revealed" : ""
        }`}
      >
        <div className="max-w-5xl mx-auto w-full space-y-6">
          <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[#858C91] flex items-center gap-2">
            <span className="w-4 h-[1px] bg-[#E8913C]" />
            Case Study
          </p>

          <h1
            className="font-syne font-extrabold text-[#EDE7DC] tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.75rem)" }}
          >
            {title}
            <span style={{ color: "var(--amber)" }}>.</span>
          </h1>

          <p className="font-sora text-base sm:text-xl text-[#9EA5A8] tracking-[-0.01em] max-w-3xl leading-relaxed">
            {oneLiner}
          </p>

          {/* Metadata Chips */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="px-4 py-1.5 rounded-full border border-[rgba(237,231,220,0.14)] font-sora text-[10.5px] uppercase tracking-[0.14em] text-[#9EA5A8]">
              {techChipText}
            </div>

            {siteLink && externalLabel ? (
              <a
                href={siteLink}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded-full border border-[#E8913C] hover:bg-[rgba(232,145,60,0.12)] font-sora text-[10.5px] uppercase tracking-[0.14em] text-[#E8913C] flex items-center gap-1.5 transition-colors"
              >
                {externalLabel} <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : (
              <span className="px-4 py-1.5 rounded-full border border-[rgba(237,231,220,0.13)] font-sora text-[10.5px] uppercase tracking-[0.14em] text-[#858C91]">
                Offline / Dismantled
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Featured Screenshot in Sleek Browser Showcase Frame */}
      <section className="relative w-full max-w-5xl mx-auto px-6 md:px-16 lg:px-24 pt-12 pb-4">
        <div className="rounded-2xl overflow-hidden border border-[rgba(237,231,220,0.13)] bg-[#101317] shadow-[0_24px_50px_rgba(0,0,0,0.6)]">
          {/* Minimal Browser Bezel Bar */}
          <div className="h-10 px-4 bg-[#14181D] border-b border-[rgba(237,231,220,0.08)] flex items-center justify-between gap-3">
            {/* macOS Window Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block shadow-sm" />
            </div>
            <div className="font-sora text-[11px] tracking-[0.06em] text-[#858C91] truncate max-w-[320px] text-center font-medium">
              {browserAddress}
            </div>
            {hasValidImage ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="p-1.5 rounded-md text-[#858C91] hover:text-[#EDE7DC] transition-colors flex-shrink-0"
                aria-label="Expand screenshot"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="w-7" aria-hidden="true" />
            )}
          </div>

          {/* Screenshot Container - Full Image Preserved */}
          <div className="relative w-full bg-[#101317]">
            {hasValidImage ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full text-left cursor-zoom-in"
                aria-label={`View full-size screenshot of ${title}`}
              >
                <Image
                  src={imageSrc}
                  alt={imageAlt || `${title} preview`}
                  width={1860}
                  height={920}
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                  className="w-full h-auto block object-contain"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[rgba(10,12,14,0.82)] border border-[rgba(237,231,220,0.18)] text-[#EDE7DC] font-sora text-[10px] uppercase tracking-[0.12em] inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" /> Zoom
                </span>
              </button>
            ) : (
              <div className="w-full aspect-[1860/920] flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#0D1014]">
                <span className="font-sora text-[10px] uppercase tracking-[0.2em] text-[#E8913C]">
                  Preview Pending
                </span>
                <p className="font-syne font-bold text-xl sm:text-2xl text-[#EDE7DC]">
                  {title}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <main className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Mini Jump Navigation (shown on longer case studies) */}
        {extraSections && extraSections.length > 0 && (
          <nav
            aria-label="Case study sections"
            className="pt-10 pb-2 flex flex-wrap items-center gap-2"
          >
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3.5 py-1.5 rounded-full border border-[rgba(237,231,220,0.12)] text-[#9EA5A8] hover:border-[#E8913C] hover:text-[#E8913C] font-sora text-[10.5px] uppercase tracking-[0.12em] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Section 1: Overview */}
        <section
          id="overview"
          ref={overviewReveal.ref}
          className={`py-14 md:py-16 border-b border-[rgba(237,231,220,0.13)] scroll-mt-24 will-reveal ${
            overviewReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[#858C91]">
              Overview
            </span>
          </div>

          <div className="space-y-4 max-w-3xl">
            {overviewParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-sora text-base sm:text-lg text-[#9EA5A8] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {note && (
              <div className="pt-4 mt-6 border-t border-[rgba(237,231,220,0.08)]">
                <p className="font-sora text-xs sm:text-sm text-[#858C91] italic">
                  {note}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Key Features */}
        <section
          id="features"
          ref={featuresReveal.ref}
          className={`py-14 md:py-16 border-b border-[rgba(237,231,220,0.13)] scroll-mt-24 will-reveal ${
            featuresReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[#858C91]">
              Key Features
            </span>
          </div>

          <div className="divide-y divide-[rgba(237,231,220,0.13)] border-y border-[rgba(237,231,220,0.13)]">
            {features.map((feature, index) => (
              <div key={index} className="py-4 flex items-start gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C] mt-2 flex-shrink-0" />
                <span className="font-sora text-sm sm:text-base text-[#EDE7DC] leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Grouped Tech Stack */}
        <section
          id="stack"
          ref={stackReveal.ref}
          className={`py-14 md:py-16 border-b border-[rgba(237,231,220,0.13)] scroll-mt-24 will-reveal ${
            stackReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8913C]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[#858C91]">
              Tech Stack
            </span>
          </div>

          <div className="divide-y divide-[rgba(237,231,220,0.13)] border-y border-[rgba(237,231,220,0.13)]">
            {groupedTech.map(([category, items]) => (
              <div
                key={category}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-3 font-sora text-[10.5px] uppercase tracking-[0.14em] text-[#858C91]">
                  {category}
                </div>
                <div className="sm:col-span-9 flex flex-wrap gap-2">
                  {items.map((name) => (
                    <span
                      key={name}
                      className="px-3.5 py-1.5 rounded-full border border-[rgba(237,231,220,0.13)] bg-[#101317] font-sora text-xs sm:text-sm text-[#EDE7DC]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Extra Sections */}
        {extraSections &&
          extraSections.map((extra) => (
            <ExtraSectionBlock key={extra.title} extra={extra} />
          ))}

        {/* Bottom Navigation Links */}
        <section className="py-14 md:py-16 space-y-10">
          {(prevProject || nextProject) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group p-5 rounded-2xl border border-[rgba(237,231,220,0.13)] hover:border-[#E8913C] bg-[#101317] transition-colors flex flex-col gap-1.5"
                >
                  <span className="font-sora text-[10px] uppercase tracking-[0.14em] text-[#858C91] inline-flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3" /> Previous Project
                  </span>
                  <span className="font-syne font-bold text-lg text-[#EDE7DC] group-hover:text-[#E8913C] transition-colors">
                    {prevProject.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group p-5 rounded-2xl border border-[rgba(237,231,220,0.13)] hover:border-[#E8913C] bg-[#101317] transition-colors flex flex-col gap-1.5 sm:items-end sm:text-right"
                >
                  <span className="font-sora text-[10px] uppercase tracking-[0.14em] text-[#858C91] inline-flex items-center gap-1.5">
                    Next Project <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="font-syne font-bold text-lg text-[#EDE7DC] group-hover:text-[#E8913C] transition-colors">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="px-6 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[rgba(237,231,220,0.16)] text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Projects
            </Link>

            {siteLink && externalLabel && (
              <a
                href={siteLink}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[#E8913C] text-[#E8913C] bg-transparent hover:bg-[rgba(232,145,60,0.12)] transition-colors inline-flex items-center gap-2"
              >
                {externalLabel} <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </section>
      </main>

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxOpen && hasValidImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full-size screenshot`}
          className="fixed inset-0 z-[100] bg-[rgba(10,12,14,0.94)] backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 p-2.5 rounded-full border border-[rgba(237,231,220,0.2)] bg-[#101317] text-[#EDE7DC] hover:border-[#E8913C] hover:text-[#E8913C] transition-colors"
            aria-label="Close screenshot preview"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-6xl w-full max-h-[88vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={imageSrc}
              alt={imageAlt || `${title} preview`}
              width={1860}
              height={920}
              sizes="100vw"
              className="w-auto h-auto max-w-full max-h-[88vh] rounded-xl border border-[rgba(237,231,220,0.16)] object-contain"
            />
          </div>
        </div>
      )}

      <CloseFold />
    </div>
  );
}
