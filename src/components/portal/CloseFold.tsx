import { ArrowUpRight } from "lucide-react";

interface CloseFoldProps {
  compact?: boolean;
}

export default function CloseFold({ compact = false }: CloseFoldProps) {
  return (
    <footer
      id="close"
      className={`relative ${compact ? "pt-8" : "pt-24"} pb-0 px-6 md:px-16 lg:px-24 overflow-hidden`}
      style={{
        background: "var(--ground)",
        borderTop: "1px solid var(--hair)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        {!compact && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end mb-20">
            <div>
              <p className="font-sora text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)] flex items-center gap-2 mb-3">
                <span className="w-4 h-[1px] bg-[var(--amber)]" />
                Connect
              </p>
              <h2 className="font-syne font-bold text-3xl md:text-5xl text-[var(--ink)] leading-tight">
                Let&apos;s build something
                <span style={{ color: "var(--amber)" }}>.</span>
              </h2>
              <a
                href="mailto:roshithprakash07@gmail.com"
                className="inline-block mt-4 font-sora text-sm md:text-base text-[var(--ink-2)] hover:text-[var(--amber)] transition-colors"
              >
                roshithprakash07@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap md:justify-end gap-4">
              <a
                href="https://www.linkedin.com/in/roshith-prakash/"
                target="_blank"
                rel="noreferrer"
                className="font-sora text-xs uppercase tracking-[0.12em] px-6 py-3 rounded-full flex items-center gap-2 transition-colors duration-300 text-[var(--ink)] border border-[var(--hair-strong)] hover:border-[var(--amber)] hover:text-[var(--amber)]"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/roshith-prakash"
                target="_blank"
                rel="noreferrer"
                className="font-sora text-xs uppercase tracking-[0.12em] px-6 py-3 rounded-full flex items-center gap-2 transition-colors duration-300 text-[var(--ink)] border border-[var(--hair-strong)] hover:border-[var(--amber)] hover:text-[var(--amber)]"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Hairline footer strip */}
        <div
          className={`py-6 ${compact ? "" : "border-t border-[var(--hair)]"} flex flex-col sm:flex-row justify-between items-center gap-4 font-sora text-[10.5px] uppercase tracking-[0.13em] text-[var(--muted)]`}
        >
          <span>© {new Date().getFullYear()} Roshith Prakash</span>
          <span>Crafted in Mumbai · To live is to learn</span>
        </div>
      </div>

      {/* Oversized cropped wordmark */}
      {!compact && (
        <div
          className="w-full text-center overflow-hidden pointer-events-none select-none -mb-6 md:-mb-10"
          aria-hidden="true"
        >
          <span
            className="inline-block font-syne font-extrabold whitespace-nowrap"
            style={{
              fontSize: "clamp(4.5rem, 13vw, 15rem)",
              letterSpacing: "-0.03em",
              transform: "translateY(32%)",
              color: "transparent",
              WebkitTextStroke: "1px var(--wordmark-stroke)",
              lineHeight: 0.8,
            }}
          >
            Roshith Prakash
          </span>
        </div>
      )}
    </footer>
  );
}
