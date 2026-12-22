# VisionixAI

Uses an existing CCTV camera as an occupancy sensor. The frame is split into a grid of zones, and each zone is ON or OFF: OFF once it has been empty for a set time, ON again when someone is back in it.

Site: [visionix.sreecharandesu.in](https://visionix.sreecharandesu.in)

## Layout

| Path | What's in it |
|---|---|
| [`cli/`](cli) | `visionix` Node CLI with the Python vision core (OpenCV + MediaPipe) |
| [`core-ml/`](core-ml) | YOLOv8 tracking, the 4x4 zone grid and its ON / PENDING / OFF states, with a demo notebook |
| [`web/`](web) | Next.js project site with a grid demo and docs page |
| [`docs/`](docs) | Technical documentation and the [architecture](docs/architecture) write-up |
| [`experiments/`](experiments) | Early YOLOv8 experiments |

## Quick start

```bash
cd cli && npm install && node bin/visionix.js --help
```

See [cli/README.md](cli/README.md) for setup and [core-ml/README.md](core-ml/README.md) for the notebook demo.

Built as a college academic project in 2025 and now finished. It works on a webcam or recorded video and shows the zone states; it never controlled real hardware.

## License

MIT, except `experiments/core-vision-k` (Apache-2.0).
