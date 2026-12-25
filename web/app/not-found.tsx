import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <SiteShell>
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
        <h1 className="text-2xl font-semibold text-zinc-50">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          That address is not part of the VisionixAI site. The homepage and docs
          are still available.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950"
          >
            Homepage
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm text-zinc-100"
          >
            Docs
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
