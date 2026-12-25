import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="scroll-mt-20 border-b border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="mb-4 text-sm text-zinc-400">College project, 2025</p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Occupancy zones from a camera feed
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            VisionixAI reads a camera frame, splits it into a grid, and marks each
            cell occupied or empty. The work stops at that signal. This website is
            the project site. Detection runs on a local machine with OpenCV and
            YOLOv8.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#demo"
              className="inline-flex items-center justify-center rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 hover:bg-white"
            >
              See the zone demo
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:bg-white/5"
            >
              Read the docs
            </Link>
          </div>
        </div>

        <dl className="grid gap-4 rounded-xl border border-white/10 bg-[#111113] p-5 text-sm">
          <div>
            <dt className="text-zinc-400">On this site</dt>
            <dd className="mt-1 text-zinc-200">Project pages, docs, and a zone simulation</dd>
          </div>
          <div>
            <dt className="text-zinc-400">On a local machine</dt>
            <dd className="mt-1 text-zinc-200">Camera or video, YOLOv8 tracking, 4×4 grid states</dd>
          </div>
          <div>
            <dt className="text-zinc-400">Not included</dt>
            <dd className="mt-1 text-zinc-200">Light or fan control, hosted camera processing</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
