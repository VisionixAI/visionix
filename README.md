# VisionixAI

VisionixAI uses an existing camera as an occupancy sensor. It splits the frame into zones and marks each zone on, pending, or off. It stops at the signal and does not control real lights or fans. This is a college project.

## URLs

Verified on 25 Dec 2026:

- [https://visionix.sreecharandesu.in](https://visionix.sreecharandesu.in) is live on Vercel. The GitHub homepage field on this repository points here, and the same host is also the homepage of the landing repository `VisionixAI/visionix-ai`.
- [https://visionix-ai.vercel.app](https://visionix-ai.vercel.app) redirects to that custom domain. The live HTML matches `VisionixAI/visionix-ai`, not this repository’s `web/` app.
- This repository’s Next.js site in `web/` has no verified public deployment URL.

## Run

```bash
cd cli && npm install && node bin/visionix.js --help
```

Setup: [cli/README.md](cli/README.md). Notebook demo: [core-ml/README.md](core-ml/README.md). Website: [web/README.md](web/README.md).

## Website on Vercel

The site in this repository is the Next.js app in `web/`. In the Vercel project settings, set **Root Directory** to `web`. The OpenCV / YOLOv8 camera pipeline cannot run as a normal Vercel function, so it stays off that deployment. Details are in [web/README.md](web/README.md).

## Layout

```
cli/           command-line app and Python vision core
core-ml/       zone grid and tracking
web/           project site
docs/          notes
experiments/   early experiments
```

## License

MIT, except `experiments/core-vision-k`, which is Apache-2.0.
