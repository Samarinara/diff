# diff

Generate a beautiful profile summary from any git forge URL.

Supports **GitHub**, **GitLab**, **Codeberg**, **SourceHut**, and **Bitbucket**.

## Features

- **Profile card** — avatar, name, bio, location, company, followers, following
- **Language breakdown** — pie chart of languages used across repos
- **Commit activity** — weekly commit chart for top repos
- **Repository grid** — sortable list of repos with stars, forks, topics
- **Dark/light mode** — automatic theme support

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000), paste a git forge URL, and see the profile.

## Scripts

| Command            | Description          |
| ------------------ | -------------------- |
| `pnpm dev`         | Start dev server     |
| `pnpm build`       | Production build     |
| `pnpm start`       | Start production     |
| `pnpm lint`        | Run ESLint           |
| `pnpm format`      | Format with Prettier |
| `pnpm typecheck`   | Type-check with tsc  |

## Tech stack

- **Framework** — Next.js 16 (App Router)
- **Styling** — Tailwind CSS 4, shadcn/ui
- **Charts** — Recharts
- **Icons** — Lucide
- **Language** — TypeScript
