import type { Department, DepartmentId } from "./types";

export const departments: Department[] = [
  { id: "cs", name: "Computer Science and Engineering", shortName: "CS" },
  { id: "mechanical", name: "Mechanical Engineering", shortName: "Mechanical" },
  { id: "ece", name: "Electronics and Communication Engineering", shortName: "ECE" },
  { id: "research", name: "Research", shortName: "Research" },
];

export const departmentById = Object.fromEntries(
  departments.map((d) => [d.id, d]),
) as Record<DepartmentId, Department>;

export function isDepartmentId(value: unknown): value is DepartmentId {
  return typeof value === "string" && value in departmentById;
}
