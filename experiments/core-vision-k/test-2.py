"""
YOLOv8 + Simple Centroid Tracker
--------------------------------
A compact, zero-training prototype that performs real-time detection
using a pretrained YOLO model (YOLOv8) and a lightweight centroid-based
tracker. This reproduces the behavior from the video: real-time boxes,
IDs, and overlays — without training.

Requirements:
    pip install ultralytics opencv-python

Usage examples:
    python yolo_tracking_no_training.py --source 0                 # webcam
    python yolo_tracking_no_training.py --source video.mp4        # video file
    python yolo_tracking_no_training.py --model yolov8n.pt        # custom yolov8 weights

Note: For production-level tracking (re-identification, occlusion
handling), swap the simple tracker for DeepSORT/ByteTrack.
"""

import cv2
import time
import argparse
import numpy as np
from ultralytics import YOLO


class CentroidTracker:
    """Very small and fast centroid-distance tracker.
    Not as robust as SORT/DeepSORT but zero-dependency and good for
    many simple applications.
    """

    def __init__(self, max_lost=30, max_distance=50):
        # max_lost: maximum number of consecutive frames object can be lost
        # max_distance: maximum pixel distance to consider a match
        self.next_object_id = 0
        self.objects = dict()        # object_id -> centroid
        self.bboxes = dict()         # object_id -> bbox
        self.lost = dict()           # object_id -> lost_count
        self.max_lost = max_lost
        self.max_distance = max_distance

    def register(self, centroid, bbox):
        self.objects[self.next_object_id] = centroid
        self.bboxes[self.next_object_id] = bbox
        self.lost[self.next_object_id] = 0
        self.next_object_id += 1

    def deregister(self, object_id):
        del self.objects[object_id]
        del self.bboxes[object_id]
        del self.lost[object_id]

    def update(self, rects):
        """rects: list of boxes in (x1, y1, x2, y2) format
        Returns: dict of object_id -> bbox
        """
        if len(rects) == 0:
            # mark all as lost
            remove_ids = []
            for oid in list(self.lost.keys()):
                self.lost[oid] += 1
                if self.lost[oid] > self.max_lost:
                    remove_ids.append(oid)
            for oid in remove_ids:
                self.deregister(oid)
            return self.bboxes.copy()

        input_centroids = np.zeros((len(rects), 2), dtype="int")
        for (i, (x1, y1, x2, y2)) in enumerate(rects):
            cX = int((x1 + x2) / 2.0)
            cY = int((y1 + y2) / 2.0)
            input_centroids[i] = (cX, cY)

        # if no existing objects, register all
        if len(self.objects) == 0:
            for i in range(0, len(input_centroids)):
                self.register(input_centroids[i], rects[i])
            return self.bboxes.copy()

        # build arrays of existing object centroids
        object_ids = list(self.objects.keys())
        object_centroids = list(self.objects.values())
        object_centroids = np.array(object_centroids)

        # compute distance between each pair of object and input centroid
        D = np.linalg.norm(object_centroids[:, None] - input_centroids[None, :], axis=2)

        # greedily match smallest distances first
        rows = D.min(axis=1).argsort()
        cols = D.argmin(axis=1)[rows]

        assigned_rows = set()
        assigned_cols = set()

        for (row, col) in zip(rows, cols):
            if row in assigned_rows or col in assigned_cols:
                continue
            if D[row, col] > self.max_distance:
                continue
            oid = object_ids[row]
            self.objects[oid] = input_centroids[col]
            self.bboxes[oid] = rects[col]
            self.lost[oid] = 0
            assigned_rows.add(row)
            assigned_cols.add(col)

        # check unassigned input centroids -> new objects
        for i in range(0, len(input_centroids)):
            if i not in assigned_cols:
                self.register(input_centroids[i], rects[i])

        # check unassigned existing objects -> mark lost
        for i in range(0, len(object_centroids)):
            if i not in assigned_rows:
                oid = object_ids[i]
                self.lost[oid] += 1
                if self.lost[oid] > self.max_lost:
                    self.deregister(oid)

        return self.bboxes.copy()


def draw_overlay(frame, boxes, ids_map, class_map, fps=None):
    """Draw boxes, IDs and labels on frame.
    boxes: list of (x1,y1,x2,y2,conf,cls)
    ids_map: dict of id -> bbox (x1,y1,x2,y2)
    class_map: list or dict mapping class index to name
    """
    for bbox_info in boxes:
        x1, y1, x2, y2, conf, cls = bbox_info
        color = (0, 255, 0)
        cv2.rectangle(frame, (int(x1), int(y1)), (int(x2), int(y2)), color, 2)
        label = f"{class_map.get(int(cls), str(int(cls)))} {conf:.2f}"
        cv2.putText(frame, label, (int(x1), int(y1) - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 2)

    # draw tracked IDs
    for oid, bbox in ids_map.items():
        x1, y1, x2, y2 = bbox
        cx = int((x1 + x2) / 2)
        cy = int((y1 + y2) / 2)
        cv2.putText(frame, f"ID {oid}", (cx - 10, cy), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)
        cv2.circle(frame, (cx, cy), 4, (0, 0, 255), -1)

    if fps is not None:
        cv2.putText(frame, f"FPS: {fps:.1f}", (10, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0), 2)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=0, help="Video source (device index or file path)")
    parser.add_argument("--model", default="yolov8n.pt", help="YOLOv8 weights or model name")
    parser.add_argument("--conf", type=float, default=0.35, help="Confidence threshold")
    parser.add_argument("--max-distance", type=int, default=80, help="Tracker max distance (pixels)")
    parser.add_argument("--max-lost", type=int, default=30, help="Tracker max lost frames")
    args = parser.parse_args()

    # load model
    print("Loading model... (this will download weights the first time)")
    model = YOLO(args.model)

    # open video
    src = int(args.source) if str(args.source).isdigit() else args.source
    cap = cv2.VideoCapture(src)
    if not cap.isOpened():
        print("Failed to open source:", args.source)
        return

    tracker = CentroidTracker(max_lost=args.max_lost, max_distance=args.max_distance)

    prev_time = time.time()
    fps = 0.0

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        # inference (Ultralytics YOLO accepts BGR frames)
        results = model(frame, conf=args.conf, imgsz=640)
        # results is iterable; pick first (batch size 1)
        r = results[0]

        boxes = []  # x1, y1, x2, y2, conf, cls
        if hasattr(r, 'boxes') and len(r.boxes) > 0:
            for box in r.boxes:
                x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
                conf = float(box.conf[0].cpu().numpy())
                cls = int(box.cls[0].cpu().numpy())
                boxes.append((x1, y1, x2, y2, conf, cls))

        # filter boxes by confidence already handled by model call
        rects = [(b[0], b[1], b[2], b[3]) for b in boxes]

        # update tracker
        ids_map = tracker.update(rects)

        # draw overlays
        class_map = {i: name for i, name in enumerate(model.names)}
        curr_time = time.time()
        fps = 0.9 * fps + 0.1 * (1.0 / (curr_time - prev_time + 1e-6))
        prev_time = curr_time

        draw_overlay(frame, boxes, ids_map, class_map, fps=fps)

        cv2.imshow("YOLO + Tracker", frame)
        key = cv2.waitKey(1) & 0xFF
        if key == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == '__main__':
    main()
