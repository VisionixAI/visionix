# VisionixAI

**Switch lights and fans off in empty rooms, using the CCTV camera you already have.**

## The problem

Lights and fans stay on in classrooms, labs and offices long after people leave. Occupancy sensors fix that, but they need new hardware and wiring in every room.

## What VisionixAI does

It treats an existing camera as the occupancy sensor. The frame is split into a grid of zones, and each zone is ON or OFF:

- OFF once the zone has been empty for a set time.
- PENDING while it waits, so a short walk out of frame doesn't switch anything.
- ON again as soon as someone is back in it.

It works on a webcam or a recorded video and shows the state of every zone. It stops at the signal: nothing here controls real lights or fans.

Site: [visionix.sreecharandesu.in](https://visionix.sreecharandesu.in)

## How it is built

| Path | What's in it |
|---|---|
| [`cli/`](cli) | `visionix` Node CLI with the Python vision core (OpenCV + MediaPipe) |
| [`core-ml/`](core-ml) | YOLOv8 tracking, the 4x4 zone grid and its ON / PENDING / OFF states, with a demo notebook |
| [`web/`](web) | Next.js project site with a grid demo and docs page |
| [`docs/`](docs) | Technical documentation and the [architecture](docs/architecture) write-up |
| [`experiments/`](experiments) | Early YOLOv8 experiments |

**Stack:** Python, YOLOv8 (Ultralytics), OpenCV, MediaPipe, Node.js, Next.js.

## Quick start

```bash
cd cli && npm install && node bin/visionix.js --help
```

See [cli/README.md](cli/README.md) for setup and [core-ml/README.md](core-ml/README.md) for the notebook demo.

## Status

Built as a college academic project in 2025 and now finished.

## License

MIT, except `experiments/core-vision-k` (Apache-2.0).
