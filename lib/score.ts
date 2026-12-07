import type { Project, ProjectVotes } from "./types";

/**
 * Net score used for ranking: likes minus dislikes.
 * Kept in one place so the future leaderboard and the cards agree.
 */
export function netScore(votes: ProjectVotes): number {
  return votes.up - votes.down;
}

export function rankProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => netScore(b.votes) - netScore(a.votes));
}
