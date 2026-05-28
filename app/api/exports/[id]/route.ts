import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json({
    id,
    audio: `/exports/${id}.wav`,
    video: `/exports/${id}.mp4`,
    transcript: `/exports/${id}.vtt`,
    shareLink: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/share/${id}`
  });
}
