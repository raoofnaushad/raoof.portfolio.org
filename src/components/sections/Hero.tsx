import { profile, stats } from "@/data/content";
import { TerminalWindow } from "@/components/TerminalWindow";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, MailIcon, DownloadIcon } from "@/components/icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-schematic opacity-[0.35]" />
      <div className="spotlight pointer-events-none absolute inset-x-0 top-0 h-[520px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        {/* left */}
        <div>
          <Reveal>
            <div className="mono-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-border-bright bg-bg-card px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term-green opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-term-green" />
              </span>
              available · {profile.location}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient">Raoof</span>
              <br />
              <span className="text-fg">Naushad</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 font-mono text-sm text-accent-3 sm:text-base">
              // {profile.role}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-all hover:bg-accent-2 hover:shadow-[0_0_40px_-8px_var(--accent-glow)]"
              >
                View work
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border-bright bg-bg-card px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent-2"
              >
                <MailIcon className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="group inline-flex items-center gap-2 rounded-lg px-4 py-3 font-mono text-xs text-fg-muted transition-colors hover:text-accent-3"
              >
                <DownloadIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                résumé.pdf
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        {/* right — terminal */}
        <Reveal delay={0.15} y={32}>
          <TerminalWindow />
        </Reveal>
      </div>

      {/* stat strip */}
      <Reveal delay={0.2}>
        <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg-card px-5 py-6">
                <div className="font-display text-3xl font-bold text-fg">{s.value}</div>
                <div className="mt-1 font-mono text-xs text-fg-dim">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
