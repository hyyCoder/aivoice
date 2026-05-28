import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createJob } from "@/lib/jobs";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const schema = z.object({
  projectId: z.string().min(3)
});

const allowedExtensions = [".mp3", ".wav", ".m4a", ".mp4", ".mov", ".avi", ".mkv"];

export async function POST(request: NextRequest) {
  const limiter = rateLimit(request.headers.get("x-forwarded-for") ?? "local-upload", 12, 60_000);
  if (!limiter.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const parsed = schema.safeParse({ projectId: form.get("projectId") });
  if (!parsed.success || !(file instanceof File)) {
    return NextResponse.json({ error: "A valid projectId and file are required" }, { status: 400 });
  }

  const lowerName = file.name.toLowerCase();
  const isAllowed = allowedExtensions.some((extension) => lowerName.endsWith(extension));
  if (!isAllowed) {
    return NextResponse.json({ error: "Unsupported format" }, { status: 415 });
  }
  if (file.size > 1024 * 1024 * 1024) {
    return NextResponse.json({ error: "File exceeds 1GB limit" }, { status: 413 });
  }

  const job = createJob(parsed.data.projectId, file.name);
  return NextResponse.json({
    job,
    storage: {
      strategy: "local-preview-first",
      productionTargets: ["Supabase Storage", "Cloudinary", "AWS S3"],
      malwareScan: "hook-ready"
    }
  });
}
