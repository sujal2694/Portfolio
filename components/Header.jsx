"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { siteData } from "@/data/siteData";
import { assets } from "@/assets/assets";

function GithubIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.93 0-1.087.389-1.979 1.024-2.675-.101-.253-.446-1.268.099-2.64 0 0 .837-.269 2.742 1.021a9.6 9.6 0 0 1 2.496-.336 9.6 9.6 0 0 1 2.496.336c1.906-1.291 2.742-1.021 2.742-1.021.545 1.372.203 2.387.099 2.64.64.696 1.024 1.587 1.024 2.675 0 3.833-2.33 4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2"
      />
    </svg>
  );
}

function LinkedinSquareIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1M8.339 18.337H5.667v-8.59h2.672zM7.003 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096m11.335 9.763h-2.669V14.16c0-.996-.018-2.277-1.388-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248h-2.667v-8.59h2.56v1.174h.037c.355-.675 1.227-1.387 2.524-1.387 2.704 0 3.203 1.778 3.203 4.092v4.71z" />
    </svg>
  );
}

export default function Header() {
  const headerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const nameParts = siteData.name.split(/\s+/).filter(Boolean);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"],
  });
  const portraitRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 18, 38]);
  const portraitRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -6, 2]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);

  return (
    <header ref={headerRef} id="home" className="relative isolate min-h-[100dvh] overflow-hidden bg-[var(--black)] pt-[88px] text-[var(--cream)]">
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
              { label: "GitHub", href: siteData.github, Icon: GithubIcon },
              { label: "LinkedIn", href: siteData.linkedin, Icon: LinkedinSquareIcon },
            ].map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--cream-muted)] transition hover:border-[var(--crimson-bright)] hover:bg-[var(--crimson-bright)]/10 hover:text-[var(--crimson-bright)]">
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.85, delay: 0.2 }}
          style={{
            rotateY: prefersReducedMotion ? 0 : portraitRotateY,
            rotateX: prefersReducedMotion ? 0 : portraitRotateX,
            scale: prefersReducedMotion ? 1 : portraitScale,
            transformPerspective: 1000,
          }}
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
