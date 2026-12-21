import ScrollReveal from "@/components/ScrollReveal";
import { siteData } from "@/data/siteData";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] px-5 py-[var(--section-space)] md:px-8 xl:px-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-[var(--cp-cyan)]/[0.04] blur-3xl"
      />
      <ScrollReveal className="relative mx-auto max-w-[var(--container)]">
        <header className="grid gap-6 border-b border-[var(--border)] pb-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">
              01 / The person behind the code
            </p>
            <h2 className="font-display mt-4 text-6xl font-black uppercase leading-[0.85] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              About <span className="text-[var(--cream)]">me.</span>
            </h2>
          </div>
          <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.16em] text-[var(--cream-subtle)] md:max-w-52 md:text-right">
            Computer Science &amp; Engineering
            <span className="mt-1 block text-[var(--crimson-bright)]">
              Full-stack developer / {siteData.location}
            </span>
          </p>
        </header>

        <div className="grid gap-10 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pt-10">
          <article>
            <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--cream-subtle)]">
              Background / 001
            </p>
            <p className="border-l-2 border-[var(--crimson-bright)] pl-5 text-sm leading-7 text-[var(--cream-muted)] sm:pl-7 sm:text-base sm:leading-8">
              {siteData.about}
            </p>
            <a
              href="#contact"
              className="button--ghost mt-7 inline-flex h-11 items-center gap-3 px-5 text-[10px] font-bold uppercase tracking-[0.14em] transition hover:-translate-y-0.5"
            >
              Let&apos;s connect <span aria-hidden="true">↗</span>
            </a>
          </article>

          <aside className="border border-[var(--border)] bg-[var(--black)]/60 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--cream-subtle)]">
                  What I bring
                </p>
                <h3 className="mt-2 text-xl font-bold leading-7 text-[var(--cream)] sm:text-2xl">
                  {siteData.philosophy}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="font-display text-3xl font-bold text-[var(--crimson-bright)]"
              >
                +
              </span>
            </div>
            <ul className="divide-y divide-[var(--border)]">
              {siteData.strengths.map(([title, description], index) => (
                <li key={title} className="flex gap-4 py-4 last:pb-0">
                  <span className="pt-0.5 text-[10px] font-bold tabular-nums text-[var(--crimson-bright)]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cream)]">
                      {title}
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-[var(--cream-muted)]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </ScrollReveal>
    </section>
  );
}
