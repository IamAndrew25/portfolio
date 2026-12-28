import Link from "next/link";
import type { Project } from "../domain/project";
import { projectPath, type Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { Arrow } from "@/shared/ui/Arrow";
import { ProjectVisual } from "./ProjectVisual";
import { OpenSourceBadge } from "./OpenSourceBadge";
import { statusLabel } from "./status-label";

interface ProjectCardProps {
    project: Project;
    locale: Locale;
    featured?: boolean;
}

export function ProjectCard({ project, locale, featured = false }: ProjectCardProps) {
    const t = getMessages(locale);

    return (
        <article className={`project-card${featured ? " project-card-featured" : ""}`}>
            <Link className="project-card-art" href={projectPath(locale, project.slug)} aria-label={project.title[locale]}>
                <ProjectVisual visual={project.visual} locale={locale} />
            </Link>
            <div className="project-card-copy">
                <div className="project-overline">
                    <span className="eyebrow">{project.categoryLabel[locale]}</span>
                    <span className="status"><i />{statusLabel(project.status, t)}</span>
                </div>
                <OpenSourceBadge openSource={project.openSource} />
                <h3><Link href={projectPath(locale, project.slug)}>{project.title[locale]}</Link></h3>
                <p className="project-card-outcome">{project.xyz.outcome[locale]}</p>
                <div className="tags">{project.stack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-card-bottom">
                    <Link className="text-link" href={projectPath(locale, project.slug)}>{t.caseStudy}<Arrow /></Link>
                    {project.repository.visibility === "public" && (
                        <a className="source-caption" href={project.repository.url} target="_blank" rel="noopener noreferrer">
                            GitHub <Arrow diagonal />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
