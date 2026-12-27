# VisionixAI core-ml

The vision part of VisionixAI. It watches a camera feed, finds faces with a YOLOv8 face model, splits the frame into a 4x4 grid and keeps an ON/OFF state for each cell. When a cell has been empty for 15 seconds it switches to OFF. When someone has been in it for 15 seconds it switches back to ON. Each state change is printed to the console.

This engine differs from the one in `../cli`: the CLI uses MediaPipe Pose (one person, 3x3 grid, ON immediately, 5 second timeout). Their results are not interchangeable, and neither has been benchmarked for accuracy.

I built VisionixAI in 2025 as a college academic project. It stops at the signal: nothing here switches real lights or fans.

## Run it

```bash
pip install -r requirements.txt
python main.py                                  # webcam
python main.py --source clip.mp4 --headless     # a file, without a window
python -m unittest discover -s tests            # state-machine tests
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

**License:** the code is MIT. The `.pt` weight files are third-party (Ultralytics and the `yolo-face` project) and keep their own licences, which are not MIT; Ultralytics uses AGPL-3.0. Check them before reusing the weights.
