export type CameraStatus =
  | "unconfigured"
  | "misconfigured"
  | "unreachable"
  | "empty"
  | "ready";

export type ZoneState = "ON" | "OFF" | "PENDING_ON" | "PENDING_OFF" | "EMPTY" | "OCCUPIED";

export type ZoneReading = {
  id: string;
  state: string;
};

export type RuntimeReport = {
  web: {
    ok: true;
    host: "vercel" | "local";
  };
  camera: {
    status: CameraStatus;
    message: string;
    zones: ZoneReading[];
  };
};

const DEFAULT_SITE_URL = "http://localhost:3000";

function trimEnv(value: string | undefined): string {
  return value?.trim() ?? "";
}

export function getSiteUrl(): string {
  const configured = trimEnv(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "http:" || url.protocol === "https:") {
        return url.origin;
      }
    } catch {
      // Fall through to the Vercel URL or local default.
    }
  }

  // VERCEL_URL names one deployment, which sits behind Vercel sign-in, so link
  // previews could not load their image from it in production.
  const vercel =
    (process.env.VERCEL_ENV === "production" &&
      trimEnv(process.env.VERCEL_PROJECT_PRODUCTION_URL)) ||
    trimEnv(process.env.VERCEL_URL);
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "")}`;
  }

  return DEFAULT_SITE_URL;
}

export function getCameraApiUrl(): string {
  return trimEnv(process.env.VISIONIX_CAMERA_API_URL);
}

export function parseCameraApiUrl(raw: string): URL | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

export function readZones(payload: unknown): ZoneReading[] {
  if (!payload || typeof payload !== "object") {
    return [];
  }

  const record = payload as Record<string, unknown>;
  const source = Array.isArray(record.zones)
    ? record.zones
    : Array.isArray(payload)
      ? payload
      : [];

  return source.flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const zone = item as Record<string, unknown>;
    const id =
      typeof zone.id === "string" || typeof zone.id === "number"
        ? String(zone.id)
        : typeof zone.name === "string"
          ? zone.name
          : `zone-${index + 1}`;
    const state =
      typeof zone.state === "string"
        ? zone.state
        : typeof zone.status === "string"
          ? zone.status
          : "unknown";
    return [{ id, state }];
  });
}
