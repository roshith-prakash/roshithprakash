"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PortalNav from "@/components/PortalNav";
import CloseFold from "@/components/portal/CloseFold";
import {
  getExternalLinkLabel,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { useReveal } from "@/hooks/useReveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Full Stack",
  "F1",
  "Tools",
];

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const { ref, revealed } = useReveal();
  const primaryHref = project.navigateTo || project.siteLink;
  const isExternalPrimary = !project.navigateTo && !!project.siteLink;

  const ImageInner = (
    <div className="relative w-full aspect-video overflow-hidden bg-[var(--ground)]">
      {project.imageSrc && !project.imageSrc.startsWith("TODO") ? (
        <Image
          src={project.imageSrc}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center bg-[var(--ground-2)]">
          <span className="font-sora text-[10px] uppercase tracking-[0.2em] text-[var(--amber)]">
            Preview Pending
          </span>
          <span className="font-syne font-bold text-lg text-[var(--ink)]">
            {project.title}
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--ground-2)] via-transparent to-transparent opacity-60 pointer-events-none" />
    </div>
  );

  return (
    <article
      ref={ref}
      className={`group rounded-2xl overflow-hidden flex flex-col justify-between border border-[var(--hair)] hover:border-[var(--amber)] transition-all duration-300 will-reveal ${
        revealed ? "revealed" : ""
      }`}
      style={{
        backgroundColor: "var(--ground-2)",
        transitionDelay: `${(index % 2) * 80}ms`,
        boxShadow: "var(--card-shadow-grid)",
      }}
    >
      {/* 16:9 clickable screenshot image */}
      {primaryHref ? (
        isExternalPrimary ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            className="block"
          >
            {ImageInner}
          </a>
        ) : (
          <Link
            href={primaryHref}
            aria-label={`View ${project.title} case study`}
            className="block"
          >
            {ImageInner}
          </Link>
        )
      ) : (
        ImageInner
      )}

      {/* Card body */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="font-sora text-[10px] uppercase tracking-[0.13em] text-[var(--muted)]"
              >
                {cat}
              </span>
            ))}
          </div>

          <h2 className="font-syne font-bold text-xl sm:text-2xl text-[var(--ink)] group-hover:text-[var(--amber)] transition-colors">
            {primaryHref ? (
              isExternalPrimary ? (
                <a href={primaryHref} target="_blank" rel="noreferrer">
                  {project.title}
                </a>
              ) : (
                <Link href={primaryHref}>{project.title}</Link>
              )
            ) : (
              project.title
            )}
          </h2>
          <p className="font-sora text-sm text-[var(--ink-2)] line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Bottom row */}
        <div className="pt-4 border-t border-[var(--hair)] flex items-center justify-between gap-4">
          <div>
            {project.navigateTo ? (
              <Link
                href={project.navigateTo}
                className="font-sora text-xs uppercase tracking-[0.13em] text-[var(--amber)] flex items-center gap-1.5 hover:underline"
              >
                Case Study <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <span className="font-sora text-xs uppercase tracking-[0.13em] text-[var(--muted)]">
                CLI Package
              </span>
            )}
          </div>

          <div>
            {project.siteLink && (
              <a
                href={project.siteLink}
                target="_blank"
                rel="noreferrer"
                className="font-sora text-xs uppercase tracking-[0.13em] text-[var(--teal-text)] hover:text-[var(--teal)] flex items-center gap-1.5 hover:underline transition-colors"
              >
                {getExternalLinkLabel(project.siteLink, "short")}{" "}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsContent() {
  const heroReveal = useReveal();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <div
      className="relative w-full min-h-screen font-sora selection:bg-[var(--amber)] selection:text-[var(--cta-ink)]"
      style={{
        backgroundColor: "var(--ground)",
        color: "var(--ink)",
      }}
    >
      <PortalNav />

      {/* Compact Hero Header */}
      <header
        ref={heroReveal.ref}
        className={`flex flex-col justify-end px-6 md:px-16 lg:px-24 pb-12 md:pb-16 pt-32 md:pt-40 border-b border-[var(--hair)] will-reveal ${
          heroReveal.revealed ? "revealed" : ""
        }`}
      >
        <div className="max-w-5xl mx-auto w-full">
          <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)] flex items-center gap-2 mb-4">
            <span className="w-4 h-[1px] bg-[var(--amber)]" />
            Work
          </p>
          <h1
            className="font-syne font-extrabold text-[var(--ink)] tracking-[-0.03em] leading-[1.05] mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Projects<span style={{ color: "var(--amber)" }}>.</span>
          </h1>
          <p className="font-sora text-base sm:text-xl text-[var(--ink-2)] tracking-[-0.01em] max-w-2xl leading-relaxed">
            To live is to learn, and to learn is to develop. A curated
            collection of web applications, AI platforms, and full-stack
            systems.
          </p>
        </div>
      </header>

      {/* Main Grid Section */}
      <main className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 py-12 md:py-16">
        {/* Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2.5 mb-10"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(category))
                    .length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-sora text-[11px] uppercase tracking-[0.13em] border transition-colors inline-flex items-center gap-2 ${
                  isActive
                    ? "border-[var(--amber)] text-[var(--amber)] bg-[var(--amber-tint)]"
                    : "border-[var(--hair-strong)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] bg-transparent"
                }`}
              >
                <span>{category}</span>
                <span className="text-[10px] opacity-75 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </main>

      <CloseFold />
    </div>
  );
}
