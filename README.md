# gitpulse

[![Live Demo](https://img.shields.io/badge/demo-live-58A6FF?style=flat-square)](https://gitpulse-ruddy.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

**Developer Intelligence Dashboard** — paste a GitHub username, get instant analytics.

## What it does

Type any public GitHub username. Within a second, gitpulse paints a dashboard answering the questions a recruiter or collaborator asks first: what does this person build, how often do they ship, and what shape does their activity take?

- Instant profile analytics from any public username
- Contribution heatmap derived from public event data
- Language distribution with visual breakdown
- Repository quality table with stars, forks, and activity
- Activity timeline over the last 30 days
- Coding patterns heatmap (day of week × hour of day)
- Event type breakdown (Push, PR, Issues, …)
- Topic cloud across all repositories
- No API key required — uses the public GitHub REST API
- Fully responsive, dark-themed

## How it works

The API route (`app/api/pulse/route.ts`) fans out three GitHub REST calls in parallel — `/users/:name`, `/users/:name/repos`, and `/users/:name/events/public` — then stitches them into a single response. Unauthenticated REST has a 60 req/hour IP limit; the server routes every request from the Vercel edge so the token-less limit is pooled across visitors instead of per-client, and heavy fields (topics, languages) are computed once on the server rather than per-chart on the client.

The dashboard is Next.js 16 App Router with server components for the initial render and a few Recharts clients mounted only where interactivity matters. Dark-first design in Tailwind 4.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Data | GitHub REST API (public, no auth) |
| Deploy | Vercel (edge functions) |

## Getting Started

```bash
git clone https://github.com/Mansi2221/gitpulse.git
cd gitpulse
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and enter a GitHub username.

Optionally create `.env.local` with a GitHub PAT to raise the rate limit:

```
GITHUB_TOKEN=ghp_...
```

## License

MIT

---

Built by [Mansi Patil](https://github.com/Mansi2221)
