import { work } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Work() {
  return (
    <section id="work" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="signature work"
          title="Where I've shipped it"
          intro="Selected roles building production AI for regulated, high-stakes environments."
        />

        <div className="relative">
          {/* vertical rail */}
          <div className="absolute left-0 top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent-2/60 via-border-bright to-transparent sm:block" />

          <div className="space-y-6">
            {work.map((w, i) => (
              <Reveal key={w.company} delay={i * 0.06}>
                <article className="card group relative p-6 sm:ml-10 sm:p-8">
                  {/* rail node */}
                  <span className="absolute -left-[46px] top-9 hidden h-3.5 w-3.5 rounded-full border-2 border-accent-2 bg-bg sm:block">
                    {w.current && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-accent-2/60" />
                    )}
                  </span>

                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-fg">
                        {w.role}
                        {w.current && (
                          <span className="ml-3 rounded-full border border-term-green/40 bg-term-green/10 px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-wider text-term-green">
                            current
                          </span>
                        )}
                      </h3>
                      <p className="mt-0.5 text-sm text-accent-3">
                        {w.company}
                        {w.org && <span className="text-fg-dim"> · {w.org}</span>}
                      </p>
                    </div>
                    <div className="shrink-0 text-left sm:text-right">
                      <p className="font-mono text-xs text-fg-muted">{w.period}</p>
                      <p className="font-mono text-xs text-fg-dim">{w.location}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-fg-muted">{w.summary}</p>

                  <ul className="mt-4 space-y-2.5">
                    {w.points.map((p, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-3" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-bg-elev px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
