import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PosterFrame } from "@/components/projects/PosterFrame";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="case page shell" style={{ "--project-a": project.palette[0], "--project-b": project.palette[1], "--project-c": project.palette[2] } as React.CSSProperties}>
      <header className="case__hero">
        <div className="case__meta"><span>{project.category}</span><span>{project.status}</span></div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="case__actions">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">Öppna live-demo ↗</a>
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">Se källkoden på GitHub ↗</a>}
        </div>
      </header>
      <div className="case__stage">
        <div className="case__browser">
          <div className="case__browserbar">
            <span><i /><i /><i /></span>
            <small>{new URL(project.liveUrl).hostname}</small>
            <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Öppna ${project.title} i ny flik`}>↗</a>
          </div>
          <div className="case__viewport">
            <PosterFrame src={project.liveUrl} poster={`/images/posters/${project.slug}.jpg`} title={`Live-demo: ${project.title}`} />
          </div>
        </div>
      </div>
      <section className="case__facts">
        <div><SectionLabel>Problemet</SectionLabel><p>{project.problem}</p></div>
        <div><SectionLabel>Målet</SectionLabel><p>{project.goal}</p></div>
        <div><SectionLabel>Designriktning</SectionLabel><p>{project.direction}</p></div>
      </section>
      <section className="case__features">
        <SectionLabel>Huvudfunktioner</SectionLabel>
        <div>{project.features.map((feature, index) => <p key={feature}><span>0{index + 1}</span>{feature}</p>)}</div>
      </section>
      <section className="case__interaction">
        <div><span>Desktop</span><h2>Rikare rörelse och större redaktionella ytor.</h2></div>
        <div><span>Mobil</span><h2>Samma identitet, kortare väg till handling.</h2></div>
      </section>
      <aside className="soft-cta">
        <span>Vill ni ha något med samma omsorg?</span>
        <h2>Vi anpassar strukturen efter ert företag — inte tvärtom.</h2>
        <Link href={`/kontakt?projekt=${project.slug}`}>Be om något liknande ↗</Link>
      </aside>
    </article>
  );
}
