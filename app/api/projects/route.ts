import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    projects: [
      { id: "project_demo_1", name: "Podcast mastering demo", status: "enhanced" },
      { id: "project_demo_2", name: "Video interview repair", status: "processing" }
    ]
  });
}
