"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { languages, type Skill } from "@/data/languages";
import { useReveal } from "@/hooks/useReveal";

interface SkillGroup {
  label: string;
  accent: "amber" | "teal";
  categories: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    accent: "amber",
    categories: ["Language"],
  },
  {
    label: "Frontend & Styling",
    accent: "amber",
    categories: ["Frontend", "State Management", "Styling"],
  },
  {
    label: "Backend & Data",
    accent: "teal",
    categories: ["Backend", "Database", "ORM"],
  },
  {
    label: "Cloud, Tooling & AI",
    accent: "teal",
    categories: ["Version Control", "DevOps", "Cloud", "Testing", "AI / Data"],
  },
];

function groupSkills(items: Skill[]) {
  const matched = new Set<number>();
  const groups = SKILL_GROUPS.map((group) => {
    const groupItems = items.filter((item) => {
      if (item.category && group.categories.includes(item.category)) {
        matched.add(item.id);
        return true;
      }
      return false;
    });
    return { ...group, items: groupItems };
  });

  const remaining = items.filter((item) => !matched.has(item.id));
  if (remaining.length > 0) {
    groups[groups.length - 1].items.push(...remaining);
  }

  return groups.filter((group) => group.items.length > 0);
}

const timeline = [
  {
    role: "MCA",
    highlight: "CGPA 9.67",
    org: "NMIMS MPSTME",
    period: "2025 – 2027",
  },
  {
    role: "MERN Developer",
    highlight: null,
    org: "WhatCode",
    period: "Oct 2023 – Mar 2024",
  },
  {
    role: "BSc. (I.T.)",
    highlight: "CGPA 9.78",
    org: "Bhavans College, Mumbai",
    period: "2020 – 2023",
  },
];

export default function SkillsAndExp() {
  const { ref, revealed } = useReveal();
  const groupedSkills = groupSkills(languages);

  return (
    <section
      ref={ref}
      className={`py-24 md:py-28 px-6 md:px-16 lg:px-24 relative overflow-hidden will-reveal ${
        revealed ? "revealed" : ""
      }`}
      style={{
        background: "var(--ground)",
        borderTop: "1px solid var(--hair)",
      }}
    >
      <div className="max-w-5xl mx-auto space-y-20 relative z-10">
        {/* Section 1: Grouped Skills Grid */}
        <div>
          <div className="mb-10">
            <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)] flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[var(--amber)]" />
              Repository of Tools
            </p>
            <h2 className="font-syne font-bold text-3xl md:text-4xl text-[var(--ink)] mt-2">
              Stack &amp; Technologies
              <span style={{ color: "var(--amber)" }}>.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {groupedSkills.map((group) => (
              <div
                key={group.label}
                className="p-6 rounded-2xl border border-[var(--hair)] bg-[var(--ground-2)] flex flex-col gap-5"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hair-soft)]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor:
                          group.accent === "amber"
                            ? "var(--amber)"
                            : "var(--teal-text)",
                      }}
                    />
                    <h3 className="font-sora text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]">
                      {group.label}
                    </h3>
                  </div>
                  <span className="font-sora text-[10px] tracking-[0.12em] text-[var(--muted)] tabular-nums">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.id}
                      className="px-3.5 py-1.5 rounded-full border border-[var(--hair)] bg-[var(--ground)] font-sora text-xs text-[var(--ink)]"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Experience & Education Table */}
        <div>
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)] flex items-center gap-2">
                <span className="w-4 h-[1px] bg-[var(--teal-text)]" />
                Timeline
              </p>
              <h2 className="font-syne font-bold text-3xl md:text-4xl text-[var(--ink)] mt-2">
                Experience &amp; Education
                <span style={{ color: "var(--teal-text)" }}>.</span>
              </h2>
            </div>

            <Link
              href="/about"
              className="font-sora text-xs uppercase tracking-[0.13em] text-[var(--amber)] hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              Full Background <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Table for Desktop */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[var(--hair)]">
                  <th className="font-sora text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)] font-normal pb-4">
                    Role / Degree
                  </th>
                  <th className="font-sora text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)] font-normal pb-4">
                    Organization
                  </th>
                  <th className="font-sora text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)] font-normal pb-4 text-right">
                    Period
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hair)]">
                {timeline.map((row) => (
                  <tr key={`${row.role}-${row.org}`}>
                    <td className="py-5 font-syne font-bold text-lg md:text-2xl text-[var(--ink)]">
                      <span className="inline-flex flex-wrap items-center gap-2.5">
                        {row.role}
                        {row.highlight && (
                          <span className="font-sora font-normal text-[11px] uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full border border-[var(--amber-border)] text-[var(--amber)] tabular-nums">
                            {row.highlight}
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-5 font-sora text-sm text-[var(--ink-2)]">
                      {row.org}
                    </td>
                    <td className="py-5 font-sora text-xs uppercase tracking-[0.12em] text-[var(--muted)] text-right tabular-nums">
                      {row.period}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards for Mobile */}
          <div className="sm:hidden space-y-4">
            {timeline.map((row) => (
              <div
                key={`${row.role}-${row.org}`}
                className="p-5 rounded-xl border border-[var(--hair)] bg-[var(--ground-2)] space-y-2"
              >
                <span className="font-sora text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  {row.period}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-syne font-bold text-xl text-[var(--ink)]">
                    {row.role}
                  </h3>
                  {row.highlight && (
                    <span className="font-sora text-[10.5px] uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full border border-[var(--amber-border)] text-[var(--amber)] tabular-nums">
                      {row.highlight}
                    </span>
                  )}
                </div>
                <p className="font-sora text-xs text-[var(--ink-2)]">{row.org}</p>
              </div>
            ))}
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
        03
      </span>
    </section>
  );
}
