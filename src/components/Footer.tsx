import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-fg-dim">
          © 2026 {profile.name}. Built with Next.js.
        </p>
        <p className="font-mono text-xs text-fg-dim">
          designed &amp; engineered in <span className="text-accent-3">{profile.location}</span>
        </p>
      </div>
    </footer>
  );
}
