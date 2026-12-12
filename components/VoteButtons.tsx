"use client";

import { useEffect, useState } from "react";
import { applyVote, netScore } from "@/lib/score";
import type { ProjectVotes, VoteChoice } from "@/lib/types";

const storageKey = (id: string) => `geu-build-hub:vote:${id}`;

function readVote(id: string): VoteChoice {
  try {
    const v = window.localStorage.getItem(storageKey(id));
    return v === "up" || v === "down" ? v : null;
  } catch {
    return null;
  }
}

function writeVote(id: string, vote: VoteChoice) {
  try {
    if (vote) window.localStorage.setItem(storageKey(id), vote);
    else window.localStorage.removeItem(storageKey(id));
  } catch {
    /* storage unavailable */
  }
}

/**
 * Like and dislike control. One vote per student per project; pressing the
 * same button again takes the vote back. For now the vote lives in
 * localStorage; once accounts and the votes API exist, send it there instead.
 */
export function VoteButtons({ projectId, projectTitle, votes }: { projectId: string; projectTitle: string; votes: ProjectVotes }) {
  const [vote, setVote] = useState<VoteChoice>(null);

  useEffect(() => {
    setVote(readVote(projectId));
  }, [projectId]);

  const choose = (choice: "up" | "down") => {
    const next = vote === choice ? null : choice;
    setVote(next);
    writeVote(projectId, next);
  };

  const counts = applyVote(votes, null, vote);
  const score = netScore(counts);

  return (
    <div className="vote" role="group" aria-label={`Vote on ${projectTitle}`}>
      <button
        type="button"
        className={`vote__btn${vote === "up" ? " is-up" : ""}`}
        aria-pressed={vote === "up"}
        aria-label={`Like, ${counts.up} likes`}
        onClick={() => choose("up")}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M7 2.5L12 9H2z" fill={vote === "up" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </button>
      <span className="vote__score" aria-live="polite" aria-label={`Score ${score}`}>
        {score.toLocaleString("en-IN")}
      </span>
      <button
        type="button"
        className={`vote__btn${vote === "down" ? " is-down" : ""}`}
        aria-pressed={vote === "down"}
        aria-label={`Dislike, ${counts.down} dislikes`}
        onClick={() => choose("down")}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M7 11.5L12 5H2z" fill={vote === "down" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
