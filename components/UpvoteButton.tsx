"use client";

import { useEffect, useState } from "react";

const storageKey = (id: string) => `geu-build-hub:upvote:${id}`;

/**
 * Upvote toggle. For now the vote lives in localStorage; once accounts and the
 * votes API exist, swap the body of `toggle` for a request to it.
 */
export function UpvoteButton({ projectId, projectTitle, count }: { projectId: string; projectTitle: string; count: number }) {
  const [voted, setVoted] = useState(false);

  useEffect(() => {
    try {
      setVoted(window.localStorage.getItem(storageKey(projectId)) === "1");
    } catch {
      /* storage unavailable */
    }
  }, [projectId]);

  const toggle = () => {
    const next = !voted;
    setVoted(next);
    try {
      if (next) window.localStorage.setItem(storageKey(projectId), "1");
      else window.localStorage.removeItem(storageKey(projectId));
    } catch {
      /* storage unavailable */
    }
  };

  const total = count + (voted ? 1 : 0);

  return (
    <button
      type="button"
      className={`upvote${voted ? " is-voted" : ""}`}
      aria-pressed={voted}
      aria-label={`Upvote ${projectTitle}, ${total} upvotes`}
      onClick={toggle}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M7 2.5L12 9H2z" fill={voted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      <span>{total.toLocaleString("en-IN")}</span>
    </button>
  );
}
