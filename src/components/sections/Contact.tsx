import { profile } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowIcon } from "@/components/icons";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-24 sm:py-32">
      <div className="spotlight pointer-events-none absolute inset-x-0 bottom-[-40%] h-[520px] rotate-180" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mono-eyebrow mb-5">06 — contact</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something <span className="text-gradient">agentic</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
            Architecture reviews, AI platform strategy, or building out a team — if
            you&apos;re working on secure, production AI, I&apos;d love to talk.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-8 inline-flex items-center gap-3 rounded-xl border border-accent-2/40 bg-accent/10 px-6 py-4 font-mono text-sm text-accent-3 transition-all hover:border-accent-2 hover:bg-accent/20 hover:shadow-[0_0_50px_-10px_var(--accent-glow)]"
          >
            {profile.email}
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <SocialLinks />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
