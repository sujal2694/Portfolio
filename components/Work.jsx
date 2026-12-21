"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { projects } from "@/data/siteData";
import ScrollReveal from "@/components/ScrollReveal";

export default function Work() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const previews = [assets.work_1, assets.work_2, assets.work_3];
  const preview = previews[active];
  const previewAspect = `${preview.width} / ${preview.height}`;
  const showRelativeProject = (direction) => {
    setActive((current) => (current + direction + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="scroll-mt-24 bg-[var(--black)] px-5 py-[var(--section-space)] md:px-8 xl:px-0">
      <ScrollReveal className="mx-auto max-w-[var(--container)]">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">Selected work</p>
            <h2 className="font-display mt-3 text-6xl font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Projects</h2>
          </div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--cream-subtle)] sm:text-xs md:text-right">
            Production-style full-stack architectures &amp; end-to-end web experiences
          </p>
        </div>

        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="card mt-10 grid overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] sm:mt-12 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
        >
          <div className="flex min-w-0 flex-col p-5 sm:p-7 xl:p-6 2xl:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="font-display text-3xl font-black text-[var(--crimson-bright)]">{project.number}</span>
                <span className="max-w-[15rem] border-l border-[var(--border)] pl-3 text-[9px] uppercase leading-4 tracking-[0.16em] text-[var(--crimson-bright)] sm:pl-4">{project.category}</span>
              </div>
              <a href={project.live} target="_blank" rel="noreferrer" className="hidden text-[9px] uppercase tracking-[0.14em] text-[var(--cream-muted)] transition hover:text-[var(--cream)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson-bright)] sm:block">
                Explore architecture ↗
              </a>
            </div>

            <h3 className="font-display mt-5 text-4xl font-black uppercase leading-none sm:text-5xl">{project.title}</h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--cream)]/85 sm:text-base">{project.description}</p>
            <ul className="mt-5 space-y-3 text-xs leading-5 text-[var(--cream-muted)] sm:text-sm">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span aria-hidden="true" className="shrink-0 font-bold leading-5 text-[var(--crimson-bright)]">&gt;</span>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-[var(--border)] pt-5">
              <div className="mb-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="border border-[var(--border)] bg-[var(--black)]/40 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.12em] text-[var(--cream-muted)]">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={project.github} target="_blank" rel="noreferrer" className="flex h-10 min-w-24 items-center justify-center border border-[var(--border-strong)] px-4 text-[9px] font-bold uppercase tracking-[0.12em] transition hover:border-[var(--cream)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson-bright)]">
                  GitHub
                </a>
                <a href={project.live} target="_blank" rel="noreferrer" className="button flex h-10 items-center justify-center px-5 text-[9px] font-bold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson-bright)]">
                  Live demo ↗
                </a>
              </div>
            </div>
          </div>

          <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`} className="project-preview relative min-w-0 overflow-hidden border-t border-[var(--border)] bg-[var(--black)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--crimson-bright)] xl:border-l xl:border-t-0" style={{ "--project-aspect": previewAspect }}>
            <Image
              src={preview}
              alt={`${project.title} project preview`}
              fill
              sizes="(min-width: 1280px) 55vw, 100vw"
              className="object-contain"
            />
          </a>
        </motion.article>

        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:mt-6 sm:flex-row sm:items-center">
          <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--cream-subtle)]">Projects {active + 1} / {projects.length}</span>
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:gap-4">
            <div className="flex gap-2">
              {projects.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show ${item.title}`}
                  aria-pressed={active === index}
                  className="flex h-10 w-12 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--crimson-bright)]"
                >
                  <span className={`block h-1 transition-all ${active === index ? "w-10 bg-[var(--crimson-bright)]" : "w-6 bg-[var(--cream-subtle)]/40"}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => showRelativeProject(-1)}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--cream-muted)] transition hover:border-[var(--crimson)] hover:text-[var(--crimson-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--crimson-bright)]"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => showRelativeProject(1)}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--cream-muted)] transition hover:border-[var(--crimson)] hover:text-[var(--crimson-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--crimson-bright)]"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
