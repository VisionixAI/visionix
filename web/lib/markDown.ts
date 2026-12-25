export const markdownContent = `
# VisionixAI documentation

VisionixAI marks occupancy on a camera frame. It divides the image into a grid and keeps a state for each cell. The local vision core prints those state changes. It does not control lights, fans, or other hardware.

This website is the project site. It does not run OpenCV, YOLOv8, or camera capture.

## What lives where

- \`web/\` — Next.js project site. This is the Vercel app.
- \`core-ml/\` — YOLOv8 tracking, 4×4 grid, ON / pending / OFF states.
- \`cli/\` — Terminal tool that analyzes a video file with a Python vision core.
- \`core-ml/Demo.ipynb\` — Notebook walkthrough of the vision core.

Model weights such as \`yolov8n.pt\` and \`yolov8n-face.pt\` stay in the repository for local use. They are not part of the Vercel bundle.

## Local vision core

\`core-ml/main.py\` opens a camera or video file, tracks people with YOLOv8, and updates a 4×4 grid.

Default settings in \`core-ml/config.py\`:

- \`VIDEO_SOURCE = 0\` for the default webcam, or a path to a video file
- \`GRID_ROWS = 4\`, \`GRID_COLS = 4\`
- \`DELAY_SECONDS = 15\`
- \`MODEL_NAME = yolov8n-face.pt\`

A person is assigned to a cell from the bottom-center of the detection box. After someone has been in a cell for 15 seconds, the cell turns ON. After the cell has been empty for 15 seconds, it turns OFF. Leaving during a pending timer cancels that timer.

\`\`\`bash
cd core-ml
pip install -r requirements.txt
python main.py
\`\`\`

Press \`q\` in the preview window to stop.

## CLI

The CLI is not published as a global npm package. Run it from the repository:

\`\`\`bash
cd cli
npm install
node bin/visionix.js --help
node bin/visionix.js analyze path/to/video.mp4
\`\`\`

\`npm install\` in \`cli/\` sets up a Python environment for the CLI vision core. That step needs Python 3 and a network connection. The website install does not do this.

## Deploying the website

The Next.js app lives in \`web/\`. On Vercel:

1. Import \`VisionixAI/visionix\`.
2. Set **Root Directory** to \`web\`.
3. Leave the framework as Next.js.
4. Build command: \`npm run build\`.
5. Install command: \`npm ci\`.

Do not point the Vercel project at the repository root. The vision runtime and model weights must stay out of that deployment.

This \`web/\` app is deployed at \`https://visionix-web.vercel.app\`. \`https://visionix.sreecharandesu.in\` currently serves the landing site from \`VisionixAI/visionix-ai\`. \`https://visionix-ai.vercel.app\` redirects to that host. That custom domain is not this project's URL.

### Environment variables

- \`NEXT_PUBLIC_SITE_URL\` — optional. Canonical site URL for metadata. The verified public host is \`https://visionix-web.vercel.app\`.
- \`VISIONIX_CAMERA_API_URL\` — optional. HTTP(S) URL of a camera service that runs off Vercel. Leave empty for a normal site deploy.

If \`VISIONIX_CAMERA_API_URL\` is empty, \`/api/runtime\` returns an unconfigured camera status and the Runtime section explains that. The site still builds and serves.

If the URL is set, the server requests it and shows one of: ready, empty, unreachable, or invalid URL. A missing or failing camera service does not take the site down.

Do not put camera credentials in \`NEXT_PUBLIC_\` variables. Those values are visible in the browser.

## Architecture

\`\`\`mermaid
flowchart LR
  Camera[Camera or video] --> Local[Local OpenCV and YOLOv8]
  Local --> Grid[4x4 zone states]
  Grid --> Console[Console ON and OFF signals]
  Site[Next.js site on Vercel] --> Docs[Docs and simulation]
  Site --> Status["/api/runtime"]
  Status -.-> Optional[Optional camera service URL]
\`\`\`

## Limits

- No hosted camera processing on Vercel
- No hardware control
- The homepage grid is a simulation, not a live feed
- The CLI and \`core-ml\` are separate local tools with different detectors and grid sizes
`;
