"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { certificates, education, experience, processSteps } from "@/data/siteData";
import ScrollReveal from "@/components/ScrollReveal";

export default function Services() {
  const journeyRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = journeyRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSteps = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const currentStep = visibleSteps[0]?.target.getAttribute("data-journey-step");
        if (currentStep !== null && currentStep !== undefined) {
          setActiveStep(Number(currentStep));
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    section.querySelectorAll("[data-journey-step]").forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const currentStep = processSteps[activeStep] || processSteps[0];

  return (
    <>
      <section ref={journeyRef} id="process" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--black)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
        <ScrollReveal className="mx-auto max-w-[var(--container)]">
          <div className="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">03. Process / {String(processSteps.length).padStart(2, "0")} stages</p>
              <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Journey</h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-[var(--cream-muted)] md:justify-self-end md:text-right">
              A clear path from understanding a problem to delivering a reliable product.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 lg:gap-24">
            <aside className="h-fit md:sticky md:top-28">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--cream-subtle)]">
                Current stage
              </p>
              <div className="mt-4 flex items-center gap-4">
                <motion.span
                  key={currentStep.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                  className="font-display text-[clamp(6rem,15vw,11rem)] font-black leading-[0.75] tracking-[-0.1em] text-[var(--cream)]"
                >
                  {currentStep.number}
                </motion.span>
                <span className="h-16 w-px bg-[var(--border-strong)]" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)]">
                    Step {String(activeStep + 1).padStart(2, "0")} / {String(processSteps.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 max-w-40 text-lg font-bold uppercase leading-6 text-[var(--cream)] sm:text-xl">
                    {currentStep.title}
                  </h3>
                </div>
              </div>
              <p className="mt-6 max-w-sm text-xs leading-6 text-[var(--cream-muted)]">
                {currentStep.description}
              </p>
              <div
                className="mt-8 h-px w-full max-w-xs bg-[var(--border)]"
                role="progressbar"
                aria-label="Journey progress"
                aria-valuemin={1}
                aria-valuemax={processSteps.length}
                aria-valuenow={activeStep + 1}
              >
                <motion.div
                  className="h-full bg-[var(--crimson-bright)]"
                  animate={{ width: `${((activeStep + 1) / processSteps.length) * 100}%` }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeOut" }}
                />
              </div>
            </aside>

            <div className="relative border-l border-[var(--border)] pl-6 sm:pl-10">
              <div aria-hidden="true" className="pointer-events-none absolute -left-px top-0 h-full w-px origin-top bg-[var(--crimson-bright)]/25" />
              <div className="space-y-16 sm:space-y-24">
                {processSteps.map((step, index) => {
                  const isActive = index === activeStep;

                  return (
                    <motion.article
                      key={step.title}
                      data-journey-step={index}
                      initial={prefersReducedMotion ? false : { opacity: 0.35, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : index * 0.06, ease: "easeOut" }}
                      className="relative min-h-[15rem] pb-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[calc(1.5rem+5px)] top-1 h-2.5 w-2.5 rounded-full border transition-all duration-300 sm:-left-[calc(2.5rem+5px)] ${
                          isActive
                            ? "border-[var(--crimson-bright)] bg-[var(--crimson-bright)] shadow-[0_0_14px_var(--cp-cyan)]"
                            : "border-[var(--cream-subtle)] bg-[var(--black)]"
                        }`}
                      />
                      <p className={`text-[9px] font-bold uppercase tracking-[0.18em] transition-colors ${isActive ? "text-[var(--crimson-bright)]" : "text-[var(--cream-subtle)]"}`}>
                        {isActive ? "In progress" : `Stage ${step.number}`} <span className="mx-2 opacity-50">/</span> {step.number} of {String(processSteps.length).padStart(2, "0")}
                      </p>
                      <h3 className={`font-display mt-4 text-3xl font-black uppercase leading-tight tracking-[-0.04em] transition-colors sm:text-4xl ${isActive ? "text-[var(--cream)]" : "text-[var(--cream-muted)]"}`}>
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--cream-muted)]">
                        {step.description}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
        <ScrollReveal className="mx-auto max-w-[var(--container)]">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">04. Experience</p>
              <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Experience</h2>
            </div>
            <p className="text-right text-[10px] uppercase tracking-[0.16em] text-[var(--cream-subtle)]">Internships &amp; education</p>
          </div>

          <div className="mt-12 grid gap-px bg-[var(--border)] border border-[var(--border)] lg:grid-cols-[1fr]">
            <article className="bg-[var(--black)] w-full p-6 sm:p-8">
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
              {certificates[0] && (
                <a
                  href={certificates[0].file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button mt-8 inline-flex h-11 w-fit items-center px-5 text-[10px] font-bold uppercase tracking-[0.12em]"
                  aria-label={`View ${certificates[0].title} certificate`}
                >
                  View certificate ↗
                </a>
              )}
            </article>
            <article className="grid bg-[var(--black)] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:col-span-2">
              <div className="flex flex-col justify-center border-t border-[var(--border)] p-6 sm:p-8 md:border-l md:border-t-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--crimson-bright)]">
                  NPTEL online certification
                </p>
                <h3 className="font-display mt-3 text-2xl font-black uppercase leading-tight sm:text-3xl">
                  Enhancing Soft Skills and Personality
                </h3>
                <p className="mt-3 text-xs text-[var(--cream-muted)]">
                  NPTEL · Indian Institute of Technology Kanpur
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Feb-Apr 2026", "8-week course", "Score: 60%"].map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--border)] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[var(--cream-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href="/nptel-certificate.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View NPTEL Enhancing Soft Skills and Personality certificate"
                  className="button mt-6 inline-flex h-11 w-fit items-center px-5 text-[10px] font-bold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson-bright)]"
                >
                  View certificate ↗
                </a>
              </div>
            </article>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
