import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projekt", description: "Koncept och demos som visar hur digify web designar digitala upplevelser för lokala företag." };

export default function ProjectsPage() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <SectionLabel>Projektarkiv</SectionLabel>
        <h1>Tre riktiga demos. <em>Tre helt olika verksamheter.</em></h1>
        <p>Öppna varje webbplats live och testa den själv. Projekten visar hur uttryck, innehåll och konverteringsväg anpassas efter företaget — inte efter en återanvänd mall.</p>
      </header>
      <div className="project-grid project-grid--archive">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </div>
  );
}
