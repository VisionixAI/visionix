# VisionixAI web

Next.js project site for this repository. It explains the occupancy-zone idea, shows a grid simulation, and documents how to run the local vision tools. It does **not** run OpenCV, YOLOv8, camera capture, or model weights.

## URLs

Verified on 25 Dec 2026:

- [https://visionix-web.vercel.app](https://visionix-web.vercel.app) is this `web/` app. It is the public URL of Vercel project `visionix-web`, Root Directory `web`, deployed from branch `cursor/vercel-web-ready-70d7`.
- Preview alias for that branch: [https://visionix-web-git-cursor-vercel-0465a8-sreecharan-desus-projects.vercel.app](https://visionix-web-git-cursor-vercel-0465a8-sreecharan-desus-projects.vercel.app). Authenticated Vercel fetches served this app. Anonymous requests redirect to Vercel login.
- [https://visionix.sreecharandesu.in](https://visionix.sreecharandesu.in) currently serves the landing site from `VisionixAI/visionix-ai`. [https://visionix-ai.vercel.app](https://visionix-ai.vercel.app) redirects there. That custom domain was not moved to this project.
- [https://visionix.vercel.app](https://visionix.vercel.app) is an unrelated site.
- Local development URL: [http://localhost:3000](http://localhost:3000).

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Path | What it does |
|---|---|
| `/` | Project homepage |
| `/docs` | Setup, architecture, and Vercel notes |
| `/api/runtime` | Deployment status. Missing camera config returns a clear unconfigured state. |

## Deploy on Vercel

This repository is a monorepo. The Vercel project must use:

| Setting | Value |
|---|---|
| Root Directory | `web` |
| Framework | Next.js |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output | Next.js default |
| Node.js | 20.x or later |

If Root Directory is left at the repository root, the build will not find this Next.js app.

Keep `core-ml/`, `cli/`, `experiments/`, and `*.pt` weights out of the Vercel project. `vercel.json` and `.vercelignore` are set up for that. The camera pipeline stays on a local machine.

Do not attach `visionix.sreecharandesu.in` to this project while that host is serving `visionix-ai`.

### Environment variables

Copy `.env.example` for local work. Do not commit real secrets.

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL for metadata, after this app has its own verified host. |
| `VISIONIX_CAMERA_API_URL` | No | Optional HTTP(S) camera service that runs off Vercel. |

A normal Vercel deploy needs no secrets. If `VISIONIX_CAMERA_API_URL` is unset, the Runtime section reports that the camera service is not configured.

**Stack:** Next.js 15, React 19, TypeScript, Tailwind.

**Status:** Archived college project. MIT licensed.
