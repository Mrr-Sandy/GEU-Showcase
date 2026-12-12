import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Mockup } from "@/components/mockups/Mockups";
import { VoteButtons } from "@/components/VoteButtons";
import { departmentById } from "@/lib/departments";
import { getProject, projects } from "@/lib/projects";
import { rankProjects } from "@/lib/score";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).id);
  if (!project) return {};
  return { title: `${project.title} · GEU Build Hub`, description: project.summary };
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).id);
  if (!project) notFound();

  const dept = departmentById[project.department];
  const rank = rankProjects(projects).findIndex((p) => p.id === project.id) + 1;
  const deptRank =
    rankProjects(projects.filter((p) => p.department === project.department)).findIndex((p) => p.id === project.id) + 1;

  return (
    <>
      <Nav />
      <main id="main" className="page">
        <article className="section page__section" aria-labelledby="project-title">
          <div className="container detail">
            <div className="detail__head">
              <Link href="/#explore" className="detail__back">
                Back to projects
              </Link>
              <h1 id="project-title" className="section-title">
                {project.title}
              </h1>
              <p className="section-sub">{project.summary}</p>
            </div>

            <div className="detail__preview">
              <Mockup kind={project.preview} title={`Preview of ${project.title}`} />
            </div>

            <dl className="detail__facts">
              <div>
                <dt>Department</dt>
                <dd>{dept.name}</dd>
              </div>
              <div>
                <dt>Course</dt>
                <dd>{project.course}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team.join(", ")}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Leaderboard</dt>
                <dd>
                  <Link href="/leaderboard">#{rank} overall</Link>
                  {", "}
                  <Link href={`/leaderboard?dept=${project.department}`}>
                    #{deptRank} in {dept.shortName}
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Your vote</dt>
                <dd>
                  <VoteButtons projectId={project.id} projectTitle={project.title} votes={project.votes} />
                </dd>
              </div>
            </dl>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
