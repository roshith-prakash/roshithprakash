"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function PortalNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 w-full z-50 h-[58px] px-6 md:px-12 flex items-center justify-between"
        style={{
          background: "var(--nav-bg)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--hair)",
        }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="font-syne font-semibold text-[15px] text-[var(--ink)] tracking-[-0.02em] select-none hover:opacity-90 transition-opacity"
        >
          Roshith Prakash<span style={{ color: "var(--amber)" }}>.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative font-sora text-[10.5px] uppercase tracking-[0.13em] transition-colors py-1 ${
                  active
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-2)] hover:text-[var(--amber)]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--amber)]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="font-sora text-[11px] uppercase tracking-[0.13em] px-4 py-1.5 rounded-full transition-colors duration-300 border border-[var(--amber)] text-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)]"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="text-[var(--ink)] text-2xl p-2 -mr-2 rounded-md"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? <RxCross2 /> : <RxHamburgerMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-[var(--ground)] flex flex-col justify-center items-center gap-8 transition-transform duration-500 md:hidden ${
          open ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
        }`}
      >
        <Link
          href="/"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="font-syne text-2xl text-[var(--ink)]"
        >
          Roshith Prakash<span style={{ color: "var(--amber)" }}>.</span>
        </Link>
        {NAV_LINKS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`font-sora text-sm uppercase tracking-[0.14em] transition-colors flex items-center gap-2 ${
                active
                  ? "text-[var(--amber)]"
                  : "text-[var(--ink-2)] hover:text-[var(--amber)]"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]"
                />
              )}
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/contact"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="font-sora text-xs uppercase tracking-[0.14em] px-6 py-2.5 rounded-full mt-4 border border-[var(--amber)] text-[var(--amber)] bg-transparent hover:bg-[var(--amber-tint)] transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </>
  );
}
