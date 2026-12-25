import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import MarkdownArticle from "@/components/MarkdownArticle";
import { markdownContent } from "@/lib/markDown";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "How to run VisionixAI locally, and how the Next.js site is deployed on Vercel without the camera pipeline.",
};

export default function DocsPage() {
  return (
    <SiteShell>
      <div className="mx-auto min-w-0 max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <MarkdownArticle content={markdownContent} />
      </div>
    </SiteShell>
  );
}
