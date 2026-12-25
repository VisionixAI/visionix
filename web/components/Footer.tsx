import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          College project by{" "}
          <a
            href="https://sreecharandesu.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-200 underline-offset-4 hover:underline"
          >
            SreeCharan Desu
          </a>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link href="/docs" className="hover:text-zinc-200">
            Docs
          </Link>
          <a
            href="https://github.com/VisionixAI/visionix"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200"
          >
            GitHub
          </a>
          <p>MIT licensed</p>
        </div>
      </div>
    </footer>
  );
}
