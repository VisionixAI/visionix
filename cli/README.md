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
- Python 3.7+ and pip (for analysis)

## Install

From the repo:

```bash
cd cli
npm install
```

`npm install` runs a postinstall step that creates a per-user virtualenv (`~/.visionix-venv`) and installs the Python packages listed in `cli/ml-core/requirements.txt`. That can take a few minutes. Logs go to `~/visionix_postinstall.log`.

To skip the Python setup during install (for example in CI):

```bash
npm install --ignore-scripts
```

You can install the Python deps later with:

```bash
pip3 install -r cli/ml-core/requirements.txt
# or
visionix setup-ml
```

## Usage

Show help:

```bash
node cli/bin/visionix.js --help
```

Analyze a video file (after Python deps are installed):

```bash
node cli/bin/visionix.js analyze path/to/video.mp4
```

If the package is linked globally (`npm link` from `cli/`), the same commands work as `visionix`:

```bash
visionix analyze path/to/video.mp4
```

The ML core splits the frame into a 3×3 grid, runs MediaPipe pose detection, and prints ON/OFF triggers per zone based on recent activity.

## Tests

```bash
cd cli
npm install --ignore-scripts
npm test
```

## Stack

- **CLI:** Node.js
- **Vision:** Python, OpenCV, MediaPipe
- **License:** MIT
