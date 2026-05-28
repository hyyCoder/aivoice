import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    providers: ["Clerk", "Firebase"],
    configured: Boolean(process.env.CLERK_SECRET_KEY || process.env.FIREBASE_PROJECT_ID)
  });
}
