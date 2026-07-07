import { socials } from "@/data/content";
import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  ResearchGateIcon,
  MailIcon,
} from "./icons";

const items = [
  { href: socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: socials.medium, label: "Medium", Icon: MediumIcon },
  { href: socials.researchgate, label: "ResearchGate", Icon: ResearchGateIcon },
  { href: socials.email, label: "Email", Icon: MailIcon },
];

export function SocialLinks({ size = 18 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      {items.map(({ href, label, Icon }) => {
        const external = href.startsWith("http");
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group grid h-10 w-10 place-items-center rounded-lg border border-border bg-bg-elev text-fg-muted transition-all hover:border-border-bright hover:text-accent-3 hover:shadow-[0_0_28px_-8px_var(--accent-glow)]"
          >
            <Icon width={size} height={size} className="transition-transform group-hover:scale-110" />
          </a>
        );
      })}
    </div>
  );
}
