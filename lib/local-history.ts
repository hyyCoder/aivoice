"use client";

import { createId } from "@/lib/utils";

export type RecentProject = {
  id: string;
  name: string;
  size: number;
  type: string;
  createdAt: string;
  status: "uploaded" | "processing" | "enhanced" | "failed";
};

const key = "soniq.recentProjects";

export function getRecentProjects(): RecentProject[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as RecentProject[];
  } catch {
    return [];
  }
}

export function rememberUpload(file: File): RecentProject {
  const project: RecentProject = {
    id: createId("project"),
    name: file.name,
    size: file.size,
    type: file.type || "application/octet-stream",
    createdAt: new Date().toISOString(),
    status: "uploaded"
  };
  const next = [project, ...getRecentProjects().filter((item) => item.name !== file.name)].slice(0, 8);
  localStorage.setItem(key, JSON.stringify(next));
  localStorage.setItem("soniq.lastProjectId", project.id);
  return project;
}

export function getLastProject() {
  const id = typeof window === "undefined" ? null : localStorage.getItem("soniq.lastProjectId");
  return getRecentProjects().find((project) => project.id === id) ?? getRecentProjects()[0];
}
