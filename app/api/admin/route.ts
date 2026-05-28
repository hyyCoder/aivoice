import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    users: 24832,
    revenue: 84910,
    queueDepth: 19,
    storageGb: 8400,
    workers: [{ id: "worker-voice-1", status: "healthy" }]
  });
}
