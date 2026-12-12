import Link from "next/link";
import { departmentById, departments } from "@/lib/departments";
import { netScore, rankProjects } from "@/lib/score";
import type { DepartmentId, Project } from "@/lib/types";

function DepartmentFilter({ selected }: { selected: DepartmentId | null }) {
  const options = [{ id: null, label: "All" }, ...departments.map((d) => ({ id: d.id, label: d.shortName }))];
  return (
    <nav className="tabs" aria-label="Filter leaderboard by department">
      {options.map((o) => {
        const isSelected = o.id === selected;
        return (
          <Link
            key={o.id ?? "all"}
            href={o.id ? `/leaderboard?dept=${o.id}` : "/leaderboard"}
            className={`tabs__tab${isSelected ? " is-selected" : ""}`}
            aria-current={isSelected ? "page" : undefined}
            scroll={false}
          >
            {o.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function LeaderboardTable({ projects, department = null }: { projects: Project[]; department?: DepartmentId | null }) {
  const ranked = rankProjects(department ? projects.filter((p) => p.department === department) : projects);

  return (
    <>
      <DepartmentFilter selected={department} />
      <div className="board__wrap">
        <table className="board">
          <caption className="sr-only">Projects ranked by likes minus dislikes</caption>
          <thead>
            <tr>
              <th scope="col" className="board__rank">Rank</th>
              <th scope="col">Project</th>
              <th scope="col" className="board__dept">Department</th>
              <th scope="col" className="board__num">Likes</th>
              <th scope="col" className="board__num">Dislikes</th>
              <th scope="col" className="board__num">Score</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((p, i) => (
              <tr key={p.id}>
                <td className="board__rank">{i + 1}</td>
                <th scope="row" className="board__project">
                  <Link href={`/projects/${p.id}`} className="board__title">
                    {p.title}
                  </Link>
                  <span className="board__team">{p.team.join(", ")}</span>
                </th>
                <td className="board__dept">
                  <span className="tag">{departmentById[p.department].shortName}</span>
                </td>
                <td className="board__num">{p.votes.up.toLocaleString("en-IN")}</td>
                <td className="board__num">{p.votes.down.toLocaleString("en-IN")}</td>
                <td className="board__num board__score">{netScore(p.votes).toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
