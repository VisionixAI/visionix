"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold text-zinc-50">This page could not be loaded</h1>
      <p className="mt-3 text-sm leading-6 text-zinc-400">
        The project site hit an unexpected error. You can try again, or return to
        the homepage.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950"
        >
          Try again
        </button>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm text-zinc-100"
        >
          Back to homepage
        </a>
      </div>
    </div>
  );
}
