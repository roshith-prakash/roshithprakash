"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import PortalNav from "@/components/PortalNav";
import CloseFold from "@/components/portal/CloseFold";
import { useReveal } from "@/hooks/useReveal";

const EMAIL = "roshithprakash07@gmail.com";

export default function ContactContent() {
  const heroReveal = useReveal();
  const rowsReveal = useReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in unsupported contexts
    }
  };

  return (
    <div
      className="relative w-full min-h-screen flex flex-col justify-between font-sora selection:bg-[var(--amber)] selection:text-[var(--cta-ink)]"
      style={{
        backgroundColor: "var(--ground)",
        color: "var(--ink)",
      }}
    >
      <PortalNav />

      <div className="flex-grow">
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
              Contact
            </p>
            <h1
              className="font-syne font-extrabold text-[var(--ink)] tracking-[-0.03em] leading-[1.05] mb-4"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Let&apos;s build something
              <span style={{ color: "var(--amber)" }}>.</span>
            </h1>
            <p className="font-sora text-base sm:text-xl text-[var(--ink-2)] tracking-[-0.01em] max-w-2xl leading-relaxed">
              Interested in collaborating, discussing new engineering
              opportunities, or exploring ideas? Reach out directly through any
              of the channels below.
            </p>
          </div>
        </header>

        {/* Main Section */}
        <main className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 py-16 md:py-20">
          <div
            ref={rowsReveal.ref}
            className={`space-y-12 will-reveal ${
              rowsReveal.revealed ? "revealed" : ""
            }`}
          >
            {/* Three Hairline-Ruled Rows */}
            <div className="divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
              {/* 1. LinkedIn */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-1">
                  <h2 className="font-syne font-bold text-xl sm:text-2xl text-[var(--ink)]">
                    LinkedIn
                  </h2>
                  <p className="font-sora text-sm text-[var(--ink-2)]">
                    /in/roshith-prakash · Professional background, career
                    timeline, and recommendations
                  </p>
                </div>
                <div className="md:col-span-5 flex md:justify-end">
                  <a
                    href="https://www.linkedin.com/in/roshith-prakash/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[var(--amber)] text-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)] transition-colors inline-flex items-center gap-2"
                  >
                    Connect <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 2. Email */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-1">
                  <h2 className="font-syne font-bold text-xl sm:text-2xl text-[var(--ink)]">
                    Email
                  </h2>
                  <p className="font-sora text-sm text-[var(--ink-2)]">
                    {EMAIL} · Direct inbox for roles, inquiries, and technical
                    discussions
                  </p>
                </div>
                <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-5 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[var(--hair-strong)] text-[var(--ink)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors inline-flex items-center gap-2"
                    aria-live="polite"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--amber)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="px-6 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[var(--amber)] text-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)] transition-colors inline-flex items-center gap-2"
                  >
                    Send Email <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 3. GitHub */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-1">
                  <h2 className="font-syne font-bold text-xl sm:text-2xl text-[var(--ink)]">
                    GitHub
                  </h2>
                  <p className="font-sora text-sm text-[var(--ink-2)]">
                    github.com/roshith-prakash · Source repositories,
                    open-source projects, and commit history
                  </p>
                </div>
                <div className="md:col-span-5 flex md:justify-end">
                  <a
                    href="https://github.com/roshith-prakash"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-2.5 rounded-full font-sora text-xs uppercase tracking-[0.13em] border border-[var(--amber)] text-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)] transition-colors inline-flex items-center gap-2"
                  >
                    View Code <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Fine print line */}
            <div className="pt-2">
              <p className="font-sora text-xs text-[var(--muted)] tracking-[0.02em] leading-relaxed">
                Available for full-time software engineering roles and
                collaborations · Replies typically sent within 24 to 48 hours.
              </p>
            </div>
          </div>
        </main>
      </div>

      <CloseFold compact />
    </div>
  );
}
