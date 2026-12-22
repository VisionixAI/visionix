# VisionixAI web

Project site for VisionixAI, live at [visionix.sreecharandesu.in](https://visionix.sreecharandesu.in). It explains the zone idea with a grid demo and has a docs page that renders Markdown and Mermaid diagrams.

VisionixAI was my 2025 college academic project: camera-based presence detection that marks room zones as empty or occupied. It never went as far as controlling hardware.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Path | What it does |
|---|---|
| `app/page.tsx` | Landing page |
| `app/docs/page.tsx` | Docs page (react-markdown, remark-gfm, Mermaid) |
| `components/GridDemo.tsx` | Grid demo showing how zones switch |

**Stack:** Next.js 15, React 19, TypeScript, Tailwind, Framer Motion.

**Status:** Archived. MIT licensed.
