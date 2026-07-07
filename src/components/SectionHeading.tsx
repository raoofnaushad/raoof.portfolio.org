import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <Reveal>
        <div className="mono-eyebrow mb-3 flex items-center gap-3">
          <span className="text-fg-dim">{index}</span>
          <span className="h-px w-8 bg-border-bright" />
          {eyebrow}
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-fg-muted">{intro}</p>}
      </Reveal>
    </div>
  );
}
