import { createId } from "@/lib/utils";

export type JobStatus = "queued" | "extracting" | "enhancing" | "mastering" | "transcribing" | "exporting" | "completed" | "failed";

export type ProcessingJob = {
  id: string;
  projectId: string;
  fileName: string;
  status: JobStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
  transcript?: string;
  exportUrl?: string;
};

const jobs = new Map<string, ProcessingJob>();

export function createJob(projectId: string, fileName: string) {
  const now = new Date().toISOString();
  const job: ProcessingJob = {
    id: createId("job"),
    projectId,
    fileName,
    status: "queued",
    progress: 3,
    createdAt: now,
    updatedAt: now
  };
  jobs.set(job.id, job);
  return job;
}

export function getJob(id: string) {
  return jobs.get(id);
}

export function listJobs() {
  return Array.from(jobs.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function advanceJob(id: string) {
  const job = jobs.get(id);
  if (!job) return undefined;
  const stages: JobStatus[] = ["queued", "extracting", "enhancing", "mastering", "transcribing", "exporting", "completed"];
  const nextProgress = Math.min(100, job.progress + Math.round(10 + Math.random() * 18));
  const stage = stages[Math.min(stages.length - 1, Math.floor(nextProgress / 16))];
  const next: ProcessingJob = {
    ...job,
    status: nextProgress >= 100 ? "completed" : stage,
    progress: nextProgress,
    updatedAt: new Date().toISOString(),
    transcript: nextProgress >= 82 ? "Generated transcript preview: enhanced speech is ready for review and export." : job.transcript,
    exportUrl: nextProgress >= 100 ? `/api/exports/${job.id}` : job.exportUrl
  };
  jobs.set(id, next);
  return next;
}
