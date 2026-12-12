import { describe, expect, it } from "vitest";
import { applyVote, netScore, rankProjects } from "./score";
import type { Project } from "./types";

const project = (id: string, up: number, down: number): Project => ({
  id,
  title: id,
  summary: "",
  department: "cs",
  course: "",
  team: [],
  year: 2026,
  preview: "code",
  votes: { up, down },
});

describe("netScore", () => {
  it("is likes minus dislikes", () => {
    expect(netScore({ up: 10, down: 3 })).toBe(7);
    expect(netScore({ up: 2, down: 5 })).toBe(-3);
  });
});

describe("applyVote", () => {
  const votes = { up: 10, down: 4 };

  it("adds a new like or dislike", () => {
    expect(applyVote(votes, null, "up")).toEqual({ up: 11, down: 4 });
    expect(applyVote(votes, null, "down")).toEqual({ up: 10, down: 5 });
  });

  it("moves the vote when a student switches sides", () => {
    expect(applyVote(votes, "up", "down")).toEqual({ up: 9, down: 5 });
    expect(applyVote(votes, "down", "up")).toEqual({ up: 11, down: 3 });
  });

  it("takes the vote back when cleared", () => {
    expect(applyVote(votes, "up", null)).toEqual({ up: 9, down: 4 });
  });

  it("never goes below zero and does not mutate the input", () => {
    const empty = { up: 0, down: 0 };
    expect(applyVote(empty, "down", null)).toEqual({ up: 0, down: 0 });
    applyVote(votes, null, "up");
    expect(votes).toEqual({ up: 10, down: 4 });
  });
});

describe("rankProjects", () => {
  it("orders by net score, highest first", () => {
    const ranked = rankProjects([project("a", 5, 4), project("b", 20, 2), project("c", 9, 1)]);
    expect(ranked.map((p) => p.id)).toEqual(["b", "c", "a"]);
  });

  it("breaks ties by number of likes", () => {
    const ranked = rankProjects([project("few", 10, 0), project("many", 30, 20)]);
    expect(ranked.map((p) => p.id)).toEqual(["many", "few"]);
  });

  it("does not reorder the original array", () => {
    const list = [project("a", 1, 0), project("b", 5, 0)];
    rankProjects(list);
    expect(list.map((p) => p.id)).toEqual(["a", "b"]);
  });
});
