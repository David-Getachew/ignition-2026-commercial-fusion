# Ignition 2026: Commercial Fusion Plasma Confinement

Interactive portfolio infographic — a diagnostic terminal for Field-Reversed Configuration (FRC) fusion plasma confinement.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Click **Pulse Injector** or press **Space** to trigger the plasma collision sequence.

## Routes

| Path | Page |
|------|------|
| `/` | Main diagnostic terminal |
| `/docs` | Interaction guide & component map |

## Deploy to Vercel

1. Import this folder as a Vercel project (framework preset: **Vite**).
2. Build command: `npm run build` — output directory: `dist`.
3. `vercel.json` is included for SPA rewrites so `/docs` works on refresh.

## Folder rename

If the project folder is still named `New folder`, close Cursor and rename it to **Commercial Fusion** in File Explorer.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS 4, Framer Motion, Recharts, Lucide React, React Router.
