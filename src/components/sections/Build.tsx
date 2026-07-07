import { capabilities } from "@/data/content";
import { ArchitectureGraph } from "@/components/ArchitectureGraph";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Build() {
  return (
    <section id="build" className="relative border-t border-border py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="what i build"
          title="Secure, agentic systems — end to end"
          intro="Every request passes through a governed path: anonymized, defended, routed by data classification, then executed by agents over private tools with grounded retrieval."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <Reveal>
            <ArchitectureGraph />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {capabilities.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06}>
                <div className="card group h-full p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-3 transition-all group-hover:shadow-[0_0_10px_2px_var(--accent-glow)]" />
                    <h3 className="font-display text-base font-semibold text-fg">
                      {c.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
