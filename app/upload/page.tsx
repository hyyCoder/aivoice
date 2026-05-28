import { Navbar } from "@/components/navbar";
import { UploadStudio } from "@/components/upload-studio";

export const metadata = { title: "Upload Studio" };

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-cloud px-6 pb-16 pt-32 text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[.22em] text-electric">Enhancement Studio</p>
        <h1 className="mt-3 text-4xl font-black sm:text-6xl">Clean, repair, master, and export.</h1>
        <p className="mt-4 max-w-2xl text-ink/65 dark:text-cloud/65">Upload audio or video and watch the AI pipeline progress from extraction through mastering, transcript, and export rendering.</p>
        <div className="mt-10">
          <UploadStudio />
        </div>
      </div>
    </main>
  );
}
