import { publications, education } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ExternalIcon } from "@/components/icons";

export function Research() {
  return (
    <section id="research" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="research & writing"
          title="Published & open source"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* publications */}
          <div className="space-y-4">
            {publications.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex items-start justify-between gap-4 p-5"
                >
                  <div>
                    <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent-3">
                      <span className="rounded border border-border bg-bg-elev px-1.5 py-0.5">
                        {p.kind === "oss" ? "open source" : "paper"}
                      </span>
                      <span className="text-fg-dim">{p.venue}</span>
                    </div>
                    <h3 className="font-display text-base font-medium leading-snug text-fg">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-fg-dim">{p.authors}</p>
                  </div>
                  <ExternalIcon className="mt-1 h-4 w-4 shrink-0 text-fg-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-3" />
                </a>
              </Reveal>
            ))}
          </div>

          {/* education */}
          <div>
            <Reveal>
              <div className="mono-eyebrow mb-4">education</div>
            </Reveal>
            <div className="space-y-4">
              {education.map((e, i) => (
                <Reveal key={e.degree} delay={i * 0.06}>
                  <div className="card p-5">
                    <h4 className="font-display text-base font-medium text-fg">{e.degree}</h4>
                    <p className="mt-1 text-sm text-fg-muted">{e.school}</p>
                    <p className="mt-2 flex items-center justify-between font-mono text-xs text-fg-dim">
                      <span>{e.period}</span>
                      <span className="text-accent-3">{e.detail}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
