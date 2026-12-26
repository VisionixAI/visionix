import argparse
import sys


def main(argv=None):
    parser = argparse.ArgumentParser(prog="visionix analyze", description="Report zone occupancy in a video.")
    parser.add_argument("video")
    parser.add_argument("--rows", type=int, default=3)
    parser.add_argument("--cols", type=int, default=3)
    parser.add_argument("--timeout", type=float, default=5.0, help="seconds before an empty zone turns OFF")
    parser.add_argument("--headless", action="store_true", help="do not open a preview window")
    args = parser.parse_args(argv)

    try:
        from app import VideoError, run_stream
    except ImportError as error:
        print(f"Missing Python dependency ({error}). Run: visionix setup-ml", file=sys.stderr)
        return 1

    try:
        run_stream(args.video, args.rows, args.cols, args.timeout, args.headless)
    except (VideoError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
