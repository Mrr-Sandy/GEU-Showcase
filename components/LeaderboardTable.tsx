import { departmentById } from "@/lib/departments";
import { netScore, rankProjects } from "@/lib/score";
import type { Project } from "@/lib/types";

export function LeaderboardTable({ projects }: { projects: Project[] }) {
  const ranked = rankProjects(projects);

  return (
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
                <span className="board__title">{p.title}</span>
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
  );
}
