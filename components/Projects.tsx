import Link from "next/link";
import { projects } from "@/lib/projects";
import { departmentById, departments } from "@/lib/departments";
import type { Project } from "@/lib/types";
import { DepartmentTabs } from "./DepartmentTabs";
import { Mockup } from "./mockups/Mockups";
import { VoteButtons } from "./VoteButtons";

function ProjectCard({ project }: { project: Project }) {
  const dept = departmentById[project.department];
  return (
    <article className="card">
      <div className="card__preview">
        <Mockup kind={project.preview} title={`Preview of ${project.title}`} />
      </div>
      <div className="card__body">
        <h3 className="card__title">
          <Link href={`/projects/${project.id}`} className="card__link">
            {project.title}
          </Link>
        </h3>
        <p className="card__summary">{project.summary}</p>
        <div className="card__meta">
          <div className="card__tags">
            <span className="tag">{dept.shortName}</span>
            <span className="card__course">{project.course}</span>
          </div>
          <VoteButtons projectId={project.id} projectTitle={project.title} votes={project.votes} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const tabs = [{ id: "all" as const, label: "All" }, ...departments.map((d) => ({ id: d.id, label: d.shortName }))];

  return (
    <section className="section projects" id="explore" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <p className="label">Projects by department</p>
          <h2 id="projects-title" className="section-title">
            What students are building right now
          </h2>
          <p className="section-sub">
            Like the work you would want to use, learn from or join, and dislike what misses the mark. Likes minus dislikes decide the leaderboard.
          </p>
        </div>

        <DepartmentTabs
          tabs={tabs}
          cards={projects.map((p) => ({
            id: p.id,
            department: p.department,
            node: <ProjectCard project={p} />,
          }))}
        />
      </div>
    </section>
  );
}
