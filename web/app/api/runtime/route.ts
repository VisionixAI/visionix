import { NextResponse } from "next/server";
import {
  getCameraApiUrl,
  parseCameraApiUrl,
  readZones,
  type RuntimeReport,
} from "@/lib/config";

export const dynamic = "force-dynamic";

const CAMERA_TIMEOUT_MS = 4000;

function report(
  camera: RuntimeReport["camera"],
): NextResponse<RuntimeReport> {
  return NextResponse.json({
    web: {
      ok: true,
      host: process.env.VERCEL ? "vercel" : "local",
    },
    camera,
  });
}

export async function GET() {
  const rawUrl = getCameraApiUrl();

  if (!rawUrl) {
    return report({
      status: "unconfigured",
      message:
        "No camera service URL is set. This deployment serves the project site only. Occupancy detection stays on a machine that can run OpenCV and YOLOv8.",
      zones: [],
    });
  }

  const cameraUrl = parseCameraApiUrl(rawUrl);
  if (!cameraUrl) {
    return report({
      status: "misconfigured",
      message:
        "VISIONIX_CAMERA_API_URL is set, but it is not a valid http or https URL. Fix the value or leave it empty.",
      zones: [],
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CAMERA_TIMEOUT_MS);

  try {
    const response = await fetch(cameraUrl, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
      headers: { Accept: "application/json" },
      redirect: "manual",
    });

    if (!response.ok) {
      return report({
        status: "unreachable",
        message: `The camera service responded with HTTP ${response.status}. The project site is still available.`,
        zones: [],
      });
    }

    const payload: unknown = await response.json().catch(() => null);
    const zones = readZones(payload);

    if (zones.length === 0) {
      return report({
        status: "empty",
        message:
          "The camera service is reachable, but it has not reported any zones yet.",
        zones: [],
      });
    }

    return report({
      status: "ready",
      message: "Live zone readings are coming from the configured camera service.",
      zones,
    });
  } catch {
    return report({
      status: "unreachable",
      message:
        "The camera service could not be reached from this deployment. The project site is still available.",
      zones: [],
    });
  } finally {
    clearTimeout(timer);
  }
}
