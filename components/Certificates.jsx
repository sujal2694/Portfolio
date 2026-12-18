"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { certificates } from "@/data/siteData";

export default function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-24 bg-[var(--black)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
      <div className="mx-auto max-w-[var(--container)]">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">05. Certificates</p>
            <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Certificates</h2>
          </div>
          <p className="text-right text-[10px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">Courses, achievements &amp; training</p>
        </div>

        <div className="mt-12 grid gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative overflow-hidden bg-[var(--cp-black)] p-3 sm:p-5"
          >
            <div className="absolute inset-3 z-10 pointer-events-none border border-[var(--cp-cyan)]/35 sm:inset-5" />
            <div className="absolute -left-12 -top-12 h-28 w-28 rounded-full bg-[var(--cp-cyan)]/10 blur-2xl" />
            <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[var(--cp-green)]/10 blur-3xl" />
            <div className="relative z-[1] aspect-[4/3] w-full overflow-hidden bg-white">
              {certificates.length > 0 && (
                <Image
                  src="/certificate-preview.png"
                  alt={`${certificates[0].title} certificate preview`}
                  className="h-full w-full object-contain"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              )}
            </div>
          </motion.div>
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative flex min-h-full flex-col border-l border-[var(--cp-cyan)]/20 bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="absolute right-0 top-0 h-16 w-16 border-r border-t border-[var(--cp-green)]/50" />
            {certificates.length > 0 && certificates[0] ? (
              <>
                <p className="mt-4 border-l-2 border-[var(--cp-green)] pl-3 text-xs uppercase leading-5 tracking-[0.12em] text-[var(--cream-muted)]">
                  {certificates[0].issuer}<br />{certificates[0].period}
                </p>
                <h3 className="mt-6 text-3xl font-black uppercase">{certificates[0].title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--cream-muted)]">
                  {certificates[0].description}
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-3">
                  <div className="bg-[var(--cp-black)] p-3">
                    <dt className="text-[8px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">Status</dt>
                    <dd className="mt-1 text-xs font-bold uppercase text-[var(--cp-green)]">Verified</dd>
                  </div>
                  <div className="bg-[var(--cp-black)] p-3">
                    <dt className="text-[8px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">Format</dt>
                    <dd className="mt-1 text-xs font-bold uppercase text-[var(--cp-cyan)]">PDF</dd>
                  </div>
                </dl>
                <a
                  href={certificates[0].file}
                  target="_blank"
                  rel="noreferrer"
                  className="button mt-auto inline-flex h-11 w-fit items-center px-5 text-[10px] font-bold uppercase tracking-[0.12em]"
                  aria-label={`Open ${certificates[0].title} certificate PDF`}
                >
                  View certificate
                </a>
              </>
            ) : (
              <p className="text-sm text-[var(--cream-muted)]">No certificates available.</p>
            )}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
