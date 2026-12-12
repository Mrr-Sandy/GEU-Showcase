import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Leaderboard · GEU Build Hub",
  description: "Student projects at Graphic Era ranked by likes minus dislikes.",
};

export default function LeaderboardPage() {
  return (
    <>
      <Nav />
      <main id="main" className="page">
        <section className="section page__section" aria-labelledby="board-title">
          <div className="container">
            <div className="section-head">
              <p className="label">Leaderboard</p>
              <h1 id="board-title" className="section-title">
                Projects students rate highest
              </h1>
              <p className="section-sub">
                Every like adds a point and every dislike takes one away. When two projects tie, the one with more likes ranks
                higher.
              </p>
            </div>
            <LeaderboardTable projects={projects} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
