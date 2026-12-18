"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { navItems, siteData } from "@/data/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("projects");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55%", threshold: [0.15, 0.35, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 h-[88px] border-b border-transparent px-5 transition-all duration-300 md:px-8 xl:px-[4%]">
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            scrolled ? "border-b border-[var(--border)] bg-[var(--black)]/95 backdrop-blur-xl" : "bg-gradient-to-b from-[var(--black)]/80 to-transparent"
          }`}
        />
        <div className="relative mx-auto flex h-full max-w-[var(--container)] items-center justify-between">
          <a href="#home" className="leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--crimson)]">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--crimson-bright)] md:text-[10px]">
              {siteData.role} / {siteData.location}
            </span>
            <span className="glitch mt-1 block text-sm font-bold uppercase tracking-[0.12em] text-[var(--cream)] md:text-base">
              {siteData.name}
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-1 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    isActive ? "text-[var(--cream)]" : "text-[var(--cream-muted)] hover:text-[var(--cream)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-1 h-px bg-[var(--crimson-bright)]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            className="button--ghost hidden h-10 items-center px-5 text-[10px] font-semibold uppercase tracking-[0.12em] md:flex"
          >
            {siteData.availability} <span className="ml-2 text-[var(--crimson-bright)]">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center border border-[var(--border)] lg:hidden"
            aria-label="Open menu"
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className="h-px w-full bg-[var(--cream)]" />
              <span className="h-px w-3/4 self-end bg-[var(--cream)]" />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[min(82vw,22rem)] flex-col border-l border-[var(--border)] bg-[var(--black)] p-6 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="ml-auto flex h-10 w-10 items-center justify-center border border-[var(--border)]"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
        >
          ×
        </button>
        <div className="mt-14 flex flex-col">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-between border-b border-[var(--border)] py-5 text-sm font-semibold uppercase tracking-[0.12em]"
            >
              {item.label}
              <span className="text-xs text-[var(--crimson-bright)]">{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
