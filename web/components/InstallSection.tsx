export default function InstallSection() {
  return (
    <section id="install" className="scroll-mt-20 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Run the vision pipeline locally
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
          The camera pipeline needs Python, OpenCV, and a local camera or video
          file. It is not installed by this website and it is not part of the
          Vercel build.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="min-w-0 rounded-xl border border-white/10 bg-[#111113] p-5">
            <h3 className="text-sm font-medium text-zinc-100">YOLOv8 core</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Webcam or video file, person tracking, and a 4×4 occupancy grid.
            </p>
            <pre tabIndex={0} className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-white/10 bg-black p-3 font-mono text-xs leading-6 text-zinc-300">
{`git clone https://github.com/VisionixAI/visionix.git
cd visionix/core-ml
pip install -r requirements.txt
python main.py`}
            </pre>
          </article>

          <article className="min-w-0 rounded-xl border border-white/10 bg-[#111113] p-5">
            <h3 className="text-sm font-medium text-zinc-100">CLI</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Analyze a video file from the terminal. The CLI is in this
              repository and is not published as a global npm package.
            </p>
            <pre tabIndex={0} className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-white/10 bg-black p-3 font-mono text-xs leading-6 text-zinc-300">
{`cd visionix/cli
npm install
node bin/visionix.js --help
node bin/visionix.js analyze path/to/video.mp4`}
            </pre>
          </article>
        </div>
      </div>
    </section>
  );
}
