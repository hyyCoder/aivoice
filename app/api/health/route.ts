import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "soniq-ai",
    checks: {
      next: "healthy",
      websocket: process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:8787",
      ffmpeg: process.env.FFMPEG_PATH ?? "ffmpeg",
      aiWorker: process.env.PYTHON_AI_SERVICE_URL ?? "http://localhost:8010"
    }
  });
}
