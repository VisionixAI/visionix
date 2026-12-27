"use client";

import { useEffect, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { X } from "lucide-react";

function flattenText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join("");
  if (typeof node === "object" && "props" in node) {
    return flattenText(
      (node as { props?: { children?: ReactNode } }).props?.children,
    );
  }
  return "";
}

function MermaidBlock({ chart }: { chart: string }) {
  const [svg, setSvg] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      setStatus("loading");
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "strict",
        });
        const id = `mermaid-${Math.random().toString(36).slice(2)}`;
        const result = await mermaid.render(id, chart);
        if (!cancelled) {
          setSvg(result.svg);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setSvg("");
          setStatus("error");
        }
      }
    }

    void renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (status === "loading") {
    return (
      <p className="my-6 rounded-md border border-white/10 px-4 py-6 text-sm text-zinc-400" role="status">
        Drawing diagram…
      </p>
    );
  }

  if (status === "error") {
    return (
      <p className="my-6 rounded-md border border-white/10 px-4 py-6 text-sm text-zinc-400" role="alert">
        This diagram could not be drawn. The surrounding notes are still available.
      </p>
    );
  }

  return (
    <>
      <button
        type="button"
        className="my-6 w-full max-w-full overflow-x-auto rounded-md border border-white/10 bg-black p-4 text-left [&_svg]:h-auto [&_svg]:max-w-full"
        onClick={() => setOpen(true)}
      >
        <span className="sr-only">Open diagram</span>
        <span dangerouslySetInnerHTML={{ __html: svg }} />
        <span className="mt-3 block text-center text-xs text-zinc-400">
          Open diagram
        </span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-lg border border-white/10 bg-[#09090b]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="text-sm font-medium">Diagram</p>
              <button
                type="button"
                className="rounded-md p-2 hover:bg-white/5"
                onClick={() => setOpen(false)}
                aria-label="Close diagram"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div
              className="overflow-auto p-4"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default function MarkdownArticle({ content }: { content: string }) {
  if (!content.trim()) {
    return (
      <p className="text-sm text-zinc-400" role="status">
        Documentation is empty.
      </p>
    );
  }

  return (
    <article className="min-w-0 max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1
              id={flattenText(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
              className="mb-6 scroll-mt-20 text-3xl font-semibold tracking-tight text-zinc-50"
            >
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2
              id={flattenText(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
              className="mt-10 mb-3 scroll-mt-20 text-xl font-semibold text-zinc-50"
            >
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3
              id={flattenText(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
              className="mt-8 mb-2 scroll-mt-20 text-lg font-medium text-zinc-100"
            >
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 text-sm leading-7 text-zinc-400 sm:text-base">{children}</p>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-zinc-100 underline underline-offset-4"
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400 sm:text-base">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-zinc-400 sm:text-base">
              {children}
            </ol>
          ),
          li: ({ children }) => <li>{children}</li>,
          table: ({ children }) => (
            <div className="my-6 max-w-full overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-white/15 px-3 py-2 align-top font-medium text-zinc-100">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-white/10 px-3 py-2 align-top break-words text-zinc-400">{children}</td>
          ),
          strong: ({ children }) => <strong className="font-medium text-zinc-100">{children}</strong>,
          pre: ({ children }) => <>{children}</>,
          code({ className, children }) {
            const match = /language-(\w+)/.exec(className || "");
            const codeContent = flattenText(children).replace(/\n$/, "");

            if (match?.[1] === "mermaid") {
              return <MermaidBlock chart={codeContent} />;
            }

            if (!match) {
              return (
                <code className="rounded border border-white/10 bg-black px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-200">
                  {children}
                </code>
              );
            }

            return (
              <pre tabIndex={0} className="my-6 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-md border border-white/10 bg-black p-4 font-mono text-xs leading-6 text-zinc-300 sm:text-sm">
                <code>{codeContent}</code>
              </pre>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
