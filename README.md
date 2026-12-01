# Sports Intel — Website Redesign Concept

Interactive frontend redesign concept for **Sports Intel** (`sportsintel.ai`) built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, and Leaflet.

## Features & Routes

- `/` — Cinematic Homepage (13 sections with HD sports video hero, athlete profile dashboard, VALD performance benchmarks, recruiting workspace, marketplace, interactive Leaflet facility map, and event leaderboards)
- `/athletes-families` — Athletes & Families
- `/coaches` — Coaches & Recruiters
- `/clubs-organizations` — Clubs & Organizations
- `/platform` — Interactive Sports Intel Platform Architecture
- `/recruiting` — Coach Recruiting Workspace & Head-to-Head Comparison
- `/team-management` — Multi-Team Roster & Analytics Management
- `/performance-testing` — Combines, VALD Testing & Athlete Intelligence Report™
- `/marketplace` — Sports Marketplace Preview
- `/facilities` — Interactive Facility Locator Map
- `/leaderboards` — Event Leaderboards & Podiums
- `/about` — Brand Story & Vision
- `/contact` — Contact & Book a Demo

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Netlify Deployment

This repository includes a schema-validated [`netlify.toml`](./netlify.toml) configured for zero-config Git import on Netlify:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **SPA Routing:** Catch-all `/* -> /index.html` (`200`) rewrite so direct visits and refreshes on all 13 routes work seamlessly.
