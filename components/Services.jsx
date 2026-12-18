"use client";

import { motion } from "motion/react";
import { education, experience, processSteps } from "@/data/siteData";

export default function Services() {
  return (
    <>
      <section id="process" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--black)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
        <div className="mx-auto max-w-[var(--container)]">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">03. Process</p>
              <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Journey</h2>
            </div>
            <p className="text-right text-[10px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">From unclear problem to reliable product</p>
          </div>

          <div className="mt-12 grid border-y border-l border-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.article key={step.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="min-h-[260px] border-r border-[var(--border)] p-6 sm:p-8">
                <span className="font-display text-4xl font-black text-[var(--crimson-bright)]">{step.number}</span>
                <h3 className="font-display mt-16 text-3xl font-black uppercase">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--cream-muted)]">{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
        <div className="mx-auto max-w-[var(--container)]">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">04. Experience</p>
              <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Experience</h2>
            </div>
            <p className="text-right text-[10px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">Internships &amp; education</p>
          </div>

          <div className="mt-12 grid gap-px bg-[var(--border)] border border-[var(--border)] lg:grid-cols-[1.25fr_0.75fr]">
            <article className="bg-[var(--black)] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)]">Internship</p>
                  <h3 className="font-display mt-2 text-4xl font-black uppercase">{experience.role}</h3>
                </div>
                <div className="text-xs leading-6 text-[var(--cream-muted)] sm:text-right">
                  <p className="font-semibold text-[var(--cream)]">{experience.company}</p>
                  <p>{experience.period}</p>
                  <p>{experience.location}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-[var(--cream-muted)]">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--crimson-bright)]" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-[var(--black)] p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)]">Education</p>
              {education.map((item) => (
                <div key={item.degree} className="mt-6">
                  <h3 className="font-display text-3xl font-black uppercase leading-none">{item.degree}</h3>
                  <p className="mt-3 text-sm text-[var(--cream)]/80">{item.field}</p>
                  {item.institution && <p className="mt-2 text-xs text-[var(--cream-muted)]">{item.institution}</p>}
                  {item.period && <p className="mt-1 text-xs text-[var(--crimson-bright)]">{item.period}</p>}
                </div>
              ))}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
