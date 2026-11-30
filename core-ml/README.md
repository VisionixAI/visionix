# VisionixAI core-ml

The vision part of VisionixAI. It watches a camera feed, finds people with YOLOv8, splits the frame into a 4x4 grid and keeps an ON/OFF state for each cell. When a cell has been empty for 15 seconds it switches to OFF. When someone has been in it for 15 seconds it switches back to ON. Each state change is printed to the console.

I built VisionixAI in 2025 as a college academic project. It stops at the signal: nothing here switches real lights or fans.

## Run it

```bash
pip install -r requirements.txt
python main.py
```

`config.py` holds the settings: `VIDEO_SOURCE` (0 for a webcam, or a path to a video file), grid size, the delay before a cell changes state, and the YOLO weights to load. Both weight files (`yolov8n.pt`, `yolov8n-face.pt`) are in the repo.

## Layout

| Path | What it does |
|---|---|
| `main.py` | Reads frames, runs tracking, updates the grid, draws the overlay |
| `core/tracker.py` | YOLOv8 tracking through Ultralytics |
| `core/grid_manager.py` | Maps each person to a cell and runs the ON / PENDING / OFF states |
| `utils/visualisation.py` | Grid, boxes and state colours on the frame |
| `Demo.ipynb` | Notebook walkthrough |

**Stack:** Python, Ultralytics YOLOv8, OpenCV, NumPy.

**Status:** Archived. MIT licensed.
