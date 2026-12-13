import { NextResponse } from "next/server";

interface HealthResponse {
  status: "ok" | "degraded";
  timestamp: string;
  version: string;
  github: {
    authenticated: boolean;
    rateLimit: {
      remaining: number | null;
      limit: number | null;
      resetsAt: string | null;
    };
  };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "gitpulse-app",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let remaining: number | null = null;
  let limit: number | null = null;
  let resetsAt: string | null = null;
  let degraded = false;

  try {
    const res = await fetch("https://api.github.com/rate_limit", {
      headers,
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json() as {
        resources: { core: { remaining: number; limit: number; reset: number } };
      };
      remaining = data.resources.core.remaining;
      limit = data.resources.core.limit;
      resetsAt = new Date(data.resources.core.reset * 1000).toISOString();
      if (remaining === 0) degraded = true;
    }
  } catch {
    // GitHub unreachable — health still reports, just without rate data
  }

  const body: HealthResponse = {
    status: degraded ? "degraded" : "ok",
    timestamp: new Date().toISOString(),
    version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
    github: {
      authenticated: Boolean(token),
      rateLimit: { remaining, limit, resetsAt },
    },
  };

  return NextResponse.json(body);
}
