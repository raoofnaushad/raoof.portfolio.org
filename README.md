# raoof.portfolio.org

Personal website of **Raoof Naushad** — AI Solutions Architect.

A dark, terminal-aesthetic founder/architect portfolio: a live typing-terminal hero,
an animated secure-agentic-system architecture graph, signature work, tech arsenal,
research, and contact.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animation
- Fonts: Bricolage Grotesque · IBM Plex Sans · JetBrains Mono
- Deployed on [Vercel](https://vercel.com/)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Editing content

All copy and links live in a single typed module — [`src/data/content.ts`](src/data/content.ts).
Components stay presentational, so most updates are one-line edits there.

## Structure

```
src/
  app/            # layout, global styles, page composition
  components/     # Nav, TerminalWindow, ArchitectureGraph, icons, primitives
    sections/     # Hero, About, Build, Work, Skills, Research, Contact
  data/           # content.ts — single source of truth
public/assets/    # résumé PDF and static assets
```
