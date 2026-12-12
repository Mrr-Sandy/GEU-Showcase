export type DepartmentId = "cs" | "mechanical" | "ece" | "research";

export interface Department {
  id: DepartmentId;
  name: string;
  shortName: string;
}

export type PreviewKind =
  | "dashboard"
  | "cad"
  | "pcb"
  | "mobile"
  | "paper"
  | "code"
  | "thermal"
  | "signal"
  | "map";

export interface ProjectVotes {
  up: number;
  down: number;
}

/** One student's vote on a project: a like, a dislike, or nothing yet. */
export type VoteChoice = "up" | "down" | null;

export interface Project {
  id: string;
  title: string;
  summary: string;
  department: DepartmentId;
  course: string;
  team: string[];
  year: number;
  preview: PreviewKind;
  /** Raw like and dislike counts. The leaderboard score is derived from these. */
  votes: ProjectVotes;
}
