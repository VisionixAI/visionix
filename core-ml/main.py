import argparse
import cv2
import sys
from config import VIDEO_SOURCE
from core.tracker import PersonTracker
from core.grid_manager import GridManager
from utils import visualisation as viz

def run_pipeline(source=VIDEO_SOURCE, headless=False):
    # --- 1. INITIALIZATION ---
    cap = cv2.VideoCapture(source)
    if not cap.isOpened():
        print(f"Error: Could not open video source {source}")
        sys.exit(1)

    # Read one frame to get dimensions
    success, frame = cap.read()
    if not success:
        print("Error: Could not read first frame.")
        sys.exit(1)
    
    frame_height, frame_width, _ = frame.shape
    
    # Initialize our core components
    tracker = PersonTracker()
    grid_manager = GridManager(frame_width, frame_height)

    # A file is timed by its own frame rate, so results do not depend on how
    # fast this machine runs the model. A camera uses the clock.
    fps = cap.get(cv2.CAP_PROP_FPS) if isinstance(source, str) else 0
    frame_index = 0

    # --- 2. MAIN PROCESSING LOOP ---
    pending = frame  # the frame read above is processed first
    while cap.isOpened():
        if pending is not None:
            frame, pending = pending, None
        else:
            success, frame = cap.read()
            if not success:
                print("Video ended or frame read error.")
                break
        now = frame_index / fps if fps > 0 else None
        frame_index += 1
        
        # This set will hold all grids occupied in *this* frame
        occupied_grids_this_frame = set()

        # --- 3. TRACKING ---
        boxes, track_ids = tracker.process_frame(frame)
        
        # --- 4. PROCESS DETECTIONS ---
        if track_ids is not None:
            for box, track_id in zip(boxes, track_ids):
                # Get person's location (bottom-center)
                x1, y1, x2, y2 = box
                person_location_x = (x1 + x2) // 2
                person_location_y = y2
                
                # Find which grid cell they are in
                grid_coord = grid_manager.get_grid_cell(person_location_x, person_location_y)
                
                # Mark this grid as occupied
                occupied_grids_this_frame.add(grid_coord)
                
                # Draw the person's box and info
                viz.draw_person(frame, box, track_id, grid_coord)

        # --- 5. UPDATE AUTOMATION STATE ---
        grid_manager.update_states(occupied_grids_this_frame, now)
        
        # --- 6. DRAW VISUALIZATIONS ---
        viz.draw_grid_lines(frame, grid_manager.cell_width, grid_manager.cell_height)
        viz.draw_grid_states(frame, grid_manager)
        
        # --- 7. DISPLAY FRAME ---
        if not headless:
            cv2.imshow("Visionix Smart Grid", frame)

            if cv2.waitKey(1) & 0xFF == ord("q"):
                print("Exiting...")
                break

    # --- 8. CLEANUP ---
    cap.release()
    if not headless:
        cv2.destroyAllWindows()

def parse_args():
    parser = argparse.ArgumentParser(description="VisionixAI research pipeline.")
    parser.add_argument("--source", help="video file; the camera in config.py is used if omitted")
    parser.add_argument("--headless", action="store_true", help="do not open a preview window")
    return parser.parse_args()


if __name__ == "__main__":
    args = parse_args()
    run_pipeline(args.source or VIDEO_SOURCE, args.headless)