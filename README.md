# GEU Build Hub

The student project showcase of Graphic Era (Deemed to be University), Dehradun.
Students publish what they build, and others upvote it. Upvotes feed a
semester leaderboard.

## Stack

- Next.js (App Router) with TypeScript, deployable to Vercel with no config
- Plain CSS in `app/globals.css`, Inter Variable via `@fontsource-variable/inter`
- No animation library: scroll-driven 3D uses CSS transforms fed by one
  `requestAnimationFrame` scroll listener (`lib/useScrollProgress.ts`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Layout

| Path | What it holds |
| --- | --- |
| `app/page.tsx` | Landing page, sections in scroll order |
| `components/` | One component per section, plus `UpvoteButton` and `DepartmentTabs` |
| `components/mockups/` | Generated SVG "screenshots" used as preview images |
| `lib/types.ts` | `Project`, `Department` and `ProjectVotes` types |
| `lib/projects.ts` | Sample projects (replace with database records) |
| `lib/score.ts` | Net score (likes minus dislikes) and ranking for the leaderboard |

## Next steps

- Store projects and votes in a database, and make `UpvoteButton` call a votes API
  instead of `localStorage`
- Sign-in with GEU email so each student votes once per project
- Leaderboard page built on `rankProjects` in `lib/score.ts`
- Submission form behind the "Submit your project" buttons
