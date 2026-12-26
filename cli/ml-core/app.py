import cv2
import mediapipe as mp

from zones import ZoneTracker

DEFAULT_FPS = 30.0


class VideoError(Exception):
    pass


def draw_grid(frame, rows, cols):
    h, w = frame.shape[:2]
    for i in range(1, rows):
        cv2.line(frame, (0, i * h // rows), (w, i * h // rows), (100, 100, 100), 1)
    for j in range(1, cols):
        cv2.line(frame, (j * w // cols, 0), (j * w // cols, h), (100, 100, 100), 1)


def run_stream(video_path, rows=3, cols=3, timeout=5.0, headless=False):
    """Print each zone's ON/OFF changes and return the number of frames processed.

    MediaPipe Pose tracks one person, so this reports where that person is.
    Times are video time, so a file gives the same result on any machine.
    """
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise VideoError(f"Cannot open video: {video_path}")

    fps = cap.get(cv2.CAP_PROP_FPS)
    if not 0 < fps <= 1000:
        fps = DEFAULT_FPS

    frames = 0
    tracker = None
    try:
        with mp.solutions.pose.Pose() as pose:
            while True:
                ret, frame = cap.read()
                if not ret:
                    break
                h, w = frame.shape[:2]
                if tracker is None:
                    tracker = ZoneTracker(w, h, rows, cols, timeout)
                now = frames / fps
                frames += 1

                results = pose.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
                points = []
                if results.pose_landmarks:
                    points = [(lm.x * w, lm.y * h) for lm in results.pose_landmarks.landmark]

                for (row, col), active in tracker.update(points, now):
                    print(f"[{now:7.2f}s] zone {row}-{col} -> {'ON' if active else 'OFF'}")

                if not headless:
                    draw_grid(frame, rows, cols)
                    for x, y in points:
                        cv2.circle(frame, (int(x), int(y)), 3, (0, 255, 0), -1)
                    cv2.imshow("VisionixAI", frame)
                    if cv2.waitKey(1) & 0xFF == ord("q"):
                        break
    finally:
        cap.release()
        if not headless:
            cv2.destroyAllWindows()

    if frames == 0:
        raise VideoError(f"No frames could be read from: {video_path}")
    on = sum(tracker.active.values())
    print(f"Processed {frames} frames; {on} zone(s) ON at the end.")
    return frames
