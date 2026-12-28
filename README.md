# VisionixAI

VisionixAI uses an existing camera as an occupancy sensor. It splits the frame into zones and marks each zone on, pending, or off. It stops at the signal and does not control real lights or fans. This is a college project.

## URLs

- Local development: [http://localhost:3000](http://localhost:3000)

## Run

```bash
cd cli && npm install && node bin/visionix.js --help
```

Setup: [cli/README.md](cli/README.md). Notebook demo: [core-ml/README.md](core-ml/README.md). Website: [web/README.md](web/README.md).

## Test

```bash
# CLI (Node 18+; use --ignore-scripts to skip the Python virtualenv setup)
cd cli && npm ci --ignore-scripts && npm test

# Python (needs the packages from cli/ml-core/requirements.txt)
python -m unittest discover -s cli/test -p "test_*.py"
python -m unittest discover -s core-ml/tests

# Website (Node 20+)
cd web && npm ci && npm run lint && npm run build
```

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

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
