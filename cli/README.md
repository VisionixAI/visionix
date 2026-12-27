# VisionixAI CLI

Zone-based computer vision for presence detection.

VisionixAI looks at a video feed, divides the frame into a grid of zones, and reports which zones are active or inactive based on human pose detection. The idea was to use that signal for room automation — lights, devices, or other responses tied to where someone is standing — without dedicated hardware sensors.

This repository is an academic / college project by [SreeCharan Desu](https://github.com/sreecharan-desu). The computer-vision pipeline and CLI are here; physical hardware integration was never built out.

## What's in the repo

| Path | Role |
|------|------|
| `cli/` | Node.js command-line tool (`visionix`) |
| `cli/ml-core/` | Python vision core (OpenCV + MediaPipe) |

## Requirements

- Node.js 18+
- Python 3.9 to 3.12 (for analysis)

## Install

Install from this repository. The `@visionix/cli` 1.0.x releases on npm do not include the analyzer.


```bash
cd cli
npm install
```

`npm install` runs a postinstall step that creates a virtualenv at `~/.visionix-venv` and installs `ml-core/requirements.txt` into it. System Python packages are never changed. If that step fails, or you skipped it with `--ignore-scripts`, run:

```bash
node bin/visionix.js setup-ml
```

## Usage

```bash
node bin/visionix.js analyze path/to/video.mp4
node bin/visionix.js analyze path/to/video.mp4 --headless --rows 4 --cols 4 --timeout 10
```

The CLI prints a line each time a zone turns ON or OFF. A zone turns ON when the person is seen in it and OFF after `--timeout` seconds (default 5) of video time without them. MediaPipe Pose follows one person at a time, so a room with several people is under-reported. Detection accuracy has not been measured.

## Tests

```bash
cd cli
npm install --ignore-scripts
npm test
npm run test:ml
```

## Stack

- **CLI:** Node.js
- **Vision:** Python, OpenCV, MediaPipe
- **License:** MIT
