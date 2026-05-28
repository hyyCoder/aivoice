"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { CheckCircle2, CloudUpload, ExternalLink, FileAudio, FolderOpen, Loader2, Play, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { AudioVisualizer } from "@/components/audio-visualizer";
import { Button } from "@/components/ui/button";
import { acceptedFormats } from "@/lib/constants";
import { formatBytes } from "@/lib/utils";
import { getLastProject, getRecentProjects, RecentProject, rememberUpload } from "@/lib/local-history";

type Job = {
  id: string;
  status: string;
  progress: number;
  transcript?: string;
  exportUrl?: string;
};

export function UploadStudio() {
  const [recent, setRecent] = useState<RecentProject[]>([]);
  const [job, setJob] = useState<Job | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setRecent(getRecentProjects());
  }, []);

  useEffect(() => {
    if (!job || job.progress >= 100) return;
    const timer = window.setInterval(async () => {
      const response = await fetch(`/api/jobs/${job.id}`, { method: "PATCH" });
      const next = (await response.json()) as Job;
      setJob(next);
      if (next.progress >= 100) {
        toast.success("Enhancement complete");
        window.clearInterval(timer);
      }
    }, 1200);
    return () => window.clearInterval(timer);
  }, [job]);

  const onDrop = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setIsUploading(true);
    const localProject = rememberUpload(file);
    setRecent(getRecentProjects());
    const body = new FormData();
    body.append("file", file);
    body.append("projectId", localProject.id);
    const response = await fetch("/api/upload", { method: "POST", body });
    if (!response.ok) {
      toast.error("Upload failed");
      setIsUploading(false);
      return;
    }
    const data = (await response.json()) as { job: Job };
    setJob(data.job);
    setIsUploading(false);
    toast.success("Upload received. AI pipeline started.");
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    maxSize: 1024 * 1024 * 1024,
    accept: {
      "audio/*": [".mp3", ".wav", ".m4a"],
      "video/*": [".mp4", ".mov", ".avi", ".mkv"]
    }
  });

  const lastProject = useMemo(() => (typeof window === "undefined" ? undefined : getLastProject()), [recent]);

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <div className="glass rounded-[2rem] p-5 shadow-soft sm:p-8">
        <div
          {...getRootProps()}
          className="grid min-h-[360px] cursor-pointer place-items-center rounded-[1.5rem] border border-dashed border-ink/25 bg-white/65 p-8 text-center transition hover:border-electric dark:border-white/20 dark:bg-white/5"
        >
          <input {...getInputProps()} />
          <div>
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-ink text-white shadow-glow dark:bg-white dark:text-ink">
              {isUploading ? <Loader2 className="h-8 w-8 animate-spin" /> : <CloudUpload className="h-8 w-8" />}
            </div>
            <h2 className="mt-6 text-3xl font-semibold">{isDragActive ? "Drop it into the studio" : "Upload audio or video"}</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink/65 dark:text-cloud/65">Chunk-ready upload flow with local preview history, validation, retries, and background job orchestration.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {acceptedFormats.map((format) => (
                <span key={format} className="rounded-full border border-ink/10 px-3 py-1 text-xs font-semibold dark:border-white/10">{format}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => lastProject && toast.info(`Opening ${lastProject.name}`)}>
            <FolderOpen className="h-4 w-4" /> Open Last Project
          </Button>
          <Button variant="secondary" onClick={() => window.open(window.location.href, "_blank")}>
            <ExternalLink className="h-4 w-4" /> Open in Browser
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass rounded-[2rem] p-5 shadow-soft sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-electric">Live AI Status</p>
              <h3 className="text-2xl font-semibold">{job ? job.status : "Ready"}</h3>
            </div>
            {job?.progress === 100 ? <CheckCircle2 className="h-7 w-7 text-mint" /> : <RefreshCw className="h-7 w-7 text-ink/35 dark:text-white/40" />}
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-electric via-mint to-coral transition-all" style={{ width: `${job?.progress ?? 0}%` }} />
          </div>
          <p className="mt-3 text-sm text-ink/60 dark:text-cloud/60">{job ? `${job.progress}% complete` : "Upload a file to start enhancement."}</p>
        </div>
        <AudioVisualizer variant="after" />
        <div className="glass rounded-[2rem] p-5 shadow-soft sm:p-6">
          <h3 className="flex items-center gap-2 text-xl font-semibold"><FileAudio className="h-5 w-5 text-coral" /> Open Recent Files</h3>
          <div className="mt-4 space-y-3">
            {recent.length ? recent.map((item) => (
              <button key={item.id} className="flex w-full items-center justify-between rounded-2xl bg-white/70 p-4 text-left text-sm transition hover:bg-white dark:bg-white/5 dark:hover:bg-white/10">
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-ink/55 dark:text-cloud/55">{formatBytes(item.size)} • {item.status}</span>
                </span>
                <Play className="h-4 w-4" />
              </button>
            )) : <p className="text-sm text-ink/60 dark:text-cloud/60">No local uploads yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
