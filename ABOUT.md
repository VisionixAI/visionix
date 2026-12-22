# VisionixAI

Uses an existing CCTV camera as an occupancy sensor. The frame is split into a grid of zones, and each zone gets an ON or OFF state: OFF once it's been empty for a set time, ON again when someone is back in it.

Site: [visionix.sreecharandesu.in](https://visionix.sreecharandesu.in)

| Repo | What's in it |
|---|---|
| [core-ml](https://github.com/VisionixAI/core-ml) | YOLOv8 tracking, the zone grid and its ON / PENDING / OFF states, with a demo notebook |
| [app](https://github.com/VisionixAI/app) | Node CLI (`visionix`) and Python vision core (OpenCV + MediaPipe) |
| [web](https://github.com/VisionixAI/web) | Next.js project site with a grid demo and docs page |

**Stack:** Python, YOLOv8 (Ultralytics), OpenCV, Next.js.

**Status:** Built as a college academic project in 2025, now archived. It works on a webcam or a recorded video and shows the zone states. It never got as far as controlling real hardware.


## Original pitch (2025)

VisionixAI is a computer vision platform for detecting presence in room zones and triggering automated responses, with no extra sensors or hardware.

Any room is divided into grid-based zones. When a zone is unoccupied for a few seconds, it signals to shut off lights, fans or other devices. When a person enters, it powers them back on. All logic is driven from a CLI, backed by vision models. Built for classrooms, offices and other shared spaces.

Planned components at the time:

- **CLI tool**: stream video, detect zones, emit signals.
- **Core CV model**: YOLO / MediaPipe zone presence detector.
- **API layer**: for future integrations with apps, dashboards and hardware.
