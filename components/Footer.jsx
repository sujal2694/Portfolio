import { navItems, siteData } from "@/data/siteData";
import ScrollReveal from "@/components/ScrollReveal";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--black)] px-5 md:px-8 xl:px-0">
      <ScrollReveal className="mx-auto flex min-h-24 max-w-[var(--container)] flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
        <a href="#home" className="text-sm font-bold uppercase tracking-[0.12em]">
          {siteData.name}
        </a>
        <div className="flex flex-wrap gap-5">
          {navItems.slice(0, 4).map((item) => (
            <a key={item.href} href={item.href} className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--cream-muted)] hover:text-[var(--cream)]">
              {item.label}
            </a>
          ))}
        </div>
        <p className="text-[9px] uppercase tracking-[0.12em] text-[var(--cream-subtle)]">
          © {new Date().getFullYear()} {siteData.name}
        </p>
      </ScrollReveal>
    </footer>
  );
}
