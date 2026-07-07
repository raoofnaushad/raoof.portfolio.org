import { profile } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.4fr_1fr]">
          <Reveal>
            <div className="mono-eyebrow flex items-center gap-3">
              <span className="text-fg-dim">01</span>
              <span className="h-px w-8 bg-border-bright" />
              profile
            </div>
          </Reveal>
          <div className="space-y-6">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="font-display text-xl leading-relaxed text-fg-muted sm:text-2xl">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
