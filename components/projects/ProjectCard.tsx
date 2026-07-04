"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@/types";
import Image from "next/image";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--card-x", x.toFixed(2));
    event.currentTarget.style.setProperty("--card-y", y.toFixed(2));
  };

  const reset = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--card-x", "0");
    event.currentTarget.style.setProperty("--card-y", "0");
  };

  return (
    <article
      className="project-card"
      style={{
        "--project-a": project.palette[0],
        "--project-b": project.palette[1],
        "--project-c": project.palette[2],
      } as React.CSSProperties}
    >
      <Link
        href={`/projekt/${project.slug}`}
        className="project-card__visual"
        onPointerMove={move}
        onPointerLeave={reset}
        data-cursor="Visa"
        aria-label={`Läs projektpresentationen för ${project.title}`}
      >
        <div className="project-card__browser">
          <div className="project-card__browserbar" aria-hidden="true">
            <span><i /><i /><i /></span>
            <small>{new URL(project.liveUrl).hostname}</small>
            <b>↗</b>
          </div>
          <div className="project-card__viewport">
            <Image
              src={`/images/posters/${project.slug}.jpg`}
              alt={`Förhandsvisning av ${project.title}`}
              fill
              sizes="(max-width: 820px) 100vw, 720px"
              className="poster-frame"
            />
          </div>
        </div>
        <span className="project-card__open">Öppna case <b>↗</b></span>
      </Link>

      <div className="project-card__meta">
        <span>{String(index + 1).padStart(2, "0")} / {project.category}</span>
        <span>{project.status}</span>
      </div>
      <h2><Link href={`/projekt/${project.slug}`}>{project.title}</Link></h2>
      <p>{project.summary}</p>
      <div className="project-card__actions">
        <a href={project.liveUrl} target="_blank" rel="noreferrer">Live-demo <span>↗</span></a>
        {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>}
      </div>
    </article>
  );
}
