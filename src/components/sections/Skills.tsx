import { skillGroups } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="tech arsenal"
          title="The stack behind the systems"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={(i % 2) * 0.06}>
              <div className="card h-full p-5">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-3">
                  <span className="text-fg-dim">$</span>
                  {g.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-bg-elev px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-all hover:border-accent-2/60 hover:text-fg hover:shadow-[0_0_20px_-8px_var(--accent-glow)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
