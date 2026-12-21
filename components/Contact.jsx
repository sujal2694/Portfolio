"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";
import ScrollReveal from "@/components/ScrollReveal";

export default function Contact() {
  const [result, setResult] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setResult("The contact form is not configured yet. Please email directly.");
      return;
    }
    setSubmitting(true);
    setResult("Sending...");
    const formData = new FormData(form);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Submission failed");
      const data = await response.json();
      setResult(data.success ? "Message sent successfully." : data.message || "Unable to send message.");
      if (data.success) form.reset();
    } catch {
      setResult("Unable to send message. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-16 sm:px-8 sm:py-20 xl:px-0">
      <ScrollReveal className="mx-auto max-w-[var(--container)]">
        <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--crimson-bright)]">05 / Contact</p>
            <h2 className="font-display mt-2 text-4xl font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-5xl lg:text-6xl">Let&apos;s connect</h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-[var(--cream-muted)] sm:text-right">
            Have an opportunity or an idea? Send a note and let&apos;s make it happen.
          </p>
        </div>

        <div className="grid overflow-hidden border border-[var(--border)] bg-[var(--black)]/70 shadow-[0_0_32px_rgba(0,255,255,0.04)] lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="relative isolate overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 -z-10 h-56 w-56 rounded-full bg-[var(--cp-cyan)]/10 blur-3xl" />
            <div className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--cream)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--cp-green)] shadow-[0_0_10px_var(--cp-green)]" />
              {siteData.availability}
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[var(--cream-muted)]">
              Open to internships and entry-level roles. I&apos;m always glad to hear about thoughtful products and teams.
            </p>
            <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {[
                ["Email", siteData.email, `mailto:${siteData.email}`],
                ["LinkedIn", "linkedin.com/in/sujal-valsur", siteData.linkedin],
                ["GitHub", "github.com/sujal2694", siteData.github],
              ].map(([label, value, href]) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex min-h-14 items-center justify-between gap-3 py-3 transition-colors hover:text-[var(--crimson-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-cyan)]">
                  <span className="min-w-0">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--crimson-bright)]">{label}</span>
                    <span className="mt-1 block break-all text-[11px] text-[var(--cream)]/80 sm:text-xs">{value}</span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-sm text-[var(--cream-subtle)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--crimson-bright)]">↗</span>
                </a>
              ))}
            </div>
          </aside>

          <form onSubmit={onSubmit} className="grid gap-x-4 gap-y-4 p-5 sm:grid-cols-2 sm:gap-y-5 sm:p-7 lg:p-8">
            <div className="mb-1 sm:col-span-2 sm:mb-0">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--cream)]">Send a message</h3>
              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[var(--cream-subtle)]">I&apos;ll get back to you as soon as I can</p>
            </div>
            <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""} />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <label className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--cream-muted)]">
              Name *
              <input name="name" required placeholder="Your name" className="mt-2.5 h-11 w-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm normal-case tracking-normal text-[var(--cream)] outline-none placeholder:text-[var(--cream-subtle)] focus:border-[var(--cp-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-cyan)]" />
            </label>
            <label className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--cream-muted)]">
              Email *
              <input name="email" type="email" required placeholder="you@example.com" className="mt-2.5 h-11 w-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm normal-case tracking-normal text-[var(--cream)] outline-none placeholder:text-[var(--cream-subtle)] focus:border-[var(--cp-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-cyan)]" />
            </label>
            <label className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--cream-muted)] sm:col-span-2">
              Subject
              <input name="subject" placeholder="Internship / Project / Opportunity" className="mt-2.5 h-11 w-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm normal-case tracking-normal text-[var(--cream)] outline-none placeholder:text-[var(--cream-subtle)] focus:border-[var(--cp-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-cyan)]" />
            </label>
            <label className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--cream-muted)] sm:col-span-2">
              Message *
              <textarea name="message" required rows={4} placeholder="Tell me about your project or opportunity..." className="mt-2.5 min-h-28 w-full resize-y border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm normal-case leading-6 tracking-normal text-[var(--cream)] outline-none placeholder:text-[var(--cream-subtle)] focus:border-[var(--cp-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cp-cyan)]" />
            </label>
            <motion.button whileHover={submitting ? undefined : { y: -2 }} type="submit" disabled={submitting} className="button h-11 w-full px-6 text-[10px] font-bold uppercase tracking-[0.14em] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:w-fit">
              {submitting ? "Sending..." : "Send message →"}
            </motion.button>
            {result && <p role="status" aria-live="polite" className="text-xs text-[var(--cream-muted)] sm:col-span-2">{result}</p>}
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
}
