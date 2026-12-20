import Link from "next/link";
import type { Project } from "@/modules/projects/domain/project";
import { ProjectVisual } from "@/modules/projects/presentation/ProjectVisual";
import { projectPath, type Locale } from "@/shared/i18n/locales";
import { getMessages } from "@/shared/i18n/messages";
import { Arrow } from "@/shared/ui/Arrow";

export function ProjectShowcase({ project, locale }: { project: Project; locale: Locale }) {
    const t = getMessages(locale);

    return (
        <div className="hero-showcase">
            <div className="showcase-card">
                <ProjectVisual visual={project.visual} locale={locale} priority />
                <Link className="showcase-link" href={projectPath(locale, project.slug)}>
                    <div>
                        <span className="eyebrow">{t.featured}</span>
                        <strong>{project.title[locale]}</strong>
                    </div>
                    <span className="circle-arrow"><Arrow diagonal /></span>
                </Link>
            </div>
        </div>
    );
}
