import type { Project, ProjectVotes, VoteChoice } from "./types";

/**
 * Net score used for ranking: likes minus dislikes.
 * Kept in one place so the leaderboard and the cards agree.
 */
export function netScore(votes: ProjectVotes): number {
  return votes.up - votes.down;
}

/**
 * Returns the counts after one student changes their vote from `prev` to `next`.
 * Switching from a like to a dislike removes the like and adds the dislike.
 */
export function applyVote(votes: ProjectVotes, prev: VoteChoice, next: VoteChoice): ProjectVotes {
  const result = { ...votes };
  if (prev) result[prev] = Math.max(0, result[prev] - 1);
  if (next) result[next] += 1;
  return result;
}

/** Sorts by net score; on a tie the project with more likes ranks higher. */
export function compareProjects(a: Project, b: Project): number {
  return netScore(b.votes) - netScore(a.votes) || b.votes.up - a.votes.up;
}

export function rankProjects(projects: Project[]): Project[] {
  return [...projects].sort(compareProjects);
}
