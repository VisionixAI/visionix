# import cv2
# import numpy as np
# from ultralytics import YOLO
# import math
# import uuid

# # Load YOLOv8 model
# model = YOLO("yolov8s.pt")  # You can replace with yolov8s.pt for more accuracy

# # Open webcam
# cap = cv2.VideoCapture(0)

# # Grid settings
# GRID_ROWS = 2  # Number of rows
# GRID_COLS = 2  # Number of columns
# zone_ids = {}  # Store people in each zone

# # Function to generate grid zones dynamically
# def generate_grid(frame_width, frame_height):
#     zones = []
#     cell_w = frame_width // GRID_COLS
#     cell_h = frame_height // GRID_ROWS
#     for r in range(GRID_ROWS):
#         for c in range(GRID_COLS):
#             x1 = c * cell_w
#             y1 = r * cell_h
#             x2 = x1 + cell_w
#             y2 = y1 + cell_h
#             zones.append(((x1, y1), (x2, y2)))
#     return zones

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         break

#     height, width = frame.shape[:2]

#     # Get grid zones
#     zones = generate_grid(width, height)

#     # Run YOLOv8 detection
#     results = model(frame, conf=0.7, classes=[0])  # class 0 = person

#     # Draw zones
#     for i, ((x1, y1), (x2, y2)) in enumerate(zones):
#         cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 255), 2)
#         cv2.putText(frame, f"Zone {i+1}", (x1 + 10, y1 + 20),
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)

#     # Track counts in each zone
#     zone_counts = {i+1: 0 for i in range(len(zones))}

#     for r in results:
#         for box in r.boxes:
#             cls = int(box.cls[0])
#             conf = box.conf[0]
#             x1, y1, x2, y2 = map(int, box.xyxy[0])
#             cx, cy = (x1 + x2) // 2, (y1 + y2) // 2  # Center of person

#             # Draw detection
#             cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
#             cv2.circle(frame, (cx, cy), 5, (0, 0, 255), -1)

#             # Check which zone this person is in
#             for i, ((zx1, zy1), (zx2, zy2)) in enumerate(zones):
#                 if zx1 <= cx <= zx2 and zy1 <= cy <= zy2:
#                     zone_counts[i+1] += 1
#                     break

#     # Display counts
#     for i, ((x1, y1), (x2, y2)) in enumerate(zones):
#         cv2.putText(frame, f"Count: {zone_counts[i+1]}", (x1 + 10, y2 - 10),
#                     cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 0, 0), 2)

#     cv2.imshow("YOLOv8 Zone Counting", frame)

#     if cv2.waitKey(1) & 0xFF == ord('q'):
#         break

# cap.release()
# cv2.destroyAllWindows()

















# import cv2
# import numpy as np
# from ultralytics import YOLO
# from ultralytics.utils.plotting import Annotator
# from collections import defaultdict

# # Load YOLOv8 model (only 'person' class from COCO)
# model = YOLO('yolov8n.pt')
# model.fuse()

# # Video source: 0 for webcam, or path to video file
# cap = cv2.VideoCapture(0)

# # Tracker settings
# track_history = defaultdict(list)
# counts = {"in": 0, "out": 0}

# # Define colors
# color_in = (0, 255, 0)   # Green for IN
# color_out = (0, 0, 255)  # Red for OUT

# while True:
#     ret, frame = cap.read()
#     if not ret:
#         break

#     h, w, _ = frame.shape

#     # Define two horizontal zones based on frame size (top & bottom)
#     zone_height = int(h * 0.2)
#     zone_top_y = zone_height
#     zone_bottom_y = h - zone_height

#     # Run YOLOv8 detection (class 0 = person)
#     results = model.track(frame, persist=True, classes=[0], conf=0.5, iou=0.4)

#     # Draw zones
#     cv2.rectangle(frame, (0, zone_top_y), (w, zone_top_y + 2), color_in, 2)
#     cv2.rectangle(frame, (0, zone_bottom_y), (w, zone_bottom_y + 2), color_out, 2)

#     if results[0].boxes.id is not None:
#         for box, track_id in zip(results[0].boxes.xyxy, results[0].boxes.id):
#             x1, y1, x2, y2 = map(int, box)
#             center_y = int((y1 + y2) / 2)

#             track_history[track_id].append(center_y)
#             if len(track_history[track_id]) > 2:
#                 # Check movement direction
#                 if track_history[track_id][-2] < zone_top_y <= center_y:
#                     counts["in"] += 1
#                 elif track_history[track_id][-2] > zone_bottom_y >= center_y:
#                     counts["out"] += 1

#             # Draw bounding box
#             cv2.rectangle(frame, (x1, y1), (x2, y2), (255, 255, 0), 2)
#             cv2.putText(frame, f"ID: {track_id}", (x1, y1 - 5),
#                         cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0), 2)

#     # Show count info
#     cv2.putText(frame, f"IN: {counts['in']}", (20, 40),
#                 cv2.FONT_HERSHEY_SIMPLEX, 1.2, color_in, 3)
#     cv2.putText(frame, f"OUT: {counts['out']}", (20, 80),
#                 cv2.FONT_HERSHEY_SIMPLEX, 1.2, color_out, 3)

#     # Display result
#     cv2.imshow("YOLOv8 People Counting", frame)

#     if cv2.waitKey(1) & 0xFF == ord('q'):
#         break

# cap.release()
# cv2.destroyAllWindows()
