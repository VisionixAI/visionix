"use client";

import { useEffect, useState } from "react";
import type { RuntimeReport } from "@/lib/config";

type LoadState = "loading" | "error" | "ready";

const STATUS_LABEL: Record<RuntimeReport["camera"]["status"], string> = {
  unconfigured: "Camera service not configured",
  misconfigured: "Camera service URL is invalid",
  unreachable: "Camera service unreachable",
  empty: "No zones reported",
  ready: "Camera service reporting zones",
};

export default function RuntimePanel() {
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [report, setReport] = useState<RuntimeReport | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoadState("loading");
      setErrorMessage("");
      try {
        const response = await fetch("/api/runtime", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Status request failed with HTTP ${response.status}.`);
        }
        const data = (await response.json()) as RuntimeReport;
        if (!cancelled) {
          setReport(data);
          setLoadState("ready");
        }
      } catch {
        if (!cancelled) {
          setErrorMessage(
            "The site could not load deployment status. Refresh the page to try again.",
          );
          setLoadState("error");
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="runtime" className="scroll-mt-20 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          What this deployment runs
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-400">
          Vercel hosts the Next.js site. OpenCV, YOLOv8, model weights, and camera
          capture stay off this host. If no camera service URL is set, the page
          says so instead of failing.
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#111113] p-5">
          {loadState === "loading" ? (
            <p className="text-sm text-zinc-400" role="status">
              Checking deployment status…
            </p>
          ) : null}

          {loadState === "error" ? (
            <div role="alert">
              <p className="text-sm font-medium text-zinc-100">Status unavailable</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{errorMessage}</p>
            </div>
          ) : null}

          {loadState === "ready" && report ? (
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-400">Website</p>
                <p className="mt-1 text-sm text-zinc-100">
                  Running on {report.web.host === "vercel" ? "Vercel" : "this machine"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-400">Camera pipeline</p>
                <p className="mt-1 text-sm font-medium text-zinc-100">
                  {STATUS_LABEL[report.camera.status]}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {report.camera.message}
                </p>
              </div>

              {report.camera.status === "ready" ? (
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {report.camera.zones.map((zone) => (
                    <li
                      key={zone.id}
                      className="rounded-md border border-white/10 px-3 py-2 text-sm"
                    >
                      <span className="text-zinc-400">{zone.id}</span>
                      <span className="mt-1 block text-zinc-100">{zone.state}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {report.camera.status === "empty" ? (
                <p className="text-sm text-zinc-400">
                  When the camera service starts sending zone objects, they will
                  appear here.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
