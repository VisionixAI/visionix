"""
Real-Time Person Detection with Restricted Zone Alert
Author: Your Name
Date: 2025-08-13

Dependencies:
    - ultralytics (YOLOv8/YOLOv10)
    - opencv-python
    - numpy

Usage:
    1. Install dependencies:
        pip install ultralytics opencv-python numpy
    2. Adjust CONFIG VARIABLES below as needed.
    3. Run the cell.
"""

import cv2
import numpy as np
# import argparse # Removed argparse as it's not needed in Colab
from ultralytics import YOLO



# --------------------------------------------------------------------------------------------------
# CONFIG VARIABLES (Adjust as needed)
# --------------------------------------------------------------------------------------------------
MODEL_NAME         = "yolov8n.pt"  # or yolov8m.pt / yolov10.pt
CONFIDENCE_THRESH  = 0.6           # Minimum confidence for detection
FRAME_WIDTH        = 1280          # Resize width for processing
FRAME_HEIGHT       = 720           # Resize height for processing

# Polygonal restricted zone coordinates (x, y)
RESTRICTED_ZONE = np.array([
    (300, 400),
    (1000, 400),
    (1000, 700),
    (300, 700)
], dtype=np.int32)

# Colors in BGR
COLOR_BOX         = (0, 255, 0)    # Green
COLOR_TEXT        = (0, 255, 0)    # Green
COLOR_NO_PERSON   = (0, 0, 255)    # Red
COLOR_TRESPASS    = (0, 255, 255)  # Yellow

# --------------------------------------------------------------------------------------------------
# Helper functions
# --------------------------------------------------------------------------------------------------
def draw_zone(frame, polygon, color=(255, 0, 0), thickness=2):
    """Draw the restricted polygonal zone on the frame."""
    cv2.polylines(frame, [polygon], isClosed=True, color=color, thickness=thickness)

def is_intersecting(box, polygon):
    """Check if the bounding box intersects the restricted polygonal zone."""
    x1, y1, x2, y2 = box
    # Create box polygon
    box_poly = np.array([
        (x1, y1),
        (x2, y1),
        (x2, y2),
        (x1, y2)
    ], dtype=np.int32)
    # Use cv2.rotatedRectangleIntersection or point-in-poly test
    # Here, sample box corners against zone
    for point in box_poly:
        if cv2.pointPolygonTest(polygon, tuple(point), False) >= 0:
            return True
    return False

# --------------------------------------------------------------------------------------------------
# Main Processing
# --------------------------------------------------------------------------------------------------
def main(video_source):
    # Load model
    try:
        model = YOLO(MODEL_NAME, weights_only=False)
    except Exception as e:
        print(f"[ERROR] Failed to load model '{MODEL_NAME}': {e}")
        return

    # Open video source
    cap = cv2.VideoCapture(video_source)
    if not cap.isOpened():
        print(f"[ERROR] Cannot open video source {video_source}")
        return

    # Set desired frame size
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, FRAME_WIDTH)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, FRAME_HEIGHT)

    print("[INFO] Starting real-time detection. Press 'q' to quit.")

    while True:
        ret, frame = cap.read()
        if not ret:
            print("[WARNING] Frame not received. Exiting.")
            break

        # Run inference
        results = model(frame, conf=CONFIDENCE_THRESH, classes=[0])  # class 0 = person

        # Draw restricted zone
        draw_zone(frame, RESTRICTED_ZONE, color=(255, 0, 0), thickness=2)

        persons_detected = False

        # Process detections
        for det in results[0].boxes:
            conf = float(det.conf)
            x1, y1, x2, y2 = map(int, det.xyxy)
            persons_detected = True

            # Check restricted zone
            if is_intersecting((x1, y1, x2, y2), RESTRICTED_ZONE):
                label = f"Trespasser Found {conf:.2f}"
                box_color = COLOR_TRESPASS
                text_color = COLOR_TRESPASS
                print(f"[ALERT] Trespasser detected at {x1,y1,x2,y2} with confidence {conf:.2f}")
            else:
                label = f"Person Found {conf:.2f}"
                box_color = COLOR_BOX
                text_color = COLOR_TEXT

            # Draw bounding box
            cv2.rectangle(frame, (x1, y1), (x2, y2), box_color, 2)
            # Draw label
            (text_w, text_h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.6, 1)
            cv2.rectangle(frame, (x1, y1 - text_h - 10), (x1 + text_w, y1), box_color, -1)
            cv2.putText(frame, label, (x1, y1 - 5),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, text_color, 1, cv2.LINE_AA)

        # Overlay "No Person Found" if none
        if not persons_detected:
            cv2.putText(frame, "No Person Found", (10, 30),
                        cv2.FONT_HERSHEY_SIMPLEX, 1.0, COLOR_NO_PERSON, 2, cv2.LINE_AA)

        # Display
        cv2.imshow("Person Detection", frame)
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Cleanup
    cap.release()
    cv2.destroyAllWindows()

# --------------------------------------------------------------------------------------------------
# Main execution
# --------------------------------------------------------------------------------------------------
if __name__ == "__main__":
    # Define the video source here (0 for webcam, or an RTSP URL)
    video_source = 0
    main(video_source)
