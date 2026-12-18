"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { siteData } from "@/data/siteData";
import { assets } from "@/assets/assets";

export default function Header() {
  const prefersReducedMotion = useReducedMotion();
  const nameParts = siteData.name.split(/\s+/).filter(Boolean);

  return (
    <header id="home" className="relative isolate min-h-[100dvh] overflow-hidden bg-[var(--black)] pt-[88px] text-[var(--cream)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_54%_46%,rgba(0,255,255,0.08),transparent_38%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[32%] hidden overflow-hidden whitespace-nowrap opacity-30 md:block">
        <div
          className="font-display w-full text-center text-[clamp(12rem,40vw,20rem)] font-normal uppercase leading-none tracking-[-0.08em] text-[var(--crimson)]"
          style={{ fontFamily: "var(--font-jersey)", transform: "scale(1.5, 1.5)" }}
        >
          SUJAL
        </div>
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100dvh-144px)] max-w-[var(--container)] grid-cols-1 items-center gap-8 px-5 pb-20 pt-6 sm:gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(260px,0.9fr)_minmax(0,0.8fr)] lg:gap-6 xl:px-0">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20"
        >
          <span className="font-script glitch block text-3xl md:text-4xl">Hello, I&apos;m</span>
          <h1
            className="font-display glitch mt-3 text-[clamp(4rem,7vw,7.5rem)] font-black uppercase leading-[0.8] tracking-[-0.065em] text-[var(--cream)]"
            style={{ color: "var(--cream)", textShadow: "0 0 22px rgba(0, 255, 255, 0.14)" }}
          >
            {nameParts.map((word, index) => (
              <span key={`${word}-${index}`} className="block">{word}</span>
            ))}
          </h1>
          <p className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)] sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[var(--cp-green)] shadow-[0_0_10px_var(--cp-green)] motion-safe:animate-pulse" />
            {siteData.role}
          </p>
          <p className="mt-4 max-w-[32rem] text-sm leading-6 text-[var(--cream)]/80 sm:text-base sm:leading-7">
            {siteData.bio}
          </p>

          <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--cream-subtle)]">
            <span aria-hidden="true" className="text-[var(--crimson-bright)]">⌖</span>
            Based in {siteData.location}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="button flex h-11 items-center px-5 text-[10px] font-bold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 sm:h-12 sm:px-6 sm:text-xs">
              View my work
            </a>
            <a href={siteData.resume} download className="button--ghost glitch flex h-11 items-center px-5 text-[10px] font-bold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 sm:h-12 sm:px-6 sm:text-xs">
              Resume
            </a>
          </div>

          <div className="mt-6 flex gap-2">
            {[
              ["GH", siteData.github],
              ["IN", siteData.linkedin],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label === "GH" ? "GitHub" : "LinkedIn"} className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[10px] font-bold transition hover:border-[var(--crimson-bright)] hover:bg-[var(--crimson-bright)]/10">
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.85, delay: 0.2 }}
          className="relative order-3 mx-auto h-[min(60vh,34rem)] min-h-[22rem] w-full max-w-[22rem] overflow-hidden md:order-none md:h-[min(68vh,42rem)] md:min-h-[28rem] md:max-w-none"
        >
          <Image
            src={assets.hero_img}
            alt="Portrait of Sujal Valsur"
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 100vw"
            priority
            className="object-cover object-top grayscale brightness-90 contrast-125 drop-shadow-[0_24px_48px_rgba(0,0,0,1)] -translate-y-18 rounded-2xl"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--black)] via-[var(--black)]/35 to-transparent" />
        </motion.figure>

        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay: 0.42 }}
          className="relative z-20 hidden lg:block"
        >
          <div className="border border-[var(--border)] bg-[var(--black)]/75 p-4 sm:p-5">
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)]">
              <span aria-hidden="true">+</span>
              Philosophy
            </p>
            <p className="mt-3 text-xs font-semibold leading-5 text-[var(--cream)]">&quot;{siteData.philosophy}&quot;</p>
          </div>
          <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--cream-subtle)]">Core capabilities</p>
          <div className="mt-4 space-y-5">
            {Array.isArray(siteData.strengths) &&
              siteData.strengths.map((item, idx) => {
                if (Array.isArray(item) && item.length === 2) {
                  const [title, text] = item;
                  return (
                    <div key={`${title || "strength"}-${idx}`} className="flex gap-3">
                      <span aria-hidden="true" className="mt-0.5 text-xs font-bold text-[var(--crimson-bright)]">+</span>
                      <div>
                        <p className="text-[10px] font-bold uppercase leading-4 tracking-[0.08em] text-[var(--cream)]">{title}</p>
                        <p className="mt-1 text-[10px] leading-4 text-[var(--cream-muted)]">{text}</p>
                      </div>
                    </div>
                  );
                }
                return null;
              })}
          </div>
        </motion.aside>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--black)]/85 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[var(--container)] items-center justify-between px-5 text-[9px] uppercase tracking-[0.13em] text-[var(--cream-subtle)] md:px-8 xl:px-0">
          <span>Based in {siteData.location}</span>
          <span className="hidden sm:inline">Building full-stack products</span>
          <a href="#projects" className="text-[var(--cream-muted)]">Explore selected work ↓</a>
        </div>
      </div>
    </header>
  );
}
