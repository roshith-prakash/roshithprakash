"use client";

import Image from "next/image";
import PortalNav from "@/components/PortalNav";
import CloseFold from "@/components/portal/CloseFold";
import dp from "@/assets/cropped-image.png";
import { useReveal } from "@/hooks/useReveal";

const education = [
  {
    degree: "MCA",
    score: "CGPA 9.67",
    institution: "NMIMS MPSTME, Mumbai",
    period: "2025 – 2027 · Ongoing",
  },
  {
    degree: "BSc. (I.T.)",
    score: "CGPA 9.78",
    institution: "Bhavans College, Mumbai",
    period: "2020 – 2023",
  },
  {
    degree: "HSC Science (I.T.)",
    score: "77.78%",
    institution: "Bhavans College, Mumbai",
    period: "2018 – 2020",
  },
  {
    degree: "SSC",
    score: "92.20%",
    institution: "Marol Education Academy's High School",
    period: "2018",
  },
];

const personalDetails = [
  { label: "Location", value: "Andheri, Mumbai, Maharashtra, India" },
  { label: "Languages", value: "English, Hindi, Marathi, Malayalam" },
  { label: "Interests & Hobbies", value: "Writing, Football, Formula 1, Gaming" },
];

export default function AboutContent() {
  const heroReveal = useReveal();
  const bioReveal = useReveal();
  const expReveal = useReveal();
  const eduReveal = useReveal();
  const personalReveal = useReveal();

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
            About
          </p>
          <h1
            className="font-syne font-extrabold text-[var(--ink)] tracking-[-0.03em] leading-[1.05] mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Roshith Prakash<span style={{ color: "var(--amber)" }}>.</span>
          </h1>
          <p className="font-sora text-base sm:text-xl text-[var(--ink-2)] tracking-[-0.01em]">
            Full Stack Developer · Mumbai, India
          </p>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Section 1: Bio */}
        <section
          ref={bioReveal.ref}
          className={`py-16 md:py-20 border-b border-[var(--hair)] will-reveal ${
            bioReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Bio
            </span>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-8 sm:gap-12">
            <p className="font-sora text-base text-[var(--ink-2)] leading-relaxed max-w-2xl">
              Hi, I am an avid learner and full stack developer building web
              applications across the MERN stack, Next.js, TypeScript, and
              applied ML. I aspire to learn each and every day, for to live is
              to learn. Seeking opportunities where skills can be creatively
              utilized to develop interesting solutions while being resourceful
              and attaining professional growth.
            </p>

            <div className="flex-shrink-0 self-start sm:self-auto">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border border-[var(--hair-strong)] p-1 opacity-85 hover:opacity-100 transition-opacity duration-300">
                <Image
                  src={dp}
                  alt="Roshith Prakash"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Experience */}
        <section
          ref={expReveal.ref}
          className={`py-16 md:py-20 border-b border-[var(--hair)] will-reveal ${
            expReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Experience
            </span>
          </div>

          <div className="divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
              <div className="md:col-span-5 flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)] flex-shrink-0" />
                <h2 className="font-syne font-bold text-lg sm:text-xl text-[var(--ink)]">
                  MERN Developer
                </h2>
              </div>
              <div className="md:col-span-7 flex flex-col sm:flex-row sm:justify-between md:items-baseline gap-1 md:text-right pl-4 md:pl-0">
                <span className="font-sora text-sm text-[var(--ink)]">
                  WhatCode
                </span>
                <span className="font-sora text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  October 2023 – March 2024
                </span>
              </div>
              <div className="md:col-span-12 pl-4 pt-2">
                <ul className="space-y-1.5 text-xs sm:text-sm font-sora text-[var(--ink-2)]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[var(--muted)] mt-2 flex-shrink-0" />
                    <span>
                      Developed interactive and responsive front-end
                      applications using React and Tailwind CSS.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[var(--muted)] mt-2 flex-shrink-0" />
                    <span>
                      Built backend web servers and API endpoints with Node.js
                      and Express.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-[var(--muted)] mt-2 flex-shrink-0" />
                    <span>
                      Implemented data persistence with MongoDB and Prisma ORM,
                      integrating Firebase Authentication.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Education */}
        <section
          ref={eduReveal.ref}
          className={`py-16 md:py-20 border-b border-[var(--hair)] will-reveal ${
            eduReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Education
            </span>
          </div>

          <div className="divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
            {education.map((item) => (
              <div
                key={`${item.degree}-${item.period}`}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start md:items-center"
              >
                <div className="md:col-span-5 flex flex-wrap items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)] flex-shrink-0" />
                  <h2 className="font-syne font-bold text-lg sm:text-xl text-[var(--ink)]">
                    {item.degree}
                  </h2>
                  <span className="font-sora text-[11px] uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full border border-[var(--amber-border)] text-[var(--amber)] tabular-nums">
                    {item.score}
                  </span>
                </div>
                <div className="md:col-span-7 flex flex-col sm:flex-row sm:justify-between md:items-baseline gap-1 pl-4 md:pl-0 md:text-right">
                  <span className="font-sora text-sm text-[var(--ink)]">
                    {item.institution}
                  </span>
                  <span className="font-sora text-xs uppercase tracking-[0.12em] text-[var(--muted)] tabular-nums flex-shrink-0">
                    {item.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Personal */}
        <section
          ref={personalReveal.ref}
          className={`py-16 md:py-20 will-reveal ${
            personalReveal.revealed ? "revealed" : ""
          }`}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]" />
            <span className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Personal
            </span>
          </div>

          <div className="divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
            {personalDetails.map((detail) => (
              <div
                key={detail.label}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 items-baseline"
              >
                <div className="md:col-span-4 font-syne font-bold text-base sm:text-lg text-[var(--ink)]">
                  {detail.label}
                </div>
                <div className="md:col-span-8 font-sora text-sm text-[var(--ink-2)] md:text-right">
                  {detail.value}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <CloseFold />
    </div>
  );
}
