import { Code2 } from "lucide-react";
import { Navbar } from "@/components/navbar";

export const metadata = { title: "API Docs" };

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen bg-cloud px-6 pb-16 pt-32 text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-black uppercase tracking-[.22em] text-electric">API</p>
        <h1 className="mt-3 text-4xl font-black sm:text-6xl">Enhancement API for apps and platforms.</h1>
        <div className="glass mt-10 rounded-3xl p-6 shadow-soft">
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Code2 className="h-6 w-6 text-coral" /> Upload and process</h2>
          <pre className="mt-5 overflow-x-auto rounded-2xl bg-ink p-5 text-sm text-white"><code>{`POST /api/upload
Content-Type: multipart/form-data

file=<audio-or-video>
projectId=project_123

PATCH /api/jobs/{id}
GET /api/jobs/{id}
GET /api/exports/{id}`}</code></pre>
        </div>
      </div>
    </main>
  );
}
