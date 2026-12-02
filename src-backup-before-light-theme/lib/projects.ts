import rawProjects from "@/data/projects.json";
import { Project } from "./types";

export const projects: Project[] = rawProjects as unknown as Project[];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getProjectsByStatus(status: Project["status"]): Project[] {
  return projects.filter((p) => p.status === status);
}
