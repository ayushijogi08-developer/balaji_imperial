import rawUnits from "@/data/units.json";
import { Unit } from "./types";

const units = rawUnits as unknown as Unit[];

export function getUnitsByProject(projectId: string): Unit[] {
  return units.filter((u) => u.projectId === projectId);
}
